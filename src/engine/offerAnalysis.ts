import type {AidOffer,OfferAnalysis} from '../types/aid'
// Flat nominal gift awards. Only tuition and housing inflate.
export function netCost(o:AidOffer,i:number){
 const gift=i&&!o.scholarshipRenewable?0:o.institutionalGrant+o.federalStateGrant+o.externalScholarship
 return Math.max(0,(o.tuitionAndFees+o.housingAndFood)*(1+o.tuitionInflationRate)**i+o.booksAndPersonal-gift)
}
export function analyzeOffer(o:AidOffer,rates:{unsubsidizedRate?:number;privatePlusRate?:number}={}):OfferAnalysis{
 const annualCOA=o.tuitionAndFees+o.housingAndFood+o.booksAndPersonal
 const annualGiftAid=o.institutionalGrant+o.federalStateGrant+o.externalScholarship
 const annualLoans=o.subsidizedLoan+o.unsubsidizedLoan+o.privateOrPlusLoan
 const headlineAwardTotal=annualGiftAid+o.workStudyOffer+annualLoans
 const totalPrincipalBorrowed=annualLoans*o.years
 // Beginning-of-year disbursements accrue N, N-1, ... 1 years of simple interest.
 const inSchoolAccruedInterest=(o.unsubsidizedLoan*(rates.unsubsidizedRate??(o.programType==='masters-2yr'?.0808:.0653))+o.privateOrPlusLoan*(rates.privatePlusRate??.0808))*o.years*(o.years+1)/2
 return {offer:o,annualCOA,annualGiftAid,annualSelfHelp:o.workStudyOffer,annualLoans,headlineAwardTotal,hiddenDebtSharePct:headlineAwardTotal?100*(annualLoans+o.workStudyOffer)/headlineAwardTotal:0,annualTrueNetPrice:netCost(o,0),totalProgramNetCost:Array.from({length:o.years},(_,i)=>netCost(o,i)).reduce((a,b)=>a+b,0),totalPrincipalBorrowed,inSchoolAccruedInterest,debtAtGraduation:totalPrincipalBorrowed+inSchoolAccruedInterest,renewalRiskFlag:!o.scholarshipRenewable||(o.gpaRenewalFloor??0)>=3.2}
}
export function rankOffers(list:OfferAnalysis[]){
 const cost=Math.max(1,...list.map(a=>a.totalProgramNetCost)), debt=Math.max(1,...list.map(a=>a.debtAtGraduation))
 return list.map(a=>({offerId:a.offer.id,compositeScore:Math.round(100-55*a.totalProgramNetCost/cost-35*a.debtAtGraduation/debt-Number(a.renewalRiskFlag)*10),badge:a.renewalRiskFlag?'Check renewal':'Lower renewal risk',rationale:'$'+Math.round(a.annualTrueNetPrice).toLocaleString('en-US')+' first-year net price. '+(a.renewalRiskFlag?'Review grant conditions before committing.':'No strict GPA threshold modeled.')})).sort((a,b)=>b.compositeScore-a.compositeScore)
}
