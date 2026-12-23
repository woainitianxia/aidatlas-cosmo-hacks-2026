import type {OfferAnalysis} from '../types/aid'
import {money} from '../engine/appealLetter'
const colors=['#5046df','#0ca67a','#ed647e','#8b9bb5']
export function Legend({names}:{names:string[]}){return <div className="flex flex-wrap gap-4 my-4">{names.map((n,i)=><small key={n}><span style={{background:colors[i],width:12,height:12,borderRadius:3}}/>{n}</small>)}</div>}
function Grid({max}:{max:number}){return <>{[0,1,2,3,4].map(i=><g key={i}><path d={`M78 ${220-i*50}h600`} stroke="#dce2eb"/><text x="70" y={225-i*50} textAnchor="end">{money(max*i/4)}</text></g>)}</>}
export function Bars({data}:{data:OfferAnalysis[]}){
 const rows=data.map(a=>[a.annualCOA,a.annualGiftAid,a.annualTrueNetPrice,a.debtAtGraduation])
 const max=Math.max(1,...rows.flat()),w=600/data.length
 return <><Legend names={['Annual COA','Gift aid','Annual net price','Graduation debt']}/><div className="plot"><svg viewBox="0 0 700 262"><Grid max={max}/>{rows.map((row,i)=><g key={i} transform={`translate(${78+w*i} 0)`}>{row.map((v,j)=><rect key={j} x={w*(.1+.2*j)} y={220-v/max*200} width={w*.17} height={v/max*200} rx="3" fill={colors[j]}><title>{money(v)}</title></rect>)}<text x={w/2} y="246" textAnchor="middle">{data[i].offer.schoolName.slice(0,Math.floor(w/8))}</text></g>)}</svg></div></>
}
type Point=[number,number]
export function Lines({series,hours,chosen}:{series:Point[][];hours?:boolean;chosen?:Point}){
 const max=Math.max(1,...series.flat().map(p=>p[1]))*1.05
 const x=(v:number)=>78+600*v/(hours?24:10),y=(v:number)=>220-200*v/max
 return <div className="plot"><svg viewBox="0 0 700 280">{hours&&[0,10,15].map((v,i)=><rect key={v} x={x(v)} y="20" height="200" width={x([10,15,24][i])-x(v)} fill={['#dcfce7','#fef3c7','#ffe4e6'][i]}/>)}<Grid max={max}/>
 {(hours?[0,4,8,12,16,20,24]:[0,2,4,6,8,10]).map(t=><text key={t} x={x(t)} y="243" textAnchor="middle">{t}</text>)}
 {series.map((line,i)=><g key={i}><polyline points={line.map(([a,b])=>x(a)+','+y(b)).join(' ')} fill="none" stroke={colors[i]} strokeWidth="3"/>{line.map(([a,b])=><circle key={a} cx={x(a)} cy={y(b)} r="4" fill={colors[i]}><title>{a.toFixed(1)+' · '+money(b)}</title></circle>)}</g>)}
 {chosen&&<circle cx={x(chosen[0])} cy={y(chosen[1])} r="8" fill="white" stroke={colors[0]} strokeWidth="4"/>}
 <text x="380" y="270" textAnchor="middle">{hours?'Weekly work hours':'Years since graduation'}</text></svg></div>
}
