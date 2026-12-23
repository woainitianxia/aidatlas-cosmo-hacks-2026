import type {AidOffer,FundingInputs,FundingAllocation,ParetoPoint} from '../types/aid'
import {netCost} from './offerAnalysis'
export function computeBurnoutRisk(h:number,floor:number|null){
 const score=Math.max(0,Math.min(100,h<=10?h*2.5:h<=15?25+6*(h-10):55+9*(h-15)))
 const tier:FundingAllocation['burnoutTier']=score<=25?'low':score<=55?'moderate':'high'
 return {score,tier,gpaRenewalSafe:!((floor??0)>=3.2&&h>14)}
}
export const estimateScholarshipYield=(hours:number)=>2400*(1-Math.exp(-Math.max(0,hours)/40))
function allocate(o:AidOffer,f:FundingInputs,h:number):FundingAllocation{
 const campusRate=f.workStudyHourlyRate*f.academicWeeksPerYear
 const campus=campusRate?Math.min(h,o.workStudyOffer/campusRate):0
 const annualWorkIncome=campus*campusRate+(h-campus)*f.offCampusHourlyRate*f.academicWeeksPerYear
 const annualScholarshipYield=estimateScholarshipYield(f.scholarshipHoursPerYear)
 const annual529Draw=f.savings529Total/o.years
 const grad=o.programType==='masters-2yr'
 const unsubRate=grad?.0808:f.unsubsidizedRate
 const {score,tier,gpaRenewalSafe}=computeBurnoutRisk(h,o.gpaRenewalFloor)
 let debt=0,weighted=0,first=[0,0,0]
 for(let i=0;i<o.years;i++){
  let gap=Math.max(0,netCost(o,i)-annualWorkIncome-annualScholarshipYield-annual529Draw-f.familyAnnualContribution-f.summerInternshipNetSavings)
  const sub=Math.min(gap,grad?0:Math.max(3500,o.subsidizedLoan))
  gap-=sub
  const unsub=Math.min(gap,grad?20500:7500), priv=gap-unsub
  if(!i) first=[sub,unsub,priv]
  const u=unsub*(1+unsubRate*(o.years-i)),p=priv*(1+f.privatePlusRate*(o.years-i))
  debt+=sub+u+p
  weighted+=sub*f.subsidizedRate+u*unsubRate+p*f.privatePlusRate
 }
 return {recommendedWorkStudyHours:campus,recommendedOffCampusHours:h-campus,totalWeeklyWorkHours:h,annualWorkIncome,annualSummerIncome:f.summerInternshipNetSavings,annualScholarshipYield,annual529Draw,annualFamilyContribution:f.familyAnnualContribution,annualSubsidizedLoan:first[0],annualUnsubsidizedLoan:first[1],annualPrivateLoan:first[2],remainingUnmetGap:0,projectedDebtAtGraduation:debt,burnoutRiskScore:score,burnoutTier:tier,gpaRenewalSafe,weightedApr:debt?weighted/debt:0}
}
// Exhaust all integer hours. Balanced minimizes distance in normalized debt/risk space.
export function solveFundingMix(o:AidOffer,f:FundingInputs){
 const options=Array.from({length:Math.max(0,f.maxWeeklyWorkHours)+1},(_,i)=>allocate(o,f,i))
 const low=options.at(-1)!.projectedDebtAtGraduation
 const span=options[0].projectedDebtAtGraduation-low||1
 function objective(a:FundingAllocation){
  if(f.mode==='protect-gpa'&&(!a.gpaRenewalSafe||a.burnoutRiskScore>40)) return Infinity
  return f.mode==='balanced'?((a.projectedDebtAtGraduation-low)/span)**2+(a.burnoutRiskScore/100)**2:a.projectedDebtAtGraduation
 }
 return options.reduce((best,a)=>objective(a)<objective(best)?a:best)
}
export function computeParetoFrontier(o:AidOffer,f:FundingInputs):ParetoPoint[]{
 return Array.from({length:Math.floor(Math.max(20,f.maxWeeklyWorkHours)/2)+1},(_,i)=>{
 const {projectedDebtAtGraduation,burnoutRiskScore,annualWorkIncome}=allocate(o,f,i*2)
 return {weeklyWorkHours:i*2,projectedDebtAtGraduation,burnoutRiskScore,annualWorkIncome}
 })
}
