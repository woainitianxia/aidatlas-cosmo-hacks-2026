import {it,expect} from 'vitest'
import {presets} from '../../data/institutions'
import {analyzeOffer,rankOffers} from '../offerAnalysis'
import {generateAppealLetter} from '../appealLetter'
const [state,tech]=presets
const a=analyzeOffer(tech),b=analyzeOffer(state)
it('sums sticker costs',()=>expect(a.annualCOA).toBe(86000))
it('includes earned aid in headline',()=>expect(a.headlineAwardTotal).toBe(48000))
it('isolates gift aid',()=>expect(a.annualGiftAid).toBe(36000))
it('measures inflated share',()=>expect(a.hiddenDebtSharePct).toBe(25))
it('does not subtract loans or wages',()=>expect(a.annualTrueNetPrice).toBe(50000))
it('handles an empty letter',()=>expect(analyzeOffer({...state,institutionalGrant:0,federalStateGrant:0,externalScholarship:0,workStudyOffer:0,subsidizedLoan:0,unsubsidizedLoan:0}).hiddenDebtSharePct).toBe(0))
it('floors net cost at zero',()=>expect(analyzeOffer({...state,institutionalGrant:999999}).totalProgramNetCost).toBe(0))
it('inflates only housing and tuition',()=>expect(analyzeOffer({...state,years:2}).totalProgramNetCost).toBeCloseTo(35024))
it('removes nonrenewable grants',()=>expect(analyzeOffer({...tech,scholarshipRenewable:false}).totalProgramNetCost-a.totalProgramNetCost).toBeCloseTo(108000))
it('flags strict GPA',()=>expect(a.renewalRiskFlag).toBe(true))
it('accrues 4+3+2+1 years',()=>expect(analyzeOffer(tech,{unsubsidizedRate:.05,privatePlusRate:.1}).inSchoolAccruedInterest).toBe(4500))
it('excludes subsidized interest',()=>expect(analyzeOffer({...state,unsubsidizedLoan:0}).debtAtGraduation).toBe(14000))
it('uses graduate rate',()=>expect(analyzeOffer(presets[5]).inSchoolAccruedInterest).toBeCloseTo(20500*.0808*3))
it('ranks lower costs first',()=>expect(rankOffers([a,b])[0].offerId).toBe(state.id))
it('requests precise net gap',()=>expect(generateAppealLetter(a,b)).toContain('$33,000'))
it('includes institutional grant',()=>expect(generateAppealLetter(a,null)).toContain('$31,000'))
it('preserves personal context',()=>expect(generateAppealLetter(a,null,'My circumstances changed.')).toContain('My circumstances changed.'))
it('does not claim costlier competitor saves money',()=>expect(generateAppealLetter(b,a)).toContain('$33,000 more'))
