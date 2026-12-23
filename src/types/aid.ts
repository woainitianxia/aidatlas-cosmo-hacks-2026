export type OfferProgramType = "undergrad-4yr" | "transfer-2plus2" | "masters-2yr"
export interface AidOffer {
 id:string; schoolName:string; category:string; programType:OfferProgramType; years:number
 tuitionAndFees:number; housingAndFood:number; booksAndPersonal:number
 institutionalGrant:number; federalStateGrant:number; externalScholarship:number; workStudyOffer:number
 subsidizedLoan:number; unsubsidizedLoan:number; privateOrPlusLoan:number
 scholarshipRenewable:boolean; gpaRenewalFloor:number|null; tuitionInflationRate:number
}
export interface OfferAnalysis {
 offer:AidOffer; annualCOA:number; annualGiftAid:number; annualSelfHelp:number; annualLoans:number
 headlineAwardTotal:number; hiddenDebtSharePct:number; annualTrueNetPrice:number; totalProgramNetCost:number
 totalPrincipalBorrowed:number; inSchoolAccruedInterest:number; debtAtGraduation:number; renewalRiskFlag:boolean
}
export type FundingStrategyMode = 'min-debt'|'balanced'|'protect-gpa'
export interface FundingInputs {
 familyAnnualContribution:number; savings529Total:number; workStudyHourlyRate:number; offCampusHourlyRate:number
 maxWeeklyWorkHours:number; academicWeeksPerYear:number; summerInternshipNetSavings:number; scholarshipHoursPerYear:number
 subsidizedRate:number; unsubsidizedRate:number; privatePlusRate:number; mode:FundingStrategyMode
}
export interface FundingAllocation {
 recommendedWorkStudyHours:number; recommendedOffCampusHours:number; totalWeeklyWorkHours:number
 annualWorkIncome:number; annualSummerIncome:number; annualScholarshipYield:number; annual529Draw:number
 annualFamilyContribution:number; annualSubsidizedLoan:number; annualUnsubsidizedLoan:number; annualPrivateLoan:number
 remainingUnmetGap:number; projectedDebtAtGraduation:number; burnoutRiskScore:number; burnoutTier:'low'|'moderate'|'high'; gpaRenewalSafe:boolean
 weightedApr:number
}
export interface ParetoPoint {weeklyWorkHours:number; projectedDebtAtGraduation:number; burnoutRiskScore:number; annualWorkIncome:number}
export type RepaymentPlanType='standard'|'graduated'|'idr'
export interface RepaymentInputs {debtAtGraduation:number; weightedApr:number; startingSalary:number; annualSalaryGrowth:number; extraMonthlyPayment:number; federalPovertyLine:number}
export interface RepaymentPlanResult {
 plan:RepaymentPlanType; label:string; initialMonthlyPayment:number; peakMonthlyPayment:number; totalPaid:number; totalInterest:number; payoffMonths:number; forgivenessAmount:number; dtiPercent:number; dtiTier:'safe'|'caution'|'stretched'
 yearlyBalances:{year:number; balance:number; cumulativePaid:number; annualIncome:number}[]
}
