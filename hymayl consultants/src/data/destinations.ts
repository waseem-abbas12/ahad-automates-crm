export interface GlobalDestination {
  id: 'italy' | 'china' | 'malaysia' | 'cyprus' | 'usa' | 'uk' | 'new-zealand';
  code: string;
  name: string;
  tagline: string;
  bestFor: string;
  consultancyFee: string;
  consultancyNumberUSD: number;
  processingTime: string;
  ieltsRequired: boolean;
  ieltsSummary: string;
  minMarksPercent: number;
  ageRange: string;
  minAge: number;
  maxAge: number;
  gapPolicy: string;
  bankStatementRequired: boolean;
  accentColor: 'emerald' | 'red' | 'amber' | 'sky' | 'violet' | 'rose' | 'teal';
  badge: string;
  whatsappKeyword: string;
  routePath?: string;
  eligibilityBullets: string[];
  nigerianEligibility?: string[];
  requirements: string[];
  benefits: string[];
  highlightsShort: string;
}

export interface PaymentInstallmentPart {
  part: string;
  title: string;
  amount: string;
  timing: string;
  badgeColor: 'amber' | 'emerald' | 'sky';
  summary: string;
  guarantees: string[];
}

export const SAFE_THREE_PART_PAYMENT_PLAN: PaymentInstallmentPart[] = [
  {
    part: 'Part 1',
    title: 'To Start Application',
    amount: '$500',
    timing: 'BEFORE Admission',
    badgeColor: 'amber',
    summary: 'Initial file opening deposit to launch your 2027 admissions and scholarship campaign immediately.',
    guarantees: [
      'Apply to 3 top universities simultaneously',
      'Scholarship application filing (DSU / CSC / Merit)',
      'Custom Motivation Letter + European/Academic CV drafting',
      'Reserves your September 2027 processing slot',
    ],
  },
  {
    part: 'Part 2',
    title: 'After Admission & Scholarship',
    amount: '$1,000',
    timing: 'AFTER You See Letters',
    badgeColor: 'emerald',
    summary: 'Zero blind risk — you inspect your official Admission Letter and Scholarship Letter first, then pay.',
    guarantees: [
      'Pay ONLY AFTER seeing your name on the Admission Letter',
      'Verify your Scholarship / Fee Waiver award before paying',
      'If admission is not secured, you DO NOT pay Part 2',
      'Covers embassy file prep, legalization & visa appointment',
    ],
  },
  {
    part: 'Part 3',
    title: 'After Visa Approval',
    amount: '$1,000',
    timing: 'AFTER Visa Is Approved',
    badgeColor: 'sky',
    summary: 'Final milestone payment — paid strictly AFTER your passport is stamped and visa is approved.',
    guarantees: [
      '100% result-backed: $2,000 out of $2,500 paid AFTER results',
      'Includes pre-departure briefing & accommodation guidance',
      'Full receipt & transparent installment tracking',
      'Zero hidden charges at any stage of processing',
    ],
  },
];

export const ITALY_MBBS_2027 = {
  title: 'MBBS in Italy — 2027 Intake',
  subtitle: '6 Years • 100% English Medium • IMAT Medical Pathway',
  consultancyFee: '$2,500 Only',
  installmentNote: 'Available via 3-Part Safe Payment Plan ($500 Start → $1,000 After Admission → $1,000 After Visa)',
  tuitionRange: '€1,500 – €3,000 / Year (FREE with DSU Scholarship)',
  scholarshipBenefit: 'Tuition FREE + Stipend up to €7,200 / Year (~₦11,500,000 / Year)',
  imatExamFee: '~€130 (Paid directly by student)',
  imatExamDate: 'September 2027',
  applicationStart: 'April 2027',
  processingTime: '3–4 Months',
  seatsPerUniversity: '30–50 International Seats Only per University',
  recognition: 'Valid in Nigeria (MDCN), Pakistan (PM&DC), UK (GMC), USA (ECFMG) & All Europe',
  eligibility: [
    'WAEC / NECO: Minimum 5 Credits (English, Maths, Biology, Chemistry, Physics)',
    'Pakistani / Intl Equivalent: FSc Pre-Medical / A-Levels (Minimum 60%)',
    'Age: 17 to 30 Years • Study Gap: Max 3 Years Acceptable',
    'IMAT Test: Compulsory (Full Humayl preparation & registration guidance)',
    'IELTS: Not Compulsory (6.0 recommended if available)',
  ],
  documents: [
    'International Passport',
    'WAEC / NECO or FSc / A-Level Result',
    'Passport Photo (White Background)',
    'Academic CV',
    'Motivation Letter (Prepared by Humayl Team)',
  ],
  universities: [
    { name: 'University of Milan', tag: 'Best for MBBS in Italy', city: 'Milan' },
    { name: 'Sapienza University of Rome', tag: 'World Top 135 • Lazio DSU', city: 'Rome' },
    { name: 'University of Bologna', tag: 'Oldest University • ER.GO DSU', city: 'Bologna' },
    { name: 'University of Turin', tag: 'EDISU Piemonte Grant', city: 'Turin' },
    { name: 'University of Pavia', tag: 'Historic English MBBS Hub', city: 'Pavia' },
    { name: 'University of Naples', tag: 'Coastal Public Medical', city: 'Naples' },
  ],
};

export const GLOBAL_DESTINATIONS: GlobalDestination[] = [
  {
    id: 'italy',
    code: 'IT',
    name: 'Italy',
    tagline: 'Tuition FREE + €7,000–€7,200/yr DSU Stipend (Study & MBBS)',
    bestFor: 'BS, MS, PhD & MBBS (6 Yrs English) — Low Fees + Full DSU Scholarship',
    consultancyFee: '$1,000 Only (Study) / $2,500 (MBBS)',
    consultancyNumberUSD: 1000,
    processingTime: '2–3 Months',
    ieltsRequired: false,
    ieltsSummary: 'Not Compulsory (Interview / IELTS 6.0 boosts scholarship)',
    minMarksPercent: 60,
    ageRange: '18 to 30 Years (MBBS 17–30)',
    minAge: 17,
    maxAge: 32,
    gapPolicy: 'Max 3 Years Acceptable',
    bankStatementRequired: false,
    accentColor: 'emerald',
    badge: 'DSU Free Tuition + €7,200/yr',
    whatsappKeyword: 'ITALY',
    routePath: '/italy',
    highlightsShort: '60% Marks • No IELTS • €7,200/yr (~₦11.5M/yr)',
    eligibilityBullets: [
      'Bachelor: Matric + Inter Minimum 60% Marks (WAEC/NECO 5 Credits incl. English & Maths)',
      'Masters: Bachelor Minimum 60% Marks (BSc / HND Minimum Second Class Lower 2.2)',
      'Age: 18–30 Years (Nigerians BS 18–28, MS 21–32) • Gap: Max 3 Years',
      'IELTS: Not Compulsory — Admission possible via Interview (6.0 boosts award)',
    ],
    nigerianEligibility: [
      'WAEC / NECO 5 Credits (English + Maths) for Bachelor; BSc / HND 2.2 for Masters',
      'DSU Stipend €7,200/yr (~₦11,500,000/yr / ~₦950,000/mo) + Canteen Card',
    ],
    requirements: [
      'International Passport',
      'Matric + Inter / WAEC / Bachelor Result',
      'CV + Motivation Letter (Prepared by Us)',
      'Passport Photo (White Background)',
    ],
    benefits: [
      'Tuition: €1,500–€3,000/yr → FREE with DSU Scholarship',
      'Hostel FREE / Subsidized + Free Meals Canteen Card',
      'Yearly Stipend €7,000–€7,200 (~₦11,500,000/yr)',
      '20 Hours/Week Part-Time Work + 1 Year Job Search Visa in Europe',
    ],
  },
  {
    id: 'china',
    code: 'CN',
    name: 'China',
    tagline: '100% Fully Funded — Tuition & Hostel FREE + 2,500–3,500 RMB/mo',
    bestFor: 'Language, BS/MBBS, MS & PhD (Fully Funded CSC + Z-Visa)',
    consultancyFee: '$1,500 Only',
    consultancyNumberUSD: 1500,
    processingTime: '1–2 Months',
    ieltsRequired: false,
    ieltsSummary: 'Not Required',
    minMarksPercent: 55,
    ageRange: 'BS 18–25 / MS 18–35 / PhD 18–40',
    minAge: 18,
    maxAge: 40,
    gapPolicy: 'Acceptable',
    bankStatementRequired: false,
    accentColor: 'red',
    badge: 'Fully Funded + Stipend',
    whatsappKeyword: 'CHINA',
    routePath: '/china',
    highlightsShort: '55% Marks • No IELTS • Stipend up to 3,500 RMB',
    eligibilityBullets: [
      'Bachelor: Matric + Inter Minimum 55% Marks (Age 18–25)',
      'Masters: Bachelor Minimum 60% Marks (Age 18–35)',
      'PhD: Masters Minimum 60% Marks (Age 18–40)',
      'Gap: Acceptable • IELTS: Not Required',
    ],
    requirements: [
      'Passport',
      'Matric / Inter / Bachelor Result',
      'CV + Passport Photo',
      'No IELTS Required',
    ],
    benefits: [
      'Tuition FREE + University Hostel FREE',
      'Monthly Cash Stipend: Bachelor 2,500 RMB / Masters 3,000 RMB / PhD 3,500 RMB',
      'Family Can Join on S1 Dependent Visa',
      'Fast 1–2 Months Processing + PM&DC English MBBS & Z-Visa Tracks',
    ],
  },
  {
    id: 'malaysia',
    code: 'MY',
    name: 'Malaysia',
    tagline: 'Easiest Visa (99% Ratio) • Fastest 3–4 Weeks Processing',
    bestFor: 'Jaldi Jana Hai, Low Budget & Fast-Track English Admissions',
    consultancyFee: '$1,000 Only',
    consultancyNumberUSD: 1000,
    processingTime: '3–4 Weeks — FASTEST',
    ieltsRequired: false,
    ieltsSummary: 'Not Required',
    minMarksPercent: 50,
    ageRange: '17 to 35 Years',
    minAge: 17,
    maxAge: 35,
    gapPolicy: 'Acceptable — No Problem',
    bankStatementRequired: false,
    accentColor: 'amber',
    badge: '99% Visa • 3–4 Weeks',
    whatsappKeyword: 'MALAYSIA',
    highlightsShort: '50% Marks • No IELTS • Fastest 3–4 Weeks',
    eligibilityBullets: [
      'Diploma / Foundation: Matric Minimum 50% Marks',
      'Bachelor: Matric + Inter Minimum 50% Marks',
      'Masters: Bachelor Pass',
      'Age: 17–35 Years • Gap: Acceptable (No Problem)',
    ],
    requirements: [
      'Passport',
      'Matric + Inter / Bachelor Result',
      'Passport Photo',
      'No IELTS Required',
    ],
    benefits: [
      'Easiest Visa — 99% Approval Ratio',
      'Fastest Processing in 3–4 Weeks',
      'Low Tuition Fees & English-Medium Universities',
      'Part-Time Work Allowed',
    ],
  },
  {
    id: 'cyprus',
    code: 'CY',
    name: 'Cyprus (Europe)',
    tagline: 'Europe Study Visa • Low Tuition • Part-Time Work Allowed',
    bestFor: 'Affordable Europe Entry + Work Flexibility',
    consultancyFee: '$1,000 Only',
    consultancyNumberUSD: 1000,
    processingTime: '2 Months',
    ieltsRequired: false,
    ieltsSummary: 'Not Compulsory (University Interview Hoga)',
    minMarksPercent: 50,
    ageRange: '18 to 32 Years',
    minAge: 18,
    maxAge: 32,
    gapPolicy: 'Max 4 Years Acceptable',
    bankStatementRequired: true,
    accentColor: 'sky',
    badge: 'Europe Visa • 50% Marks',
    whatsappKeyword: 'CYPRUS',
    highlightsShort: '50% Marks • No IELTS • Europe Visa',
    eligibilityBullets: [
      'Bachelor: Matric + Inter Minimum 50% Marks',
      'Masters: Bachelor Minimum 50% Marks',
      'Age: 18–32 Years • Study Gap: Max 4 Years Acceptable',
      'IELTS: Not Compulsory (Interview Hoga) • Bank Statement Required',
    ],
    requirements: [
      'Passport',
      'Matric + Inter / Bachelor Result',
      'University Interview Preparation (We Guide)',
      'Bank Statement',
    ],
    benefits: [
      'Official Europe Study Visa with Low Tuition Fees',
      'Part-Time Work Allowed During Study',
      'After Study: Pathway to Move & Work Across Europe',
      'Up to 4 Years Study Gap Accepted',
    ],
  },
  {
    id: 'usa',
    code: 'US',
    name: 'USA',
    tagline: 'World Top Universities • 1–3 Years OPT Work Permit',
    bestFor: 'Top Global Universities, High Future & STEM OPT Career',
    consultancyFee: '$1,000 Only',
    consultancyNumberUSD: 1000,
    processingTime: '3–4 Months',
    ieltsRequired: true,
    ieltsSummary: 'IELTS 6.0+ Compulsory + Embassy Interview Compulsory',
    minMarksPercent: 60,
    ageRange: '18 to 35 Years',
    minAge: 18,
    maxAge: 35,
    gapPolicy: 'Acceptable if Properly Explained',
    bankStatementRequired: true,
    accentColor: 'violet',
    badge: '1–3 Yrs OPT Work',
    whatsappKeyword: 'USA',
    highlightsShort: '60% Marks • IELTS 6.0+ • Embassy Interview',
    eligibilityBullets: [
      'Bachelor: Matric + Inter Minimum 60% Marks',
      'Masters: Bachelor Minimum 60% Marks',
      'Age: 18–35 Years • Gap: Must be Explained',
      'IELTS 6.0+ Compulsory + Embassy Interview Compulsory',
    ],
    requirements: [
      'Passport',
      'Matric + Inter / Bachelor Result',
      'IELTS 6.0+ Score Card',
      'Bank Statement & Embassy Interview Prep',
    ],
    benefits: [
      'Admission to Top-Ranked American Universities',
      'On-Campus Part-Time Work Allowed',
      '1 to 3 Years OPT Work Permit After Graduation',
      'High Post-Study Career & Salary Growth',
    ],
  },
  {
    id: 'uk',
    code: 'UK',
    name: 'United Kingdom (UK)',
    tagline: '1 Year Masters + 2 Years PSW Work Visa + Family Allowed',
    bestFor: 'Fast 1-Year Masters, 2-Year PSW Work Visa & Dependent Option',
    consultancyFee: '$1,000 Only',
    consultancyNumberUSD: 1000,
    processingTime: '2–3 Months',
    ieltsRequired: true,
    ieltsSummary: 'IELTS 6.0+ / 6.5 Compulsory',
    minMarksPercent: 55,
    ageRange: '18 to 38 Years',
    minAge: 18,
    maxAge: 38,
    gapPolicy: 'Acceptable with Valid Reason',
    bankStatementRequired: true,
    accentColor: 'rose',
    badge: '2 Yrs PSW Work Visa',
    whatsappKeyword: 'UK',
    highlightsShort: '55–60% Marks • IELTS 6.0+ • 2 Yrs PSW',
    eligibilityBullets: [
      'Bachelor: Matric + Inter Minimum 60% Marks',
      'Masters: Bachelor Minimum 55% Marks (2.5 CGPA)',
      'Age: 18–38 Years • Gap: Acceptable with Reason',
      'IELTS 6.0+ / 6.5 Compulsory • Bank Statement Required',
    ],
    requirements: [
      'Passport',
      'Bachelor / Inter Result',
      'IELTS 6.0+ / 6.5 Score Card',
      'UKVI Bank Statement',
    ],
    benefits: [
      'Masters Completed in Only 1 Year',
      '2 Years PSW (Post-Study Work Visa) Guaranteed Route',
      '20 Hours/Week Part-Time Work Allowed',
      'Family / Dependents Can Join Eligible Masters / PhD Tracks',
    ],
  },
  {
    id: 'new-zealand',
    code: 'NZ',
    name: 'New Zealand',
    tagline: 'High Visa Ratio • 3 Years Work Visa After Study + PR Path',
    bestFor: 'Long-Term PR Settlement & 3-Year Post-Study Work Rights',
    consultancyFee: '$1,000 Only',
    consultancyNumberUSD: 1000,
    processingTime: '3 Months',
    ieltsRequired: true,
    ieltsSummary: 'IELTS 6.0+ Compulsory',
    minMarksPercent: 55,
    ageRange: '18 to 38 Years',
    minAge: 18,
    maxAge: 38,
    gapPolicy: 'Acceptable with Valid Reason',
    bankStatementRequired: true,
    accentColor: 'teal',
    badge: '3 Yrs Work + PR Path',
    whatsappKeyword: 'NEW ZEALAND',
    highlightsShort: '55% Marks • IELTS 6.0+ • 3 Yrs Work + PR',
    eligibilityBullets: [
      'Diploma / Bachelor: Matric + Inter Minimum 55% Marks',
      'Masters: Bachelor Minimum 55% Marks',
      'Age: 18–38 Years • Gap: Acceptable with Reason',
      'IELTS 6.0+ Compulsory • Bank Statement Required',
    ],
    requirements: [
      'Passport',
      'Matric + Inter / Bachelor Result',
      'IELTS 6.0+ Score Card',
      'Bank Statement',
    ],
    benefits: [
      'High Student Visa Approval Ratio',
      'Part-Time Work Allowed During Study',
      '3 Years Post-Study Work Visa After Graduation',
      'Direct Permanent Residency (PR) Pathway',
    ],
  },
];
