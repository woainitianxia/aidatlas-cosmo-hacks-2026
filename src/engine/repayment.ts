import type {RepaymentInputs,RepaymentPlanResult,RepaymentPlanType} from '../types/aid'
const labels={standard:'Standard 10-Year',graduated:'Graduated 10-Year',idr:'Income-Driven IDR'}
export function simulateRepaymentPlan(f:RepaymentInputs,plan:RepaymentPlanType):RepaymentPlanResult{
 const r=f.weightedApr/12,P=f.debtAtGraduation
 const standard=r?P*r/(1-(1+r)**-120):P/120
 const base=Math.max(P*r,.65*standard)
 // Solve the present value equation for one equal dollar step every 24 months.
 let stepPV=0
 for(let i=0;i<120;i++)stepPV+=Math.floor(i/24)/(1+r)**(i+1)
 const step=P?(P-base*P/standard)/stepPV:0
 let balance=P,totalPaid=0,totalInterest=0,initialMonthlyPayment=0,peakMonthlyPayment=0,payoffMonths=0
 const yearlyBalances=[{year:0,balance,cumulativePaid:0,annualIncome:f.startingSalary}]
 const limit=plan==='idr'?240:120
 for(let m=0;m<limit&&balance>0;m++){
  const annualIncome=f.startingSalary*(1+f.annualSalaryGrowth)**Math.floor(m/12)
  const due=plan==='standard'?standard:plan==='graduated'?base+step*Math.floor(m/24):Math.max(0,annualIncome-1.5*f.federalPovertyLine)/120
  const interest=balance*r,payment=Math.min(balance+interest,due+f.extraMonthlyPayment)
  if(!m)initialMonthlyPayment=payment
  peakMonthlyPayment=Math.max(peakMonthlyPayment,payment)
  totalPaid+=payment
  totalInterest+=Math.min(payment,interest)
  balance+=interest-payment
  if(balance<.000001)balance=0
  payoffMonths=m+1
  if(m<120&&((m+1)%12===0||!balance))yearlyBalances.push({year:(m+1)/12,balance,cumulativePaid:totalPaid,annualIncome})
 }
 const dtiPercent=f.startingSalary?1200*initialMonthlyPayment/f.startingSalary:initialMonthlyPayment?Infinity:0
 return {plan,label:labels[plan],initialMonthlyPayment,peakMonthlyPayment,totalPaid,totalInterest,payoffMonths,forgivenessAmount:balance,dtiPercent,dtiTier:dtiPercent<8?'safe':dtiPercent<=12?'caution':'stretched',yearlyBalances}
}
export const simulateAllPlans=(f:RepaymentInputs)=>(['standard','graduated','idr'] as const).map(p=>simulateRepaymentPlan(f,p))
