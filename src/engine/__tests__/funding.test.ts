import {it,expect} from 'vitest'
import {presets,JUDGE_DEMO_FUNDING_INPUTS as f} from '../../data/institutions'
import {solveFundingMix as solve,computeBurnoutRisk as risk,computeParetoFrontier,estimateScholarshipYield as yieldFor} from '../fundingOptimizer'
const [state,tech]=presets
it.each([[0,0],[10,25],[11,31],[15,55],[16,64],[24,100]])('scores %i hours',(h,v)=>expect(risk(h,null).score).toBe(v))
it('allows 14 hours',()=>expect(risk(14,3.2).gpaRenewalSafe).toBe(true))
it('warns above 14',()=>expect(risk(15,3.2).gpaRenewalSafe).toBe(false))
it('has no GPA risk without floor',()=>expect(risk(20,null).gpaRenewalSafe).toBe(true))
it('bounds scholarship yield',()=>expect(yieldFor(10000)).toBeLessThanOrEqual(2400))
it('models diminishing returns',()=>expect(yieldFor(40)).toBeLessThan(2*yieldFor(20)))
it('no negative awards',()=>expect(yieldFor(-1)).toBe(0))
it('exhausts work allowance for large gap',()=>expect(solve(tech,{...f,mode:'min-debt'}).totalWeeklyWorkHours).toBe(20))
it('respects GPA risk ceiling',()=>expect(solve(tech,{...f,mode:'protect-gpa'}).burnoutRiskScore).toBeLessThanOrEqual(40))
it('selects an interior balanced point',()=>{const h=solve(tech,f).totalWeeklyWorkHours;expect(h).toBeGreaterThan(0);expect(h).toBeLessThan(20)})
it('caps campus earnings before off campus',()=>expect(solve(tech,{...f,mode:'min-debt'}).recommendedWorkStudyHours).toBe(6.25))
it('splits 529 evenly',()=>expect(solve(state,f).annual529Draw).toBe(2000))
it('protects time when fully funded',()=>expect(solve(state,{...f,savings529Total:200000}).totalWeeklyWorkHours).toBe(0))
it('uses subsidized first',()=>expect(solve(state,{...f,maxWeeklyWorkHours:0,familyAnnualContribution:8500})).toMatchObject({annualUnsubsidizedLoan:0,annualPrivateLoan:0}))
it('fills both federal limits before private',()=>expect(solve(tech,f)).toMatchObject({annualSubsidizedLoan:3500,annualUnsubsidizedLoan:7500}))
it('excludes graduate subsidies',()=>expect(solve(presets[5],{...f,maxWeeklyWorkHours:0,scholarshipHoursPerYear:0})).toMatchObject({annualSubsidizedLoan:0,annualUnsubsidizedLoan:20500}))
it.each(presets)('monotone frontier for $schoolName',o=>{
 const points=computeParetoFrontier(o,{...f,maxWeeklyWorkHours:8})
 expect(points).toHaveLength(11)
 points.slice(1).forEach((p,i)=>{expect(p.projectedDebtAtGraduation).toBeLessThanOrEqual(points[i].projectedDebtAtGraduation);expect(p.burnoutRiskScore).toBeGreaterThanOrEqual(points[i].burnoutRiskScore)})
})
