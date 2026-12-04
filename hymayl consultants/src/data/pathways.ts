import type { CountryId } from '../context/RouterContext';

export interface PathwayDetail {
  slug: string;
  country: CountryId;
  title: string;
  shortTitle: string;
  tag: string;
  badgeColor: 'red' | 'amber' | 'emerald' | 'sky';
  summary: string;
  duration: string;
  intake: string;
  visaType: string;
  eligibility: string;
  fundingOrFee: string;
  highlights: string[];
  documents: string[];
  processSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
  extraLinks?: {
    label: string;
    path: string;
  }[];
}

export interface CountryConfig {
  id: CountryId;
  name: string;
  code: string;
  headline: string;
  subheadline: string;
  intakeLabel: string;
  policyNote: string;
  studyVisaOnly?: boolean;
}

export const COUNTRIES: Record<CountryId, CountryConfig> = {
  china: {
    id: 'china',
    name: 'China',
    code: 'CN',
    headline: 'China Study & Work Permit Pathways (2027)',
    subheadline:
      'Choose your exact academic or career track in China — from post-Matric Chinese language foundations and BS/MBBS degrees to fully-funded MS/PhD scholarships and Z-Visa work permit consultancy.',
    intakeLabel: 'March & September 2027 Intakes Open',
    policyNote: 'MOE-gazetted universities, CSC scholarships & legal Z-Visa consultancy available.',
  },
  italy: {
    id: 'italy',
    name: 'Italy',
    code: 'IT',
    headline: 'Italy Study Visa & 2027 Scholarship Pathways',
    subheadline:
      'Focused on Italian public university admissions and fully-funded regional & national scholarships (DSU, MAECI, Invest Your Talent) for Pakistani students.',
    intakeLabel: 'September 2027 Intake • Scholarship Target',
    policyNote: 'Study Visa Only — We do NOT process Italy work permits.',
    studyVisaOnly: true,
  },
};

export const PATHWAYS: PathwayDetail[] = [
  // ======================== CHINA PATHWAYS ========================
  {
    slug: 'language-course',
    country: 'china',
    title: 'Chinese Language Course (After Matric)',
    shortTitle: 'Language Course (After Matric)',
    tag: 'After Matric • HSK 1–4',
    badgeColor: 'amber',
    summary:
      '1-year intensive Mandarin language foundation program for Matric / O-Level graduates, serving as a direct academic bridge into BS, diploma, and scholarship tracks in China.',
    duration: '1 Academic Year (2 Semesters)',
    intake: 'March 2027 & September 2027',
    visaType: 'X1 / X2 Student Visa',
    eligibility:
      'Matric / O-Level Pass (minimum 50% marks), valid passport, age 16+, clean medical & police record.',
    fundingOrFee:
      'Approx. 8,000 – 14,000 RMB/year tuition • 3,000 – 4,500 RMB/year campus dormitory.',
    highlights: [
      'Ideal head-start directly after Matric without waiting 2 years for FSc completion',
      'Structured HSK Level 1 to Level 4 training by native university faculty',
      'Direct progression pathway into Chinese BS, Engineering, or Technical degrees',
      'Campus hostel housing with Halal Muslim canteens & biometric security',
      'Airport reception, SIM card, and bank account setup managed by Humayl China desk',
    ],
    documents: [
      'Matric / O-Level Certificate & Marksheet (IBCC & MOFA attested)',
      'Valid Pakistani Passport (minimum 12 months validity)',
      'Foreigner Physical Examination Form (medical fitness report)',
      'Police Character Certificate (clean criminal record)',
      'Passport-size digital photograph (white background)',
      'Parent / Guardian consent letter (for applicants under 18)',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Matric Profile Evaluation',
        desc: 'Submit your Matric result and passport copy for university seat matching.',
      },
      {
        step: '02',
        title: 'Admission Notice & JW202 / DQ Form',
        desc: 'University issues official admission letter and Ministry visa authorization.',
      },
      {
        step: '03',
        title: 'Chinese Embassy Student Visa (X1/X2)',
        desc: 'Guided biometric submission and pre-departure orientation in Pakistan.',
      },
      {
        step: '04',
        title: 'Campus Arrival & HSK Classes',
        desc: 'Airport pickup, hostel handover, and smooth start to 2027 language classes.',
      },
    ],
  },
  {
    slug: 'bs-mbbs',
    country: 'china',
    title: 'BS & MBBS Programs in China (2027)',
    shortTitle: 'BS or MBBS',
    tag: 'FSc / A-Level • English Medium',
    badgeColor: 'red',
    summary:
      '4-year English-medium BS degrees (AI, Computer Science, Engineering, Business) and 5+1 year MBBS across 43 MOE-gazetted, PM&DC-recognized Chinese medical universities.',
    duration: 'BS: 4 Years | MBBS: 5 Years + 1 Year Internship',
    intake: 'March 2027 & September 2027',
    visaType: 'X1 Student Visa',
    eligibility:
      'BS: FSc / ICS / A-Level (60%+ recommended). MBBS: FSc Pre-Medical 60%+ & MDCAT 55%+ for PM&DC NOC.',
    fundingOrFee:
      'MBBS: 18,000 – 36,000 RMB/yr | BS: Silk Road & University Merit Grants (50%–100% tuition waivers for top merit).',
    highlights: [
      '43 official MOE-listed medical colleges 100% taught in English & eligible for PM&DC NOC',
      'Top C9 & Double First-Class engineering faculties for AI, Software, Civil & Robotics BS',
      'Direct university bank remittance — zero middle-man broker markups',
      'Affiliated 3,000–5,200+ bed Grade-A tertiary hospitals for MBBS clinical rotations',
      'Dedicated NLE / USMLE / PLAB career mentorship alongside Halal dorm facilities',
    ],
    documents: [
      'Matric & FSc / A-Level Certificates & Marksheets (IBCC & MOFA attested)',
      'MDCAT Result Card (mandatory for MBBS PM&DC NOC track)',
      'Valid Passport & CNIC / B-Form',
      'Foreigner Physical Examination Form & Police Character Certificate',
      'Bank Statement (minimum balance requirement for visa filing)',
      'English Proficiency / Medium of Instruction Certificate (for BS tracks)',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Eligibility & University Selection',
        desc: 'Match your FSc marks and budget with MOE-gazetted MBBS or BS engineering universities.',
      },
      {
        step: '02',
        title: 'Direct University Offer & JW202',
        desc: 'Receive direct Admission Letter and Beijing Ministry JW202/DQ visa form.',
      },
      {
        step: '03',
        title: 'Attestation & X1 Visa Filing',
        desc: 'Complete IBCC/MOFA attestations and embassy X1 student visa processing.',
      },
      {
        step: '04',
        title: 'On-Ground China Settlement',
        desc: 'Group departure, airport reception, dorm key handover, and university registration.',
      },
    ],
    extraLinks: [
      { label: 'Explore 43 MOE MBBS Colleges', path: '/mbbs-in-china' },
      { label: 'View All Chinese Universities', path: '/programs' },
    ],
  },
  {
    slug: 'ms',
    country: 'china',
    title: 'MS (Master’s) & CSC Scholarships in China (2027)',
    shortTitle: 'MS',
    tag: '16-Year Education • Funded',
    badgeColor: 'emerald',
    summary:
      '2–3 year English-medium Master’s degrees across Engineering, AI/CS, Medical Sciences, and Management with CSC Type A/B, Silk Road, and Provincial Scholarships.',
    duration: '2 to 3 Years',
    intake: 'September 2027 (Scholarship Cycle Open)',
    visaType: 'X1 Student Visa',
    eligibility:
      '16-Year Bachelor’s / BS Degree (CGPA 2.8+/4.0 or 70%+), age under 35, strong study plan & academic references.',
    fundingOrFee:
      'CSC Full Scholarship: 100% Free Tuition + Free Hostel + ~3,000 RMB/month living stipend.',
    highlights: [
      'Full coverage targets under CSC Type A/B, Silk Road, and University Presidential Scholarships',
      'Guided outreach for Professor Pre-Acceptance Letters to boost CSC selection odds',
      '100% English-medium research & coursework across top Chinese national universities',
      'Monthly stipend up to 3,000 RMB covers food and campus living comfortably',
      'Research Proposal & Statement of Purpose review by our postgraduate advisory board',
    ],
    documents: [
      'BS / Bachelor’s Degree & Official Transcript (HEC & MOFA attested)',
      '2 Recommendation Letters from Professors or Associate Professors',
      'Study Plan / Research Proposal (800–1,200 words)',
      'Supervisor Pre-Acceptance Letter (assisted by Humayl team)',
      'IELTS / English Proficiency Certificate (or university MOI where accepted)',
      'Valid Passport, Foreigner Physical Exam Form & Police Clearance',
    ],
    processSteps: [
      {
        step: '01',
        title: 'CGPA Audit & Professor Matching',
        desc: 'Shortlist target Chinese universities and prepare outreach for supervisor acceptance.',
      },
      {
        step: '02',
        title: 'CSC & University Portal Filing',
        desc: 'Submit error-free CSC Scholarship and university portal applications before deadlines.',
      },
      {
        step: '03',
        title: 'Interview Prep & Admission Letter',
        desc: 'Mock technical interviews followed by official Scholarship Award & JW201/JW202 form.',
      },
      {
        step: '04',
        title: 'X1 Visa & Lab Onboarding',
        desc: 'Embassy X1 visa stamping, arrival pickup, and supervisor research group onboarding.',
      },
    ],
  },
  {
    slug: 'phd',
    country: 'china',
    title: 'PhD (Doctoral Research) & Fellowships in China (2027)',
    shortTitle: 'PhD',
    tag: '18-Year Education • 3,500 RMB/mo',
    badgeColor: 'emerald',
    summary:
      '3–4 year fully-funded Doctoral research fellowships in China with supervisor placement, 100% tuition waiver, private campus housing, and ~3,500 RMB/month stipend.',
    duration: '3 to 4 Years',
    intake: 'September 2027 (Early Pre-Acceptance Open)',
    visaType: 'X1 Student Visa',
    eligibility:
      '18-Year MS / MPhil Degree (strong research background, CGPA 3.0+/4.0), age under 40, detailed research proposal.',
    fundingOrFee:
      'CSC / ANSO / Presidential PhD Grant: 100% Tuition + Single Dorm + ~3,500 RMB/month stipend + Medical Insurance.',
    highlights: [
      'Dedicated supervisor outreach & research alignment in C9 and Double First-Class labs',
      'Highest CSC monthly stipend tier (3,500 RMB/month) plus private single-room dormitory',
      'ANSO & University Presidential Fellowships for high-impact science & engineering tracks',
      'Zero tuition fees and access to world-class laboratories and SCI publication grants',
      'Complete documentation, proposal polishing, and interview coaching',
    ],
    documents: [
      'MS / MPhil & BS Degrees and Transcripts (HEC & MOFA attested)',
      'Comprehensive Doctoral Research Proposal (1,500+ words)',
      '2 Academic Recommendation Letters from senior faculty',
      'Academic CV with published papers / thesis abstract',
      'Professor Acceptance Letter (guided outreach)',
      'Passport, Medical Form, Police Clearance & English Proficiency Proof',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Research Alignment & Supervisor Outreach',
        desc: 'Match your MPhil thesis with active Chinese doctoral supervisors and secure acceptance.',
      },
      {
        step: '02',
        title: 'Fellowship & CSC Application',
        desc: 'File CSC, ANSO, and university scholarship applications within the 2027 window.',
      },
      {
        step: '03',
        title: 'Academic Panel Interview & JW201',
        desc: 'Clear the department research interview and receive official funding & visa forms.',
      },
      {
        step: '04',
        title: 'X1 Visa & Research Start',
        desc: 'Visa stamping in Pakistan followed by arrival support and lab registration in China.',
      },
    ],
  },
  {
    slug: 'work-permit-z-visa',
    country: 'china',
    title: 'China Work Permit Consultancy (Z Visa)',
    shortTitle: 'Work Permit Consultancy (Z Visa)',
    tag: 'Z Visa • Legal Work Consultancy',
    badgeColor: 'sky',
    summary:
      'Specialized compliance & documentation consultancy for China Foreigner’s Work Permit Notification and Z-Visa filing for qualified professionals, engineers, and educators.',
    duration: '4 to 8 Weeks (Notice + Embassy Z-Visa)',
    intake: 'Year-Round Rolling Consultancy (2027)',
    visaType: 'Z Work Visa -> Work Permit & Residence Permit',
    eligibility:
      'Bachelor’s Degree or higher, 2+ years relevant post-graduation work experience, valid Chinese employer sponsor, clean criminal record.',
    fundingOrFee:
      'Transparent consultancy fee structure • Paid milestones tied to verified Work Permit Notification & document legalization.',
    highlights: [
      'Work Permit Category A / B points & eligibility assessment before filing',
      'Verification of authentic Chinese employer sponsorship & Notification Letter of Foreigner’s Work Permit',
      'End-to-end degree & police clearance attestation/apostille guidance in Pakistan',
      'Complete Z-Visa Embassy file preparation and mock interview support',
      'Post-arrival 30-day transition checklist for Work Permit Card & Residence Permit',
    ],
    documents: [
      'Bachelor’s / Master’s Degree (HEC, MOFA & Apostille / Legalized)',
      '2+ Years Official Experience Reference Letters matching job role',
      'Notification Letter of Foreigner’s Work Permit (from Chinese employer)',
      'Valid Passport & Police Character Certificate (attested)',
      'Medical Examination Certificate & Signed Employment Contract',
      'Updated Professional CV & Passport Photos',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Eligibility & Employer Verification',
        desc: 'Verify your degree, experience points, and Chinese company sponsorship credentials.',
      },
      {
        step: '02',
        title: 'Document Legalization & Work Permit Notice',
        desc: 'Complete Pakistan attestations so the employer secures the official Work Permit Notice.',
      },
      {
        step: '03',
        title: 'Z-Visa Submission in Pakistan',
        desc: 'Prepare complete visa docket and biometrics at the Chinese Visa Application Center.',
      },
      {
        step: '04',
        title: 'China Arrival & Residence Permit',
        desc: 'Guidance for medical re-check, Work Permit Card issuance, and Residence Permit within 30 days.',
      },
    ],
  },

  // ======================== ITALY PATHWAYS (STUDY VISA ONLY) ========================
  {
    slug: 'bs',
    country: 'italy',
    title: 'BS / Bachelor’s in Italy — Study Visa & DSU Scholarship (2027)',
    shortTitle: 'BS / Bachelor’s (Study Visa)',
    tag: 'Study Visa Only • DSU Scholarship Target',
    badgeColor: 'emerald',
    summary:
      '3-year English-taught Bachelor’s programs in top Italian public universities targeted for DSU Regional Scholarships (tuition waiver + €6,000–€7,500/yr living grant).',
    duration: '3 Years (180 ECTS)',
    intake: 'September 2027 (Applications Open Nov 2026 – Apr 2027)',
    visaType: 'Italy Type-D Study Visa Only (No Work Permit)',
    eligibility:
      '12 Years Education (FSc / A-Level / FA with 60%+), English Proficiency (IELTS 5.5–6.0 or MOI where accepted), TOLC entry test if required.',
    fundingOrFee:
      'DSU Regional Scholarship Target: 100% Tuition Fee Waiver + €6,000–€7,500/yr grant + subsidized dorm/meals.',
    highlights: [
      '100% English-taught Bachelor’s degrees in Computer Science, Engineering, Business & Economics',
      'DSU Regional Scholarships target both tuition exemption and annual living stipend',
      'Top public universities: Politecnico di Torino, Sapienza Rome, University of Padua, Bologna, Pisa',
      'Complete Universitaly pre-enrollment, CIMEA/DOV, and ISEE Parificato document guidance',
      'Strict Study Visa compliance — no fake work-permit promises',
    ],
    documents: [
      'Matric & FSc / A-Level Certificates (IBCC, MOFA & Apostille / CIMEA / DOV)',
      'Valid Passport & Academic CV (Europass format)',
      'IELTS / English Proficiency Certificate (or MOI where accepted)',
      'Statement of Purpose & TOLC Score (if required by program)',
      'Family Registration Certificate (FRC) & Income Documents for DSU / ISEE Parificato',
      'Universitaly Pre-Enrollment Summary & Embassy Type-D Visa Financial Pack',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Shortlist Italian Public Universities',
        desc: 'Match your 12-year marks and English score with 2027 English-taught Bachelor’s calls.',
      },
      {
        step: '02',
        title: 'Admission Offer & Universitaly',
        desc: 'Secure university acceptance and complete mandatory Universitaly pre-enrollment.',
      },
      {
        step: '03',
        title: 'DSU Scholarship & CIMEA / DOV',
        desc: 'Prepare family income docs for DSU Regional Scholarship alongside degree verification.',
      },
      {
        step: '04',
        title: 'Italian Embassy Type-D Study Visa',
        desc: 'Complete study visa file submission, interview briefing, and departure readiness.',
      },
    ],
  },
  {
    slug: 'ms',
    country: 'italy',
    title: 'MS / Master’s in Italy — Study Visa & Scholarships (2027)',
    shortTitle: 'MS / Master’s (Study Visa)',
    tag: 'Study Visa Only • DSU + MAECI + IYT',
    badgeColor: 'amber',
    summary:
      '2-year English-taught Laurea Magistrale in Italy targeted for DSU Regional, MAECI, and Invest Your Talent in Italy (IYT) scholarships under Type-D Study Visa.',
    duration: '2 Years (120 ECTS)',
    intake: 'September 2027 (Early Calls Open Nov 2026 – Mar 2027)',
    visaType: 'Italy Type-D Study Visa Only (No Work Permit)',
    eligibility:
      '16-Year Bachelor’s Degree (CGPA 2.7+/4.0 or 65%+), IELTS 6.0+ (or MOI at select public universities), strong SOP & references.',
    fundingOrFee:
      'DSU (~€6,500–€7,500/yr + free tuition) | MAECI (€900/mo) | IYT (€1,000/mo) | University Merit Waivers.',
    highlights: [
      'Target multiple Italian scholarships simultaneously: DSU Regional, MAECI, IYT, and Padua/Bologna Merit Grants',
      'High-demand English MS tracks: AI, Data Science, Cybersecurity, Mechanical/Civil Eng, Management',
      'End-to-end CIMEA Statement of Comparability / DOV and Universitaly portal management',
      'Dedicated SOP, Europass CV, and Recommendation Letter optimization',
      'Type-D Study Visa preparation tailored specifically for Pakistani applicants',
    ],
    documents: [
      'BS / Bachelor’s Degree & Official Transcript (HEC, MOFA & Apostille / CIMEA)',
      'Europass CV, Statement of Purpose & 2 Academic Reference Letters',
      'IELTS Academic / English Medium Certificate',
      'Course Syllabus / Module Descriptions (if requested for ECTS credit evaluation)',
      'FRC & Family Income / Property Proof for DSU Scholarship ISEE',
      'Bank Statement & Accommodation Proof for Italian Embassy Study Visa',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Merit Audit & Scholarship Target Mapping',
        desc: 'Select Italian public universities matching your CGPA and target DSU / MAECI / IYT.',
      },
      {
        step: '02',
        title: 'University Applications & Pre-Enrollment',
        desc: 'Submit multiple university applications and lock your Universitaly pre-enrollment.',
      },
      {
        step: '03',
        title: 'Scholarship & CIMEA Filing',
        desc: 'File DSU regional scholarship, MAECI/IYT applications, and CIMEA verification.',
      },
      {
        step: '04',
        title: 'Type-D Study Visa & Arrival',
        desc: 'Embassy study visa filing, pre-departure briefing, and Codice Fiscale / Permesso checklist.',
      },
    ],
  },
  {
    slug: 'phd',
    country: 'italy',
    title: 'PhD in Italy — Funded Research & Study Visa (2027)',
    shortTitle: 'PhD (Funded Study Visa)',
    tag: 'Study Visa Only • €16,243+/yr Grant',
    badgeColor: 'emerald',
    summary:
      '3-year funded Doctoral positions in Italian public universities and research institutes with national PhD scholarships (€16,243+/yr gross) and Type-D Study Visa.',
    duration: '3 Years',
    intake: '2027 Doctoral Calls (Spring & Summer Cycles)',
    visaType: 'Italy Type-D Study Visa Only (No Work Permit)',
    eligibility:
      '18-Year MS / MPhil Degree, compelling research proposal, competitive academic profile, English proficiency.',
    fundingOrFee:
      'National PhD Fellowship: ~€16,243+ gross per year + full tuition exemption + research mobility allowance.',
    highlights: [
      'Fully-funded ministerial & university PhD positions across STEM, Medicine, Economics & Humanities',
      'Tuition-fee exempt with guaranteed monthly doctoral fellowship disbursements',
      'Research Proposal alignment and mock interview coaching for Italian doctoral committees',
      'Increased fellowship supplement (+50%) during approved international research stays',
      'Full Universitaly, CIMEA/DOV, and Type-D Study Visa processing support',
    ],
    documents: [
      'MS / MPhil & BS Degrees and Transcripts (HEC, MOFA & CIMEA/DOV)',
      'Detailed Doctoral Research Proposal aligned with target Italian department',
      'Academic CV, Thesis Abstract & Publications List',
      '2–3 Academic Recommendation Letters',
      'Valid Passport & English Proficiency Proof',
      'PhD Scholarship Award Letter for Type-D Study Visa',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Doctoral Call Tracking & Proposal Review',
        desc: 'Identify open 2027 Italian PhD calls and refine your research proposal.',
      },
      {
        step: '02',
        title: 'Competition Application & Interview Prep',
        desc: 'Submit doctoral competition dossier and prepare for the faculty oral interview.',
      },
      {
        step: '03',
        title: 'Scholarship Award & Universitaly',
        desc: 'Receive funded PhD ranking letter and complete Universitaly pre-enrollment.',
      },
      {
        step: '04',
        title: 'Type-D Study Visa Filing',
        desc: 'Fast-track study visa documentation supported by official PhD fellowship funding.',
      },
    ],
  },
  {
    slug: 'scholarships',
    country: 'italy',
    title: 'Italy 2027 Scholarships Target Hub (DSU, MAECI, IYT)',
    shortTitle: 'Italy Scholarships Target',
    tag: 'Study Visa Only • Full Funding Strategy',
    badgeColor: 'red',
    summary:
      'Complete 2027 scholarship blueprint for Pakistani students targeting DSU Regional Grants, MAECI Government Awards, Invest Your Talent in Italy, and University Tuition Waivers.',
    duration: 'Covers 2027 Bachelor’s, Master’s & PhD Study Visas',
    intake: '2027 Academic Cycle (Preparation Starts Now)',
    visaType: 'Italy Type-D Study Visa Only (No Work Permit)',
    eligibility:
      'Pakistani students applying for accredited Italian public university degrees (Study Visa track only).',
    fundingOrFee:
      'DSU: Tuition Waiver + €6,000–€7,500/yr | MAECI: €900/mo | IYT: €1,000/mo | Merit Grants: Up to €8,000/yr.',
    highlights: [
      'DSU Regional Scholarships (EDISU, LazioDiSCo, ER.GO, ESU, DSU Toscana): Tuition-free + living grant + hostel/meals',
      'MAECI Italian Ministry of Foreign Affairs Grant: €900/month stipend + tuition exemption',
      'Invest Your Talent in Italy (IYT): €1,000/month + tuition waiver + Italian company internship',
      'University Merit Scholarships: Padua International Excellence, Bologna Study Grants, PoliMi Merit Awards',
      'Strict policy: Humayl Consultants supports Italy Study Visa & Scholarships ONLY — no work permit services',
    ],
    documents: [
      'Educational Degrees & Transcripts (IBCC/HEC + MOFA + Apostille / CIMEA)',
      'Family Registration Certificate (FRC) & Official Income Proof for ISEE Parificato',
      'Valid Passport, Europass CV & Motivation Letters',
      'University Admission Letter & Universitaly Pre-Enrollment Confirmation',
      'IELTS / MOI Certificate & Sponsor Financial Support Documents',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Nov 2026 – Mar 2027: University Admissions',
        desc: 'Apply early to 3–5 Italian public universities to secure unconditional admission offers.',
      },
      {
        step: '02',
        title: 'Feb – May 2027: MAECI, IYT & Merit Grants',
        desc: 'Submit national scholarship applications and university excellence waiver forms.',
      },
      {
        step: '03',
        title: 'Jun – Aug 2027: DSU & Universitaly',
        desc: 'File DSU Regional Scholarship (ISEE Parificato) and complete Universitaly pre-enrollment.',
      },
      {
        step: '04',
        title: 'Jul – Sep 2027: Type-D Study Visa',
        desc: 'Submit Italian Embassy Type-D Study Visa application and prepare for September 2027 arrival.',
      },
    ],
  },
];

export function getPathwaysByCountry(country: CountryId): PathwayDetail[] {
  return PATHWAYS.filter((p) => p.country === country);
}

export function getPathway(country: string, slug: string): PathwayDetail | undefined {
  return PATHWAYS.find((p) => p.country === country && p.slug === slug);
}
