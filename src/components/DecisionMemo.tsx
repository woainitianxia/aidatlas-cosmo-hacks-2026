import {useState} from 'react'
import type {Props} from '../App'
import {rankOffers} from '../engine/offerAnalysis'
import {generateAppealLetter,money} from '../engine/appealLetter'
const items=['Confirm which grants renew and which last one year.','Check the GPA renewal floor and review dates.','Verify subsidized and unsubsidized borrowing caps.','Check eligibility for a health insurance waiver.','Compare off-campus rent, utilities and transport.','Ask whether outside scholarships displace grants.']
export default function DecisionMemo({s,update,analyses:a}:Props){
 const [status,set]=useState('')
 const target=a.find(x=>x.offer.id===s.target)??a[0]
 const other=a.filter(x=>x!==target)
 const competitor=s.competitor===''?null:other.find(x=>x.offer.id===s.competitor)??other[0]
 const letter=generateAppealLetter(target,competitor,s.note)
 function download(){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}))
 link.download='aidatlas-plan.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 return <><div className="heading"><h1>Decision memo</h1><button className="primary" onClick={download}>Export JSON Snapshot</button></div>
 <section><h2>Ranked recommendations</h2><p>From 100 points, subtract up to 55 for program cost and 35 for listed debt relative to the highest amounts here, plus 10 for renewal risk.</p>
 <div className="overflow-auto"><table><thead><tr>{['School','Score','Program cost','Debt','Rationale'].map(k=><th key={k}>{k}</th>)}</tr></thead><tbody>{rankOffers(a).map(r=>{
 const x=a.find(v=>v.offer.id===r.offerId)!
 return <tr key={r.offerId}><th>{x.offer.schoolName}</th><td>{r.compositeScore}/100</td><td>{money(x.totalProgramNetCost)}</td><td>{money(x.debtAtGraduation)}</td><td>{r.rationale}</td></tr>})}</tbody></table></div></section>
 <div className="two"><section><h2>Financial aid appeal</h2>
 <label>Target school<select value={target.offer.id} onChange={e=>update({target:e.target.value,competitor:target.offer.id})}>{a.map(x=><option key={x.offer.id} value={x.offer.id}>{x.offer.schoolName}</option>)}</select></label>
 <label>Competing school<select value={competitor?.offer.id??''} onChange={e=>update({competitor:e.target.value})}><option value="">None</option>{other.map(x=><option key={x.offer.id} value={x.offer.id}>{x.offer.schoolName}</option>)}</select></label>
 <label>Personal context (optional)<textarea value={s.note} onChange={e=>update({note:e.target.value})}/></label>
 <div className="my-4 whitespace-pre-wrap">{letter}</div><button className="primary" onClick={async()=>{try{await navigator.clipboard.writeText(letter);set('Copied!')}catch{set('Select the letter above to copy manually')}setTimeout(()=>set(''),3000)}}>Copy Appeal Letter</button><p role="status">{status}</p></section>
 <section><h2>Before you commit</h2><p>{s.checks.length} of 6 verified</p><div className="meter"><div style={{width:s.checks.length/6*100+'%'}}/></div>{items.map((t,i)=><label className="check" key={i}><input type="checkbox" checked={s.checks.includes(i)} onChange={e=>update({checks:e.target.checked?[...s.checks,i]:s.checks.filter(v=>v!==i)})}/>{t}</label>)}</section></div></>
}
