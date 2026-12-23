import {it,expect} from 'vitest'
import {simulateRepaymentPlan as run,simulateAllPlans} from '../repayment'
const f={debtAtGraduation:30000,weightedApr:.06,startingSalary:60000,annualSalaryGrowth:.03,extraMonthlyPayment:0,federalPovertyLine:16000}
const [s,g,i]=simulateAllPlans(f)
it('uses annuity formula',()=>expect(s.initialMonthlyPayment).toBeCloseTo(333.06))
it('handles zero APR',()=>expect(run({...f,weightedApr:0},'standard').initialMonthlyPayment).toBe(250))
it('handles zero principal',()=>expect(run({...f,debtAtGraduation:0},'standard').payoffMonths).toBe(0))
it.each([s,g])('amortizes $plan over 120 months',p=>{expect(p.payoffMonths).toBe(120);expect(p.yearlyBalances.at(-1)?.balance).toBe(0);expect(p.totalPaid-p.totalInterest).toBeCloseTo(30000)})
it('starts graduated at 65%',()=>expect(g.initialMonthlyPayment).toBeCloseTo(s.initialMonthlyPayment*.65))
it('steps up after two years',()=>expect(g.yearlyBalances[3].cumulativePaid).toBeGreaterThan(36*g.initialMonthlyPayment))
it('extra payments shorten payoff',()=>expect(run({...f,extraMonthlyPayment:100},'graduated').payoffMonths).toBeLessThan(120))
it('caps final payment',()=>expect(run({...f,extraMonthlyPayment:50000},'standard').totalPaid).toBe(30150))
it('uses discretionary income',()=>expect(i.initialMonthlyPayment).toBe(300))
it('updates income annually',()=>expect(i.yearlyBalances[2].cumulativePaid).toBeCloseTo(7380))
it('forgives residual after 240 months',()=>{const p=run({...f,startingSalary:10000},'idr');expect(p.payoffMonths).toBe(240);expect(p.forgivenessAmount).toBeGreaterThan(30000);expect(p.totalPaid).toBe(0);expect(p.yearlyBalances).toHaveLength(11)})
it.each([[7,'safe'],[8,'caution'],[12,'caution'],[13,'stretched']])('classifies %i percent',(pct,tier)=>expect(run({...f,weightedApr:0,debtAtGraduation:Number(pct)*6000},'standard').dtiTier).toBe(tier))
