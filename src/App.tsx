import {useEffect,useState} from 'react'
import {Map,Columns3,SlidersHorizontal,ChartSpline,FileText,RotateCcw,Sparkles,ShieldCheck} from 'lucide-react'
import {presets,JUDGE_DEMO_FUNDING_INPUTS as funding,JUDGE_DEMO_OFFER_IDS as ids} from './data/institutions'
import type {AidOffer} from './types/aid'
import {analyzeOffer} from './engine/offerAnalysis'
import {solveFundingMix} from './engine/fundingOptimizer'
import OfferComparator from './components/OfferComparator'
import FundingOptimizer from './components/FundingOptimizer'
import RepaymentSimulator from './components/RepaymentSimulator'
import DecisionMemo from './components/DecisionMemo'
const demo={ids,custom:[] as AidOffer[],active:ids[0],funding,salary:76000,growth:3,extra:0,note:'',checks:[] as number[],target:ids[1],competitor:ids[0],tab:0}
export type Session=typeof demo
const key='aidatlas-v1'
function read():Session{
 try{const s=JSON.parse(localStorage.getItem(key)??'null') as Session
 if(s&&Array.isArray(s.custom)&&Array.isArray(s.ids)&&s.ids.length>=2&&s.ids.every(id=>[...presets,...s.custom].some(o=>o.id===id))&&s.funding&&Array.isArray(s.checks)&&views[s.tab])return {...demo,...s}
 }catch{}
 return demo
}
const views=[OfferComparator,FundingOptimizer,RepaymentSimulator,DecisionMemo]
const tabs=['Compare Offers','Funding Optimizer','Repayment Simulator','Decision Memo']
const icons=[Columns3,SlidersHorizontal,ChartSpline,FileText]
export function usePlan(){
 const [s,set]=useState(read)
 const [saved,save]=useState(true)
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{save(false)}},[s])
 const all=[...presets,...s.custom]
 const offers=all.filter(o=>s.ids.includes(o.id))
 const active=offers.find(o=>o.id===s.active)??offers[0]
 const analyses=offers.map(o=>analyzeOffer(o))
 const mix=solveFundingMix(active,s.funding)
 function update(change:Partial<Session>){set(prev=>({...prev,...change}))}
 return {s,update,all,offers,active,analyses,mix,saved}
}
export type Props=ReturnType<typeof usePlan>
export default function App(){
 const p=usePlan(),{s,update}=p,View=views[s.tab]
 const [message,show]=useState('')
 function load(reset=false){
 update(reset?{...demo,ids:ids.slice(0,2),funding:{...funding,familyAnnualContribution:0,savings529Total:0,summerInternshipNetSavings:0,scholarshipHoursPerYear:0}}:demo)
 show(reset?'Plan reset':'Judge demo loaded')
 setTimeout(()=>show(''),2300)
 }
 return <><header><div className="wrap top"><div className="brand"><i><Map/></i>Aid<span>Atlas</span></div>
 <small className="privacy"><ShieldCheck/>{p.saved?'Saved on this device':'Storage unavailable'}</small>
 <button className="primary" onClick={()=>load()}><Sparkles/>Load Judge Demo Profile</button><button onClick={()=>load(true)}><RotateCcw/>Reset</button></div>
 <nav className="wrap">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={t} aria-pressed={s.tab===i} onClick={()=>update({tab:i})}><Icon/>{t}</button>})}</nav></header>
 {message&&<output>{message}</output>}<main className="wrap"><View {...p}/></main>
 <footer className="wrap">AidAtlas · Cosmo Hacks 2026　 /　 Illustrative 2026–27 estimates. Confirm terms with your financial aid office.</footer></>
}
