export interface University {
  id: string;
  country?: 'china' | 'italy';
  name: string;
  chineseName: string;
  category: 'MBBS' | 'BDS' | 'TECH_ENGINEERING' | 'SCHOLARSHIP_POSTGRAD' | 'ITALY_BS' | 'ITALY_MS' | 'ITALY_PHD';
  city: string;
  province: string;
  moeListed: boolean;
  pmdcApproved: boolean;
  ranking: string;
  tuitionFeeRMB: number;
  hostelFeeRMB: number;
  tuitionFeeEUR?: number;
  intakeSeason: 'March 2027' | 'September 2027' | 'Both Intakes Open';
  seatsRemaining: number;
  hospitalBeds?: number;
  language: '100% English Medium' | 'Bilingual (English + HSK)';
  scholarshipCoverage?: string;
  features: string[];
  image: string;
  badge?: string;
}

export const RMB_TO_PKR_RATE = 39.5;
export const EUR_TO_PKR_RATE = 302;

export const UNIVERSITIES: University[] = [
  {
    id: 'shihezi-university',
    name: 'Shihezi University School of Medicine',
    chineseName: '石河子大学医学院',
    category: 'MBBS',
    city: 'Shihezi',
    province: 'Xinjiang',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'Top 30 Medical in China | Double First-Class',
    tuitionFeeRMB: 30000,
    hostelFeeRMB: 4000,
    intakeSeason: 'September 2027',
    seatsRemaining: 18,
    hospitalBeds: 5200,
    language: '100% English Medium',
    scholarshipCoverage: 'Performance based up to 15,000 RMB/yr',
    features: [
      'Official MOE English Medium (Gazetted)',
      '1,800+ Pakistani Alumni Practicing in Pakistan',
      'Affiliated 4 Grade-A Tertiary Hospitals',
      'Dedicated Halal Mess on Campus',
      'PM&DC / USMLE / PLAB Eligible'
    ],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    badge: 'Most Popular for Pakistanis'
  },
  {
    id: 'ningxia-medical-university',
    name: 'Ningxia Medical University (NXMU)',
    chineseName: '宁夏医科大学',
    category: 'MBBS',
    city: 'Yinchuan',
    province: 'Ningxia',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'Top Tier Medical Academy in Northwest China',
    tuitionFeeRMB: 29800,
    hostelFeeRMB: 3600,
    intakeSeason: 'Both Intakes Open',
    seatsRemaining: 14,
    hospitalBeds: 4600,
    language: '100% English Medium',
    scholarshipCoverage: 'Ningxia Silk Road Scholarship Available',
    features: [
      'Heart of China’s Muslim Cultural Region (100% Halal City)',
      'Highest Passing Ratio in PM&DC NLE Exam',
      'State-of-the-Art Robotic Simulation Lab',
      'Direct Flights from Urumqi / Beijing',
      'Separate Girls Hostel with Biometric Security'
    ],
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=800&q=80',
    badge: '100% Halal Environment'
  },
  {
    id: 'zhengzhou-university',
    name: 'Zhengzhou University (ZZU)',
    chineseName: '郑州大学',
    category: 'MBBS',
    city: 'Zhengzhou',
    province: 'Henan',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'National "Double First-Class" | World Top 400',
    tuitionFeeRMB: 35000,
    hostelFeeRMB: 4500,
    intakeSeason: 'September 2027',
    seatsRemaining: 9,
    hospitalBeds: 10000,
    language: '100% English Medium',
    scholarshipCoverage: 'Presidential Full & Partial Scholarships',
    features: [
      'First Affiliated Hospital is World’s Largest with 10,000+ Beds',
      'Global Recognition by WHO, ECFMG (USA), PM&DC, GMC (UK)',
      'High-speed train nexus directly connected to Beijing & Shanghai',
      'Comprehensive research laboratories and clinical rotations'
    ],
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
    badge: 'Highest Global Prestige'
  },
  {
    id: 'jinzhou-medical-university',
    name: 'Jinzhou Medical University (JZMU)',
    chineseName: '锦州医科大学',
    category: 'MBBS',
    city: 'Jinzhou',
    province: 'Liaoning',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'Historic Medical Institution Est. 1946',
    tuitionFeeRMB: 32000,
    hostelFeeRMB: 3800,
    intakeSeason: 'March 2027',
    seatsRemaining: 22,
    hospitalBeds: 3800,
    language: '100% English Medium',
    scholarshipCoverage: 'Provincial Government Grant up to 10,000 RMB',
    features: [
      'March 2027 Spring Intake Open (Save 6 Months)',
      'Highly economical living costs in Liaoning province',
      'Over 25 years of teaching international medical scholars',
      'BDS & Pharmacy options also available'
    ],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    badge: 'March 2027 Intake Open'
  },
  {
    id: 'wenzhou-medical-university',
    name: 'Wenzhou Medical University (WMU)',
    chineseName: '温州医科大学',
    category: 'BDS',
    city: 'Wenzhou',
    province: 'Zhejiang',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'China Top 3 for Ophthalmology & Dentistry (BDS)',
    tuitionFeeRMB: 30000,
    hostelFeeRMB: 4000,
    intakeSeason: 'September 2027',
    seatsRemaining: 11,
    hospitalBeds: 4200,
    language: '100% English Medium',
    features: [
      'Premier hub for BDS (Dental Surgery) & Ophthalmology',
      'Located in prosperous coastal Zhejiang province',
      'International clinic rotations with foreign faculty',
      'Recognized by British General Dental Council & PM&DC'
    ],
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Choice for BDS'
  },
  {
    id: 'zhejiang-university-tech',
    name: 'Zhejiang University (ZJU) — Computer & AI',
    chineseName: '浙江大学',
    category: 'TECH_ENGINEERING',
    city: 'Hangzhou',
    province: 'Zhejiang',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #44 QS Ranking | China C9 Ivy League',
    tuitionFeeRMB: 28800,
    hostelFeeRMB: 6000,
    intakeSeason: 'September 2027',
    seatsRemaining: 7,
    language: '100% English Medium',
    scholarshipCoverage: 'CSC Type A & B Full Scholarship (Tuition + Free Hostel + 3,000 RMB/mo)',
    features: [
      'Adjacent to Alibaba Global HQ in Hangzhou (direct internships)',
      'World-leading laboratories in Generative AI, Robotics & Quantum',
      'Dual-Track placement: Silicon Valley, Shenzhen, or Europe',
      'Graduates employed at Microsoft, ByteDance, Huawei'
    ],
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    badge: 'C9 Ivy League Tech'
  },
  {
    id: 'harbin-institute-tech',
    name: 'Harbin Institute of Technology (HIT)',
    chineseName: '哈尔滨工业大学',
    category: 'TECH_ENGINEERING',
    city: 'Harbin',
    province: 'Heilongjiang',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #5 Best Engineering University (US News)',
    tuitionFeeRMB: 26000,
    hostelFeeRMB: 3500,
    intakeSeason: 'September 2027',
    seatsRemaining: 15,
    language: '100% English Medium',
    scholarshipCoverage: 'Chinese Government Scholarship (CSC) 100% Covered',
    features: [
      'Global pioneer in Aerospace, Robotics, Civil & Software Engineering',
      'Full government research funding and English mentorship',
      'Massive campus with heated modern indoor student facilities',
      'Highest international graduate employment record'
    ],
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    badge: 'World #5 Engineering'
  },
  {
    id: 'xian-jiaotong-university',
    name: 'Xi’an Jiaotong University (XJTU) — CSC Master & PhD',
    chineseName: '西安交通大学',
    category: 'SCHOLARSHIP_POSTGRAD',
    city: 'Xi’an',
    province: 'Shaanxi',
    moeListed: true,
    pmdcApproved: true,
    ranking: 'China C9 Ivy League | World Top 150',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    intakeSeason: 'September 2027',
    seatsRemaining: 25,
    language: '100% English Medium',
    scholarshipCoverage: '100% Free Tuition + Free Single Room Hostel + 3,500 RMB/month Cash Stipend',
    features: [
      'Official CSC Silk Road & University Postgrad Program',
      'Full monthly stipend paid directly into student ICBC bank account',
      'Professor acceptance letter assistance by Humayl advisory team',
      'End-to-end research proposal crafting & interview coaching'
    ],
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    badge: '100% Fully Funded + Stipend'
  }
];

export const ITALY_UNIVERSITIES: University[] = [
  {
    id: 'sapienza-university-rome',
    country: 'italy',
    name: 'Sapienza University of Rome',
    chineseName: 'Università di Roma La Sapienza',
    category: 'ITALY_BS',
    city: 'Rome',
    province: 'Lazio',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #132 QS Ranking | #1 in Italy (Classics & Eng)',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 1000,
    intakeSeason: 'September 2027',
    seatsRemaining: 20,
    language: '100% English Medium',
    scholarshipCoverage: 'LazioDiSCo DSU Scholarship: 100% Tuition Waiver + €7,000+/yr + Hostel',
    features: [
      'English-taught BS (Applied CS & AI, Bioinformatics, Global Humanities) & MS programs',
      'Eligible for LazioDiSCo DSU Regional Grant & MAECI Awards',
      'Public Italian university with low baseline ISEE fee bracket',
      'Type-D Study Visa Only — Full Universitaly & DOV/CIMEA support'
    ],
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    badge: 'DSU Lazio Target • 2027'
  },
  {
    id: 'politecnico-di-milano',
    country: 'italy',
    name: 'Politecnico di Milano (PoliMi)',
    chineseName: 'Politecnico di Milano',
    category: 'ITALY_MS',
    city: 'Milan',
    province: 'Lombardy',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #111 QS | #1 Engineering & Design in Italy',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 3898,
    intakeSeason: 'September 2027',
    seatsRemaining: 12,
    language: '100% English Medium',
    scholarshipCoverage: 'DSU Lombardia + PoliMi Gold/Platinum + Invest Your Talent (€1,000/mo)',
    features: [
      'World-ranked English MS in CS Engineering, AI, Architecture, Mechanical & Civil',
      'Participates in Invest Your Talent in Italy (IYT) & MAECI Scholarships',
      'DSU Lombardia covers tuition waiver + €7,200/yr + canteen/dorm',
      'Type-D Study Visa Only — Early 2027 call strategy'
    ],
    image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Engineering & IYT'
  },
  {
    id: 'university-of-bologna',
    country: 'italy',
    name: 'University of Bologna (UNIBO)',
    chineseName: 'Alma Mater Studiorum — Università di Bologna',
    category: 'ITALY_MS',
    city: 'Bologna',
    province: 'Emilia-Romagna',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #133 QS | Oldest University in the World (Est. 1088)',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 1500,
    intakeSeason: 'September 2027',
    seatsRemaining: 16,
    language: '100% English Medium',
    scholarshipCoverage: 'ER.GO DSU Regional Grant + Unibo Action 1&2 Merit Waivers (€11,000/yr)',
    features: [
      '20+ English-taught BS & MS tracks in AI, Finance, Economics & Engineering',
      'ER.GO Emilia-Romagna scholarship covers fees, meals & living stipend',
      'Unibo Excellence Grants for high SAT / GRE / CGPA applicants',
      'Type-D Study Visa Only — Complete ISEE Parificato filing'
    ],
    image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=800&q=80',
    badge: 'ER.GO DSU + Unibo Grant'
  },
  {
    id: 'university-of-padua',
    country: 'italy',
    name: 'University of Padua (UNIPD)',
    chineseName: 'Università degli Studi di Padova',
    category: 'ITALY_BS',
    city: 'Padua',
    province: 'Veneto',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'Top 250 QS | #1 Research Quality in Italy (ANVUR)',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 2600,
    intakeSeason: 'September 2027',
    seatsRemaining: 15,
    language: '100% English Medium',
    scholarshipCoverage: 'Padua International Excellence (€8,000/yr + Tuition Waiver) + Veneto DSU',
    features: [
      'English BS in Information Engineering, Psychological Science, Animal Care',
      'English MS in Cybersecurity, Data Science, Environmental Engineering',
      'Automatic consideration for Padua International Excellence Scholarship',
      'Type-D Study Visa Only — Affordable student city near Venice'
    ],
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    badge: '€8,000/yr Excellence Grant'
  },
  {
    id: 'politecnico-di-torino',
    country: 'italy',
    name: 'Politecnico di Torino (PoliTo)',
    chineseName: 'Politecnico di Torino',
    category: 'ITALY_BS',
    city: 'Turin',
    province: 'Piedmont',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World Top 50 Engineering | Premier Tech University',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 2600,
    intakeSeason: 'September 2027',
    seatsRemaining: 22,
    language: '100% English Medium',
    scholarshipCoverage: 'EDISU Piemonte DSU Scholarship: Tuition Waiver + €6,500+/yr',
    features: [
      'Renowned English Bachelor’s & Master’s in Computer, Automotive & Electronic Engineering',
      'High Pakistani student community & EDISU Piemonte regional scholarship',
      'TIL-I online entry test prep guidance for 2027 Bachelor’s applicants',
      'Type-D Study Visa Only — Direct Universitaly pre-enrollment'
    ],
    image: 'https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=800&q=80',
    badge: 'EDISU Piemonte Target'
  },
  {
    id: 'university-of-pisa',
    country: 'italy',
    name: 'University of Pisa — PhD & MS Research Hub',
    chineseName: 'Università di Pisa',
    category: 'ITALY_PHD',
    city: 'Pisa',
    province: 'Tuscany',
    moeListed: true,
    pmdcApproved: false,
    ranking: 'World #1 in Italy for Computer Science | Galileo Alma Mater',
    tuitionFeeRMB: 0,
    hostelFeeRMB: 0,
    tuitionFeeEUR: 2400,
    intakeSeason: 'September 2027',
    seatsRemaining: 10,
    language: '100% English Medium',
    scholarshipCoverage: 'DSU Toscana (Free Dorm + Meals + €6,500/yr) | PhD €16,243+/yr',
    features: [
      'English MS in AI & Data Engineering, Computer Science, Aerospace & Cybersecurity',
      'Funded 3-Year PhD calls with €16,243+/yr ministerial fellowship',
      'DSU Toscana offers direct accommodation + canteen + cash stipend',
      'Type-D Study Visa Only — Complete CIMEA & research proposal prep'
    ],
    image: 'https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=800&q=80',
    badge: 'DSU Toscana & Funded PhD'
  }
];

export const ALL_UNIVERSITIES: University[] = [...UNIVERSITIES, ...ITALY_UNIVERSITIES];
