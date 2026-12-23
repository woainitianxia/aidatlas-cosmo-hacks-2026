import type {AidOffer,FundingInputs} from '../types/aid'
export interface InstitutionDataProvider {providerName:string; listPresetOffers():AidOffer[]}
function preset(id:string,schoolName:string,category:string,cost:[number,number,number],gift:[number,number,number],other:[number,number,number,number],gpaRenewalFloor:number|null,programType:AidOffer['programType']='undergrad-4yr'):AidOffer{
 const [tuitionAndFees,housingAndFood,booksAndPersonal]=cost
 const [institutionalGrant,federalStateGrant,externalScholarship]=gift
 const [workStudyOffer,subsidizedLoan,unsubsidizedLoan,privateOrPlusLoan]=other
 return {id,schoolName,category,programType,years:programType==='masters-2yr'?2:4,tuitionAndFees,housingAndFood,booksAndPersonal,institutionalGrant,federalStateGrant,externalScholarship,workStudyOffer,subsidizedLoan,unsubsidizedLoan,privateOrPlusLoan,gpaRenewalFloor,scholarshipRenewable:true,tuitionInflationRate:.04}
}
export class BuiltInDatasetProvider implements InstitutionDataProvider {
 providerName='Illustrative 2026–27 offers'
 listPresetOffers(){return [
 preset('state','Midwest State Flagship','Public • In-state',[12400,13200,2400],[4500,5000,1500],[2200,3500,2000,0],2.5),
 preset('tech','Pacific Tech Institute','Private • Research',[64000,19000,3000],[31000,3000,2000],[3000,3500,2000,3500],3.3),
 preset('lakes','Great Lakes Engineering','Public • Out-of-state',[40500,14500,3000],[15000,2500,2500],[2500,3500,4000,9000],3.2),
 preset('arts','Cascadia Liberal Arts College','Private • Liberal arts',[54000,16000,2500],[47000,4000,1500],[2000,3500,2000,0],3),
 preset('cc','Metro CC → State Flagship','Transfer • 2+2 average',[8200,6800,2000],[3000,5000,1000],[1800,2000,0,0],2,'transfer-2plus2'),
 preset('ms','Northeast Applied Systems','M.S. • Assistantship',[32000,16500,2500],[18000,0,0],[0,0,20500,0],3,'masters-2yr')
 ]}
}
export const presets=new BuiltInDatasetProvider().listPresetOffers()
export const salaries={'Computer Science':92000,'Industrial Engineering':76000,Nursing:78000,'Business Analytics':72000,'Biology / Pre-Health':54000,Education:49000,'Liberal Arts':52000}
export const JUDGE_DEMO_OFFER_IDS=['state','tech','lakes']
export const JUDGE_DEMO_FUNDING_INPUTS:FundingInputs={familyAnnualContribution:4500,savings529Total:8000,workStudyHourlyRate:16,offCampusHourlyRate:18,maxWeeklyWorkHours:20,academicWeeksPerYear:30,summerInternshipNetSavings:3000,scholarshipHoursPerYear:25,subsidizedRate:.0653,unsubsidizedRate:.0653,privatePlusRate:.0808,mode:'balanced'}

// A deployment can inject its own authenticated loader. No requests run in the built-in app.
export class GradBuddyApiProvider implements InstitutionDataProvider {
  providerName = 'GradBuddy'
  private cached: AidOffer[] = []
  private fallback = new BuiltInDatasetProvider()
  constructor(private loader?: (endpoint:string,key:string)=>Promise<AidOffer[]>) {}
  async refresh(endpoint:string,key:string) {
    try {
      if (this.loader && endpoint && key) this.cached = await this.loader(endpoint,key)
    } catch {
      this.cached = []
    }
    return this.listPresetOffers()
  }
  listPresetOffers() {
    return this.cached.length ? this.cached.map(o=>({...o})) : this.fallback.listPresetOffers()
  }
}
