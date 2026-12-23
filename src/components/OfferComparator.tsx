import {useState} from 'react'
import {Wallet,Percent,GraduationCap,Landmark,Plus,ChevronDown,ArrowRight,TriangleAlert,Gift,BriefcaseBusiness,Coins,Info} from 'lucide-react'
import type {Props} from '../App'
import type {AidOffer} from '../types/aid'
import {money} from '../engine/appealLetter'
import Campus from './Campus'
import {Bars} from './charts'
const fields={tuitionAndFees:'Tuition and fees',housingAndFood:'Housing and food',booksAndPersonal:'Books and personal',institutionalGrant:'Institutional grant',federalStateGrant:'Federal/state grants',externalScholarship:'External scholarships',workStudyOffer:'Work-study',subsidizedLoan:'Subsidized loan',unsubsidizedLoan:'Unsubsidized loan',privateOrPlusLoan:'Private / PLUS'}
const keys=Object.keys(fields) as (keyof typeof fields)[]
export default function OfferComparator({s,update,all,analyses:a}:Props){
 const [panel,open]=useState('')
 const [draft,set]=useState<AidOffer>({...all[0],...Object.fromEntries(keys.map(k=>[k,0])),schoolName:'',category:'Undergraduate',gpaRenewalFloor:null})
 const best=Math.min(...a.map(x=>x.totalProgramNetCost))
 const stats=[
 [a.every(x=>x.offer.years===4)?'Lowest 4-yr net cost':'Lowest program net cost',money(best)],
 ['Avg. hidden aid inflation',(a.reduce((v,x)=>v+x.hiddenDebtSharePct,0)/a.length).toFixed(1)+'%'],
 ['Lowest graduation debt',money(Math.min(...a.map(x=>x.debtAtGraduation)))],
 ['Offers compared',a.length]]
 return <><div className="heading"><div><h1>Compare offers</h1><p>See what each school really costs after grants and scholarships.</p></div>
 <div className="flex gap-2"><button onClick={()=>open(panel==='manage'?'':'manage')}>Manage Offers <ChevronDown/></button>
 <button className="primary" onClick={()=>open(panel==='add'?'':'add')}><Plus/>Add Custom Offer</button></div></div>
 {panel==='manage'&&<section><h2>Choose 2–4 offers</h2><div className="grid sm:grid-cols-2">{all.map(o=>{
 const on=s.ids.includes(o.id)
 return <label key={o.id} className="check"><input type="checkbox" checked={on} disabled={on?a.length<=2:a.length>=4} onChange={()=>update({ids:on?s.ids.filter(id=>id!==o.id):[...s.ids,o.id]})}/>{o.schoolName} · {o.category}</label>})}</div></section>}
 {panel==='add'&&<section><h2>Add an annual aid package</h2><form onSubmit={e=>{e.preventDefault()
 const id='custom-'+Date.now()
 update({custom:[...s.custom,{...draft,id}],ids:[...s.ids,id]});set({...draft,schoolName:''});open('')}}>
 <div className="grid sm:grid-cols-3 gap-3"><label>School name<input required value={draft.schoolName} onChange={e=>set({...draft,schoolName:e.target.value})}/></label>
 <label>Program<select value={draft.programType} onChange={e=>set({...draft,programType:e.target.value as AidOffer['programType'],years:e.target.value==='masters-2yr'?2:4,category:e.target.selectedOptions[0].text})}><option value="undergrad-4yr">Undergraduate</option><option value="transfer-2plus2">Transfer</option><option value="masters-2yr">Master’s</option></select></label>
 {([...keys,'years','tuitionInflationRate','gpaRenewalFloor'] as const).map(k=><label key={k}>{k==='years'?'Years':k==='tuitionInflationRate'?'Annual inflation (decimal)':k==='gpaRenewalFloor'?'GPA floor (optional)':fields[k]}<input type="number" min={k==='years'?1:0} max={k==='years'?10:k==='gpaRenewalFloor'?4:k==='tuitionInflationRate'?1:1000000} step={k==='years'?1:.01} required={k!=='gpaRenewalFloor'} value={draft[k]??''} onFocus={e=>e.target.select()} onChange={e=>set({...draft,[k]:e.target.value===''&&k==='gpaRenewalFloor'?null:+e.target.value})}/></label>)}
 <label className="check"><input type="checkbox" checked={draft.scholarshipRenewable} onChange={()=>set({...draft,scholarshipRenewable:!draft.scholarshipRenewable})}/>Renewable gift aid</label></div>
 <button className="primary mt-4" disabled={a.length===4}>{a.length===4?'Deselect one offer first':'Add to comparison'}</button></form></section>}
 <div className="stats">{stats.map(([name,value],i)=>{const Icon=[Wallet,Percent,GraduationCap,Landmark][i];return <div key={name}><i><Icon/></i><div><small>{name}</small><strong>{value}{i===3&&<em> / 4</em>}</strong></div></div>})}</div>
 <div className={'cards count'+a.length}>{a.map(x=>{
 const o=x.offer
 return <article key={o.id}><Campus index={all.indexOf(o)}/><div className="body">
 <h2>{o.schoolName}</h2><p>{o.category} · {o.years} years</p>
 <div className="line mt-4"><span>Annual cost of attendance</span><b>{money(x.annualCOA)}</b></div>
 <div className="stack">{[x.annualGiftAid,x.annualSelfHelp,x.annualLoans].map((v,i)=><div key={i} style={{width:v/(x.headlineAwardTotal||1)*100+'%'}}/>)}</div>
 {['Gift aid','Work-study','Loans'].map((name,i)=>{const Icon=[Gift,BriefcaseBusiness,Coins][i];return <div className={'line c'+i} key={name}><span><Icon/>{name}</span><b>{money([x.annualGiftAid,x.annualSelfHelp,x.annualLoans][i])}</b></div>})}
 <details><summary><span>Hidden aid inflation <Info/></span><b>{x.hiddenDebtSharePct.toFixed(1)}%</b></summary>{money(x.annualLoans+x.annualSelfHelp)} of the {money(x.headlineAwardTotal)} award must be earned or repaid.</details>
 <div className="net"><small>True net price / year</small><strong>{money(x.annualTrueNetPrice)}</strong>
 <div className="line"><span>{o.years}-year net cost</span><b>{money(x.totalProgramNetCost)}</b></div>
 <div className="line"><span>Debt at graduation</span><b>{money(x.debtAtGraduation)}</b></div></div>
 <small className={x.renewalRiskFlag?'warn':''}>{x.renewalRiskFlag&&<TriangleAlert/>}{!o.scholarshipRenewable?'Year 1 gift aid only':o.gpaRenewalFloor?'Renewal requires '+o.gpaRenewalFloor+' GPA':'Renewable gift aid'}</small>
 <button className="opt" onClick={()=>{update({active:o.id,tab:1});window.scrollTo(0,0)}}>Optimize This Offer <ArrowRight/></button></div></article>})}</div>
 <section><h2>Cost and aid breakdown</h2><Bars data={a}/><p>Net price subtracts gift aid only. Tuition and housing grow annually while renewable awards stay flat. Debt assumes you borrow the listed loans each year, with simple interest from each year’s start.</p></section></>
}
