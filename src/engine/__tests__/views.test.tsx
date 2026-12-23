import {renderToStaticMarkup} from 'react-dom/server'
import {expect,it} from 'vitest'
import App,{usePlan} from '../../App'
import FundingOptimizer from '../../components/FundingOptimizer'
import RepaymentSimulator from '../../components/RepaymentSimulator'
import DecisionMemo from '../../components/DecisionMemo'
function Dashboard(){
 const props=usePlan()
 return <><FundingOptimizer {...props}/><RepaymentSimulator {...props}/><DecisionMemo {...props}/></>
}
it('renders three default offers offline',()=>{
 const html=renderToStaticMarkup(<App/>)
 expect(html.match(/<article/g)).toHaveLength(3)
 expect(html).toContain('Pacific Tech Institute')
})
it('renders complete demo projections without browser storage',()=>{
 const html=renderToStaticMarkup(<Dashboard/>)
 expect(html).toContain('Industrial Engineering')
 expect(html).toContain('Copy Appeal Letter')
 expect(html).toContain('Work hours vs. graduation debt')
 expect(html).not.toMatch(/NaN|Infinity/)
})
