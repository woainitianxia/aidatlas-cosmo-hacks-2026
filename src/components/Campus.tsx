// Layered campus illustrations with three architectural silhouettes.
export default function Campus({index}:{index:number}){
 const n=index%3
 const [sky,hill,leaf,dark,wall,roof,glass]=[
 ['#b9defb','#91bba8','#488871','#225462','#c77858','#404e6b','#384760'],
 ['#ddd5ff','#b2a8d8','#746fa7','#414779','#dfad86','#795774','#574567'],
 ['#b8e9eb','#80babe','#359192','#155567','#e9c492','#316477','#266077']
 ][n]
 function building(x:number,y:number,w:number,rows:number){
 return <g transform={`translate(${x} ${y})`}><rect width={w} height="90" fill={wall}/><path d={`M-3 0L6 -9H${w-6}L${w+3} 0Z`} fill={roof}/><rect width={w} height="3" fill="#fff3d6"/>
 {Array.from({length:rows},(_,j)=><g key={j}>{Array.from({length:Math.floor(w/12)},(_,i)=><rect key={i} x={4+i*12} y={7+j*17} width="5" height="10" rx={n===1?2:0} fill={glass} stroke="#fff1cf" strokeWidth="1.3"/>)}</g>)}</g>
 }
 return <svg aria-hidden="true" viewBox="0 0 400 112" preserveAspectRatio="xMidYMax slice" className="campus" style={{background:sky}}>
 <circle cx={n===1?286:305} cy="37" r="23" fill="#fff4ca"/>
 {[12,105,317,248].map((x,i)=><path key={x} transform={`translate(${x} ${[34,19,26,49][i]}) scale(${i%2?.65:1})`} fill="white" opacity=".78" d="M0 10Q4 2 16 4Q29 -16 44 3Q60 1 66 10Z"/>)}
 <path fill={hill} d="M0 76L48 50L76 62L120 46L205 84L302 59L342 43L400 64V112H0Z"/>
 {building(55,74,290,2)}{building(93,63,215,3)}
 {n===0?<g>{building(182,37,36,3)}<path fill={roof} d="M179 29L200 10L221 29Z"/><circle cx="200" cy="46" r="8" fill="ivory"/><path d="M200 41V46L204 48" fill="none" stroke={glass}/></g>:n===1?<g>{[135,228].map(x=><g key={x}>{building(x,52,37,4)}<path fill={roof} d={`M${x-2} 44l20 -30 21 30Z`}/></g>)}<path fill={wall} d="M169 64Q200 5 231 64Z"/></g>:<g>{building(186,24,28,5)}<path d="M182 16H218L200 6Z" fill={roof}/><circle cx="200" cy="34" r="7" fill="ivory"/></g>}
 {building(151,68,98,3)}
 <path d="M142 70L200 44L258 70Z" fill="#fff2d6" stroke={roof} strokeWidth="3"/><path d="M158 66L200 49L242 66Z" fill={wall}/>
 {[154,169,184,210,225,240].map(x=><rect key={x} x={x} y="72" width="6" height="38" fill="#fff4da"/>)}
 <path fill={glass} d="M191 112V94a9 9 0 0 1 18 0v18Z"/><path stroke="#fff4dc" strokeWidth="5" d="M145 109H255"/>
 {[0,400].map(x=><g key={x} transform={`translate(${x} 0) scale(${x?-1:1} 1)`}>
 {[5,29,53,77,103,124].map((a,i)=><g key={a} transform={`translate(${a} ${[44,60,47,75,68,90][i]})`}><path stroke={dark} strokeWidth="4" d="M0 10V78"/><ellipse cy="14" rx={i%2?24:12} ry={i%2?24:32} fill={i%2?leaf:dark}/><ellipse cx="-5" cy="8" rx="9" ry="18" fill={leaf}/></g>)}
 <path fill={dark} d="M0 88Q20 70 48 95Q70 79 92 102Q121 89 145 112H0Z"/></g>)}
 <path stroke={dark} fill="none" d="M78 25q4 0 6 4q2 -4 6 -4m4 8q3 0 5 3q2 -3 5 -3"/></svg>
}
