import type {Props} from '../App'
import {computeParetoFrontier} from '../engine/fundingOptimizer'
import {money} from '../engine/appealLetter'
import {Lines} from './charts'
export function Slider({label,v,max,set,unit='$',min=0}:{label:string;v:number;max:number;set:(v:number)=>void;unit?:string;min?:number}){
 return <label className="slider"><span>{label}<b>{unit==='$'?money(v):v+unit}</b></span><input type="range" min={min} max={max} step={max>10000?500:max>500?25:1} value={v} onChange={e=>set(+e.target.value)}/></label>
}
export default function FundingOptimizer({s,update,active,offers,mix:m,analyses}:Props){
 const f=s.funding
 const points=computeParetoFrontier(active,{...f,maxWeeklyWorkHours:24})
 const savings=analyses.find(a=>a.offer.id===active.id)!.debtAtGraduation-m.projectedDebtAtGraduation
 return <><div className="heading"><h1>Funding optimizer</h1><select aria-label="Active offer" value={active.id} onChange={e=>update({active:e.target.value})}>{offers.map(o=><option value={o.id} key={o.id}>{o.schoolName}</option>)}</select></div>
 <div className="choices">{(['min-debt','balanced','protect-gpa'] as const).map((mode,i)=><button key={mode} aria-pressed={f.mode===mode} onClick={()=>update({funding:{...f,mode}})}>{['Minimize Debt','Balanced Well-Being','Protect GPA & Scholarship'][i]}</button>)}</div>
 <div className="two"><section><h2>Your resources</h2>
 {([['familyAnnualContribution','Annual family contribution',25000],['savings529Total','Total 529 savings',100000],['maxWeeklyWorkHours','Weekly work limit',24,' h'],['summerInternshipNetSavings','Summer savings per year',15000],['scholarshipHoursPerYear','Scholarship prep per year',150,' h'],['workStudyHourlyRate','Campus hourly rate',40],['offCampusHourlyRate','Off-campus hourly rate',40]] as const).map(([k,label,max,unit])=><Slider key={k} label={label} v={f[k]} max={max} unit={unit} set={v=>update({funding:{...f,[k]:v}})}/>)}<p>Based on 30 academic weeks. Scholarship yield is an estimate with diminishing returns.</p></section>
 <section><small>Projected debt at graduation</small><strong>{money(m.projectedDebtAtGraduation)}</strong><p>{money(Math.abs(savings))} {savings>=0?'saved vs.':'above'} listed borrowing</p>
 <h2 className="mt-5">{m.totalWeeklyWorkHours} hours per week</h2><p>{m.recommendedWorkStudyHours.toFixed(1)} work-study · {m.recommendedOffCampusHours.toFixed(1)} off campus</p>
 <div className="line"><b>Burnout risk · {m.burnoutTier}</b>{m.burnoutRiskScore}/100</div><div className="meter"><div style={{width:m.burnoutRiskScore+'%',background:{low:'#059669',moderate:'#e89d19',high:'#e44869'}[m.burnoutTier]}}/></div><small>{m.gpaRenewalSafe?'Within GPA safety limit':'GPA renewal at risk'}</small>
 <h2 className="mt-5">First-year funding</h2>
 {Object.entries({'Family contribution':m.annualFamilyContribution,'529 draw':m.annual529Draw,'Work income':m.annualWorkIncome,'Summer savings':m.annualSummerIncome,'Expected scholarships':m.annualScholarshipYield,Subsidized:m.annualSubsidizedLoan,Unsubsidized:m.annualUnsubsidizedLoan,'Private / PLUS':m.annualPrivateLoan}).map(([k,v],i)=><div className={'line '+(i>=5?'c2':'')} key={k}>{k}<b>{money(v)}</b></div>)}
 <button className="opt" onClick={()=>update({tab:2})}>Simulate repayment →</button></section></div>
 <section><h2>Work hours vs. graduation debt</h2><p>Low risk through 10 hours · Moderate through 15 · High beyond 15. The ring marks your recommendation.</p><Lines hours series={[points.map(p=>[p.weeklyWorkHours,p.projectedDebtAtGraduation])]} chosen={[m.totalWeeklyWorkHours,m.projectedDebtAtGraduation]}/><p>Loan limits are illustrative. This model assumes private borrowing covers remaining costs and may exceed your approved offer.</p></section></>
}
