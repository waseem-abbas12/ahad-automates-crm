import React, { useState } from 'react';
import { UNIVERSITIES, ITALY_UNIVERSITIES, RMB_TO_PKR_RATE, EUR_TO_PKR_RATE } from '../data/universities';
import { GLOBAL_DESTINATIONS } from '../data/destinations';
import { Calculator, ArrowRight, ShieldCheck, MessageSquare, Sparkles, Building2, MapPin, Globe2, CheckCircle2 } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { buildWhatsAppHref } from '../config/contact';
import { Reveal } from './MotionPrimitives';

type ChinaCat = 'MBBS' | 'BDS' | 'TECH_ENGINEERING' | 'SCHOLARSHIP_POSTGRAD';
type ItalyCat = 'ITALY_BS' | 'ITALY_MS' | 'ITALY_PHD';
type CalcMode = 'global' | 'china' | 'italy';

export const EligibilityCalculator: React.FC = () => {
  const [countryMode, setCountryMode] = useState<CalcMode>('global');
  const [selectedCategory, setSelectedCategory] = useState<ChinaCat | ItalyCat>('MBBS');
  const [marksPercentage, setMarksPercentage] = useState<string>('60-69');
  const [budgetTier, setBudgetTier] = useState<string>('any');
  const [mdcatStatus, setMdcatStatus] = useState<string>('passed');

  // Global 7-Country matcher fields
  const [applicantRegion, setApplicantRegion] = useState<'pakistan' | 'nigeria'>('pakistan');
  const [ageBracket, setAgeBracket] = useState<number>(22);
  const [hasIelts, setHasIelts] = useState<boolean>(false);

  const isGlobal = countryMode === 'global';
  const isItaly = countryMode === 'italy';
  const sourceList = isItaly ? ITALY_UNIVERSITIES : UNIVERSITIES;

  const numericMarks =
    marksPercentage === '80+'
      ? 85
      : marksPercentage === '70-79'
        ? 75
        : marksPercentage === '60-69'
          ? 65
          : marksPercentage === '55-59'
            ? 57
            : marksPercentage === '50-54'
              ? 52
              : 48;

  const matchingGlobalCountries = GLOBAL_DESTINATIONS.filter((dest) => {
    if (numericMarks < dest.minMarksPercent) return false;
    if (ageBracket < dest.minAge || ageBracket > dest.maxAge) return false;
    if (dest.ieltsRequired && !hasIelts) return false;
    return true;
  });

  const matchingUniversities = sourceList.filter((univ) => {
    if (univ.category !== selectedCategory) return false;
    if (!isItaly) {
      const annualPKR = univ.tuitionFeeRMB * RMB_TO_PKR_RATE;
      if (budgetTier === 'low' && annualPKR > 1200000) return false;
      if (budgetTier === 'mid' && (annualPKR < 1200000 || annualPKR > 1600000)) return false;
      if (budgetTier === 'high' && annualPKR < 1600000) return false;
    }
    return true;
  });

  const getEligibilityVerdict = () => {
    if (isGlobal) {
      if (matchingGlobalCountries.length === 0) {
        return {
          status: 'Language / Foundation Bridge Recommended',
          badge: 'Advisor Review Available',
          color: 'text-amber-400',
          bg: 'bg-amber-950/40 border-amber-500/40',
          detail: 'Share your exact result card & age with our counselor — we offer Chinese Language after Matric/50% and special foundation placements.',
        };
      }
      return {
        status: `You Qualify for ${matchingGlobalCountries.length} of 7 Countries!`,
        badge: hasIelts ? 'IELTS + No-IELTS Unlocked' : 'No-IELTS Countries Ready',
        color: 'text-emerald-400',
        bg: 'bg-emerald-950/40 border-emerald-500/40',
        detail: `${applicantRegion === 'nigeria' ? 'WAEC/NECO & BSc 2.2 eligible: ' : 'Matric/Inter/Bachelor eligible: '}You match ${matchingGlobalCountries.map((d) => d.name).join(', ')}. Send your result for FREE final verification.`,
      };
    }

    if (isItaly) {
      if (numericMarks < 60) {
        return {
          status: 'Borderline Merit — Strong SOP & Entry Test Recommended',
          badge: 'Study Visa Only • DSU Review',
          color: 'text-amber-400',
          bg: 'bg-amber-950/40 border-amber-500/40',
          detail: 'Italian public universities prioritize 60%+ marks for BS/MS admissions and DSU Regional Scholarships. We recommend targeting open-access public calls with a strong TOLC/IELTS profile.',
        };
      }
      return {
        status: 'Strong 2027 Italy Study Visa & Scholarship Candidate',
        badge: 'DSU / MAECI Eligible • Study Visa Only',
        color: 'text-emerald-400',
        bg: 'bg-emerald-950/40 border-emerald-500/40',
        detail: 'Your profile qualifies for 2027 Italian public university applications paired with DSU Regional Scholarships (tuition waiver + €7,000–€7,200/yr) and MAECI/IYT grants.',
      };
    }

    if (selectedCategory === 'MBBS') {
      if (numericMarks < 60) {
        return {
          status: 'Conditional / Language Foundation Track',
          badge: 'NOC Review Needed',
          color: 'text-amber-400',
          bg: 'bg-amber-950/40 border-amber-500/40',
          detail: 'PM&DC requires minimum 60% in FSc Pre-Medical for foreign MBBS NOC. You may explore Chinese BS (55%+) or Chinese Language Foundation tracks.',
        };
      }
      return {
        status: 'Guaranteed Direct 2027 Admission Eligible',
        badge: '100% PM&DC NOC Entitled',
        color: 'text-emerald-400',
        bg: 'bg-emerald-950/40 border-emerald-500/40',
        detail: 'Your marks fulfill the regulatory criteria for 100% English-medium MOE-approved medical universities for the 2027 intake.',
      };
    }

    return {
      status: 'High Merit / 2027 CSC Scholarship Candidate',
      badge: 'CSC & Silk Road Eligible',
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40',
      detail: 'Your academic profile qualifies for 2027 Chinese Government Scholarship (CSC: Tuition FREE + Hostel FREE + up to 3,500 RMB/mo stipend).',
    };
  };

  const verdict = getEligibilityVerdict();

  const handleCountrySwitch = (mode: CalcMode) => {
    setCountryMode(mode);
    if (mode === 'italy') setSelectedCategory('ITALY_MS');
    if (mode === 'china') setSelectedCategory('MBBS');
    setBudgetTier('any');
  };

  const handleWhatsAppExport = (targetOverride?: string) => {
    const summary = isGlobal
      ? `Assalam-o-Alaikum Humayl Consultants,\n\nI used your Free 7-Country Eligibility Checker:\n• Background: ${applicantRegion === 'nigeria' ? 'Nigerian (WAEC/NECO/BSc)' : 'Pakistani / International'}\n• Result %: ${marksPercentage}\n• Age: ${ageBracket} Years\n• IELTS 6.0+: ${hasIelts ? 'Yes' : 'No'}\n• Matched Countries: ${targetOverride || matchingGlobalCountries.map((d) => d.name).join(', ') || 'Need Guidance'}\n\nPlease check FREE which country/scholarship is best for me.`
      : `Assalam-o-Alaikum Humayl Consultants Team,\n\nI evaluated my 2027 profile on your website calculator:\n• Country: ${countryMode.toUpperCase()}\n• Program: ${selectedCategory}\n• Marks: ${marksPercentage}%\n• Preference: ${targetOverride || matchingUniversities[0]?.name || (isItaly ? 'Italian Public Universities' : 'China Universities')}\n\nPlease share official 2027 admission, scholarship, and visa requirements.`;

    window.open(buildWhatsAppHref(summary), '_blank');
  };

  return (
    <div id="calculator" className="py-14 sm:py-20 bg-[#070A10] border-y border-white/[0.08] relative">
      <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-red-600/10 blur-[130px] pointer-events-none animate-float-orb" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/30 text-red-300 text-[10px] sm:text-xs font-bold mb-3 shadow-ruby-subtle">
              <Calculator className="w-3.5 h-3.5 text-red-400" />
              <span>Interactive 2027 Eligibility &amp; Scholarship Engine</span>
            </div>
            <h2 className="brand-font text-2xl sm:text-4xl font-extrabold text-white mb-2 sm:mb-3">
              FREE RESULT + AGE ELIGIBILITY CHECKER
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Check your exact match across <strong className="text-white">All 7 Countries</strong> (Italy, China, Malaysia, Cyprus, USA, UK, New Zealand) or drill into <strong className="text-white">China &amp; Italy Universities</strong>.
            </p>
          </div>
        </Reveal>

        {/* Calculator Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Form Panel */}
          <div className="lg:col-span-5 bg-[#0B0F17] p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl space-y-5">
            {/* Mode Switch */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#111622] border border-white/10">
              <button
                type="button"
                onClick={() => handleCountrySwitch('global')}
                className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                  countryMode === 'global'
                    ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                All 7 Countries
              </button>
              <button
                type="button"
                onClick={() => handleCountrySwitch('china')}
                className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                  countryMode === 'china'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                China Univs
              </button>
              <button
                type="button"
                onClick={() => handleCountrySwitch('italy')}
                className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                  countryMode === 'italy'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Italy Univs
              </button>
            </div>

            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className={`w-4 h-4 ${isItaly ? 'text-emerald-400' : 'text-red-400'}`} />
                <span>Your Academic Profile</span>
              </h3>
              <span className="text-[10px] sm:text-xs font-bold text-slate-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                Free Check
              </span>
            </div>

            {isGlobal ? (
              <>
                {/* Background Region */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    1. Curriculum / Applicant Desk
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setApplicantRegion('pakistan')}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        applicantRegion === 'pakistan'
                          ? 'border-red-500 bg-red-950/70 text-white'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      Pakistan / Intl (Matric / Inter / BS)
                    </button>
                    <button
                      type="button"
                      onClick={() => setApplicantRegion('nigeria')}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        applicantRegion === 'nigeria'
                          ? 'border-emerald-500 bg-emerald-950/70 text-white'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      Nigeria (WAEC / NECO / BSc 2.2)
                    </button>
                  </div>
                </div>

                {/* Age Bracket */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    2. Applicant Age
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { val: 20, label: '17–25' },
                      { val: 28, label: '26–30' },
                      { val: 33, label: '31–35' },
                      { val: 37, label: '36–38' },
                    ].map((a) => (
                      <button
                        key={a.label}
                        type="button"
                        onClick={() => setAgeBracket(a.val)}
                        className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                          ageBracket === a.val
                            ? 'border-red-500 bg-red-600 text-white'
                            : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* IELTS Toggle */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    3. IELTS 6.0+ Score
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setHasIelts(false)}
                      className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        !hasIelts
                          ? 'border-emerald-500 bg-emerald-950/70 text-emerald-200'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      No IELTS (Show No-IELTS Options)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasIelts(true)}
                      className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        hasIelts
                          ? 'border-amber-500 bg-amber-950/70 text-amber-200'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      Yes, IELTS 6.0+ (Unlock USA/UK/NZ)
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  1. Desired Study Program
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(isItaly
                    ? [
                        { id: 'ITALY_BS', label: 'Italy BS (DSU)' },
                        { id: 'ITALY_MS', label: 'Italy MS (MAECI/IYT)' },
                        { id: 'ITALY_PHD', label: 'Italy PhD (€16k+)' },
                      ]
                    : [
                        { id: 'MBBS', label: 'MBBS (Medicine)' },
                        { id: 'BDS', label: 'BDS (Dentistry)' },
                        { id: 'TECH_ENGINEERING', label: 'BS AI, CS & Eng' },
                        { id: 'SCHOLARSHIP_POSTGRAD', label: 'CSC MS / PhD' },
                      ]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCategory(item.id as ChinaCat | ItalyCat)}
                      className={`p-2.5 sm:p-3 rounded-xl border text-left text-xs font-semibold transition-all truncate ${
                        selectedCategory === item.id
                          ? isItaly
                            ? 'border-emerald-500 bg-emerald-950/70 text-white ring-1 ring-emerald-500/40'
                            : 'border-red-500 bg-gradient-to-r from-red-950/80 to-rose-950/60 text-white ring-1 ring-red-500/50'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Marks Selection */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                {isGlobal ? '4. Academic Marks / WAEC Equivalent' : '2. Academic Marks / Equivalent %'}
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {[
                  { id: '80+', label: '80%+' },
                  { id: '70-79', label: '70–79%' },
                  { id: '60-69', label: '60–69%' },
                  { id: '55-59', label: '55–59%' },
                  { id: '50-54', label: '50–54%' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMarksPercentage(item.id)}
                    className={`py-2 rounded-xl border text-center text-xs font-bold transition-all ${
                      marksPercentage === item.id
                        ? isItaly
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : 'border-red-500 bg-red-600 text-white'
                        : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {!isGlobal && !isItaly && selectedCategory === 'MBBS' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  3. MDCAT Examination Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'passed', label: 'Passed 55%+' },
                    { id: 'appearing', label: 'Awaiting 2027' },
                    { id: 'exempt', label: 'Overseas Student' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMdcatStatus(item.id)}
                      className={`p-2 rounded-xl border text-center text-[11px] font-semibold transition-all ${
                        mdcatStatus === item.id
                          ? 'border-red-500 bg-red-950/70 text-red-200'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!isGlobal && !isItaly && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  4. Annual Tuition Budget (PKR)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'any', label: 'All Budgets' },
                    { id: 'low', label: 'Under ₨ 12 Lakhs/yr' },
                    { id: 'mid', label: '₨ 12 - 16 Lakhs/yr' },
                    { id: 'high', label: '₨ 16 Lakhs+/yr' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBudgetTier(item.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                        budgetTier === item.id
                          ? 'border-red-500 bg-red-950/60 text-white'
                          : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => handleWhatsAppExport()}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all btn-shimmer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Result + Age for FREE Check</span>
            </button>
          </div>

          {/* Right Verdict & Matching Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className={`p-5 sm:p-6 rounded-2xl sm:rounded-3xl border ${verdict.bg} backdrop-blur-xl transition-all shadow-xl`}>
              <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <ShieldCheck className={`w-5 h-5 ${verdict.color} flex-shrink-0`} />
                  <span className={`text-sm sm:text-base font-extrabold ${verdict.color}`}>
                    {verdict.status}
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20">
                  {verdict.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{verdict.detail}</p>
            </div>

            {isGlobal ? (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Eligible Study Countries ({matchingGlobalCountries.length} of 7)
                    </h4>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">Consultancy from $1,000</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {matchingGlobalCountries.map((dest) => (
                    <div
                      key={dest.id}
                      className="p-4 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-3 glass-panel-hover"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-black text-white flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">{dest.code}</span>
                            {dest.name}
                          </span>
                          <span className="text-xs font-black text-emerald-400">{dest.consultancyFee.split(' ')[0]}</span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{dest.tagline}</p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-2">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>{dest.processingTime} • Min {dest.minMarksPercent}%</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleWhatsAppExport(dest.name)}
                        className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                      >
                        <span>Send &quot;{dest.whatsappKeyword}&quot;</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className={`w-4 h-4 ${isItaly ? 'text-emerald-400' : 'text-red-400'}`} />
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Universities Matching Your Profile ({matchingUniversities.length})
                    </h4>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {isItaly ? `1 EUR ≈ ₨ ${EUR_TO_PKR_RATE}` : `1 RMB ≈ ₨ ${RMB_TO_PKR_RATE}`}
                  </span>
                </div>

                <div className="space-y-3.5 max-h-[600px] overflow-y-auto pr-1">
                  {matchingUniversities.length > 0 ? (
                    matchingUniversities.map((univ) => {
                      const tuitionPKR = isItaly
                        ? Math.round((univ.tuitionFeeEUR || 0) * EUR_TO_PKR_RATE)
                        : Math.round(univ.tuitionFeeRMB * RMB_TO_PKR_RATE);

                      return (
                        <div
                          key={univ.id}
                          className="p-4 sm:p-5 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-red-500/40 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:shadow-xl"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <img
                              src={univ.image}
                              alt={univ.name}
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-white/10 flex-shrink-0 group-hover:scale-105 transition-transform"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                    isItaly
                                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
                                      : 'bg-red-950/80 text-red-300 border-red-500/30'
                                  }`}
                                >
                                  {univ.badge || '2027 Open'}
                                </span>
                                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-red-400" /> {univ.city}, {univ.province}
                                </span>
                              </div>
                              <Link
                                to={`/university/${univ.id}`}
                                className="text-sm font-bold text-white hover:text-red-400 transition-colors line-clamp-1 block"
                              >
                                {univ.name}
                              </Link>
                              <div className="text-[11px] text-slate-400 truncate mt-0.5">{univ.ranking}</div>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0 gap-2 flex-shrink-0">
                            <div className="text-left sm:text-right">
                              <div className="text-xs sm:text-sm font-black text-white">
                                {univ.tuitionFeeRMB === 0 && !isItaly
                                  ? '100% CSC Funded'
                                  : `₨ ${(tuitionPKR / 100000).toFixed(2)} Lakhs`}
                                <span className="text-[10px] font-normal text-slate-400">/yr</span>
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {isItaly
                                  ? `€${(univ.tuitionFeeEUR || 0).toLocaleString()} (DSU Waivable)`
                                  : `¥${univ.tuitionFeeRMB.toLocaleString()} RMB`}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Link
                                to={`/university/${univ.id}`}
                                className="px-3 py-1.5 rounded-lg bg-[#111622] hover:bg-[#161D2C] text-[11px] font-bold text-slate-200 border border-white/10 transition-colors"
                              >
                                Profile
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleWhatsAppExport(univ.name)}
                                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold text-white shadow-md flex items-center gap-1 transition-all ${
                                  isItaly ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-red-600 hover:bg-red-700'
                                }`}
                              >
                                <span>Apply</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-8 text-center bg-[#0B0F17] rounded-2xl border border-white/10 text-slate-400 text-xs">
                      No universities found matching your exact filter criteria. Try choosing &quot;All Budgets&quot;.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
