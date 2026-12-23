import {useState} from 'react'
import type {Props} from '../App'
import {salaries} from '../data/institutions'
import {money} from '../engine/appealLetter'
import {simulateAllPlans} from '../engine/repayment'
import {Slider} from './FundingOptimizer'
import {Legend,Lines} from './charts'
export default function RepaymentSimulator({s,active,update,mix}:Props){
 const [index,pick]=useState(0)
 const f={debtAtGraduation:mix.projectedDebtAtGraduation,weightedApr:mix.weightedApr,startingSalary:s.salary,annualSalaryGrowth:s.growth/100,extraMonthlyPayment:s.extra,federalPovertyLine:16000}
 const plans=simulateAllPlans(f),current=plans[index],base=simulateAllPlans({...f,extraMonthlyPayment:0})
 return <><div className="heading"><div><h1>Repayment simulator</h1><p>{active.schoolName} · {money(f.debtAtGraduation)} optimized debt · {(f.weightedApr*100).toFixed(2)}% blended APR</p></div><button onClick={()=>update({tab:1})}>Change funding mix</button></div>
 <div className="two"><section><h2>Income and payments</h2><select aria-label="Major" value={s.salary} onChange={e=>update({salary:+e.target.value})}>{!Object.values(salaries).includes(s.salary)&&<option value={s.salary}>Custom salary</option>}{Object.entries(salaries).map(([k,v])=><option key={k} value={v}>{k} · {money(v)}</option>)}</select>
 <Slider label="Starting salary" min={10000} max={160000} v={s.salary} set={salary=>update({salary})}/><Slider label="Annual salary growth" max={12} unit="%" v={s.growth} set={growth=>update({growth})}/><Slider label="Extra monthly payment" max={1500} v={s.extra} set={extra=>update({extra})}/></section>
 <section><h2>Payment as a share of income</h2><p>{current.label} · {money(current.initialMonthlyPayment)} / month</p><strong className="mt-6">{current.dtiPercent.toFixed(1)}% · {current.dtiTier}</strong>
 <svg viewBox="0 0 320 60">{[0,8,12].map((v,i)=><rect key={v} x={10+15*v} y="15" width={[120,60,120][i]} height="12" fill={['#10b981','#fbbf24','#fb7185'][i]}/>)}<circle cx={10+15*Math.min(20,current.dtiPercent)} cy="21" r="8" stroke="#182337" strokeWidth="4" fill="white"/><text x="10" y="50">Safe &lt;8%</text><text x="114" y="50">8–12%</text><text x="201" y="50">Stretched &gt;12%</text></svg><p>Select a plan below to compare its first payment with your gross monthly income.</p></section></div>
 <div className="cards">{plans.map((p,i)=><button className="plan" aria-pressed={index===i} onClick={()=>pick(i)} key={p.plan}><h2>{p.label}</h2><strong>{money(p.initialMonthlyPayment)}<em> / mo</em></strong>
 {Object.entries({'Peak payment':money(p.peakMonthlyPayment),'Interest paid':money(p.totalInterest),'Total paid':money(p.totalPaid),[p.forgivenessAmount?'Time to forgiveness':'Payoff time']:p.payoffMonths+' months','Interest saved with extra':money(base[i].totalInterest-p.totalInterest),Forgiveness:money(p.forgivenessAmount)}).map(([k,v])=><div className="line" key={k}>{k}<b>{v}</b></div>)}</button>)}</div>
 <section><h2>Remaining balance over 10 years</h2><Legend names={plans.map(p=>p.label)}/><Lines series={plans.map(p=>p.yearlyBalances.map(b=>[b.year,b.balance]))}/><p>Illustrative IDR uses 10% of earnings above $24,000 and forgives the remainder after 20 years. Unpaid interest compounds monthly here. Private loans generally do not qualify. Verify eligibility separately.</p></section></>
}
