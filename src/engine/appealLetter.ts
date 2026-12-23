import type {OfferAnalysis} from '../types/aid'
export const money=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
export function generateAppealLetter(t:OfferAnalysis,c:OfferAnalysis|null,note=''){
 const gap=t.annualTrueNetPrice-(c?.annualTrueNetPrice??t.annualTrueNetPrice)
 return [`Subject: Request for financial aid reconsideration at ${t.offer.schoolName}`,
 'Dear Financial Aid Committee,',
 `Thank you for my admission to ${t.offer.schoolName} and for the institutional grant of ${money(t.offer.institutionalGrant)}. After all gift aid, my estimated first-year net price is ${money(t.annualTrueNetPrice)}.`,
 c?`${c.offer.schoolName} would cost ${money(c.annualTrueNetPrice)} after gift aid, ${gap===0?'the same net price':money(Math.abs(gap))+(gap>0?' less':' more')} per year based on first-year figures.`:'',
 note.trim(),
 `Would you consider ${gap>0?money(gap)+' in additional renewable grant aid to close this gap':'additional renewable grant aid to reduce my borrowing'}? I would be happy to provide supporting documents or award letters.`,
 'Thank you for your time and consideration.',
 'Sincerely,\n[Your name]\n[Student ID]'].filter(Boolean).join('\n\n')
}
