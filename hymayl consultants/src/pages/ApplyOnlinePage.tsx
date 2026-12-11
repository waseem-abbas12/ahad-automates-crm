import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, ArrowRight, UploadCloud, FileText, Check, Printer, RefreshCw, MessageSquare, Sparkles, Building2 } from 'lucide-react';
import { type CountryId, Link, useRouter } from '../context/RouterContext';
import { UNIVERSITIES } from '../data/universities';
import { getPathwaysByCountry } from '../data/pathways';
import { GLOBAL_DESTINATIONS } from '../data/destinations';
import { buildWhatsAppHref } from '../config/contact';

export const ApplyOnlinePage: React.FC = () => {
  const { applyPrefill } = useRouter();
  const initialCountry: CountryId = applyPrefill?.country || 'china';
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [country, setCountry] = useState<CountryId>(initialCountry);
  const [selectedDestination, setSelectedDestination] = useState<string>(
    applyPrefill?.programTitle?.includes('Italy') || initialCountry === 'italy'
      ? 'Italy ($1,000 Study / $2,500 MBBS)'
      : 'China ($1,500 Fully Funded / Study)'
  );
  const [applicantDesk, setApplicantDesk] = useState<'Pakistan / Intl (Matric & Inter)' | 'Nigeria (WAEC / NECO / BSc 2.2)'>('Pakistan / Intl (Matric & Inter)');
  const [paymentPlanChoice, setPaymentPlanChoice] = useState<'3-Part Safe Plan ($500 Start -> $1,000 Admission -> $1,000 Visa)' | 'Standard Country Package ($1,000 - $1,500)'>('3-Part Safe Plan ($500 Start -> $1,000 Admission -> $1,000 Visa)');
  const [formData, setFormData] = useState({
    name: '',
    guardian: '',
    whatsapp: '',
    email: '',
    city: '',
    program: applyPrefill?.programTitle || 'BS & MBBS Programs in China (2027)',
    fscMarks: '820 / 1100 (74.5%)',
    matricMarks: '950 / 1100 (86%)',
    mdcat: 'Passed 55%+',
    preferredUniv: 'Shihezi University School of Medicine',
    intake:
      initialCountry === 'italy'
        ? 'September 2027 (Italy Study Visa & Scholarships)'
        : 'March 2027 (Spring Accelerated)',
    notes: ''
  });

  const countryPrograms = getPathwaysByCountry(country);

  const handleCountryChange = (nextCountry: CountryId) => {
    setCountry(nextCountry);
    const list = getPathwaysByCountry(nextCountry);
    setFormData(prev => ({
      ...prev,
      program: list[0]?.title || prev.program,
      intake:
        nextCountry === 'italy'
          ? 'September 2027 (Italy Study Visa & Scholarships)'
          : 'March 2027 (Spring Accelerated)',
    }));
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.whatsapp || !formData.city) {
        alert('Please fill out student name, WhatsApp number, and city.');
        return;
      }
    }
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedRef = 'HC-' + Math.floor(100000 + Math.random() * 900000);
    setRefId(generatedRef);
    setSubmitted(true);

    const url = buildWhatsAppHref(
      `Assalam-o-Alaikum Humayl Admissions Committee,\n\nI submitted an Official Online Application on your website (2027):\n• Application Ref: ${generatedRef}\n• Applicant Desk: ${applicantDesk}\n• Destination Package: ${selectedDestination}\n• Payment Plan: ${paymentPlanChoice}\n• Applicant: ${formData.name}\n• Guardian: ${formData.guardian}\n• WhatsApp: ${formData.whatsapp}\n• City: ${formData.city}\n• Program: ${formData.program}\n• Target University / Track: ${country === 'china' ? formData.preferredUniv : selectedDestination}\n• Intake: ${formData.intake}\n• FSc / WAEC Marks: ${formData.fscMarks}\n• Test / IELTS Status: ${formData.mdcat}\n\nPlease issue my Provisional 2027 Assessment & Part 1 Start Details.`
    );
    window.open(url, '_blank');
  };

  return (
    <div className="py-12 bg-[#05070B] min-h-screen text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link to="/" className="hover:text-red-400">Home</Link>
          <span>/</span>
          <span className="text-white font-semibold">Online Application Portal 2027</span>
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/50 border border-red-500/30 text-red-300 text-xs font-bold mb-3 shadow-ruby-subtle">
            <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
            <span>Official University Direct Application Desk</span>
          </div>
          <h1 className="brand-font text-3xl sm:text-4xl font-extrabold text-white mb-2">
            OFFICIAL ADMISSION APPLICATION
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Submit your details for free document verification and direct seat reservation in accredited Chinese national universities. Zero broker fees.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 max-w-xl mx-auto px-4">
          {[
            { num: 1, label: 'Personal Data' },
            { num: 2, label: 'Academic Scores' },
            { num: 3, label: 'University & Intake' }
          ].map(s => (
            <div key={s.num} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                currentStep >= s.num
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-900/40 ring-2 ring-red-500/30'
                  : 'bg-[#111622] text-slate-400 border border-white/10'
              }`}>
                {currentStep > s.num ? <Check className="w-4 h-4" /> : s.num}
              </div>
              <span className={`text-xs font-bold hidden sm:inline ${currentStep >= s.num ? 'text-white' : 'text-slate-500'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Application Card */}
        <div className="bg-[#0B0F17] p-5 sm:p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          
          {!submitted ? (
            <form onSubmit={handleApply} className="space-y-6">
              
              {/* Step 1: Personal Info */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                    <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider">
                      1. Student & Guardian Information
                    </h3>
                    <span className="text-[11px] text-slate-400 font-medium">Step 1 of 3</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Student Full Name (as on Passport/CNIC) *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Fatima Zahra"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Father / Guardian Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Muhammad Zahid"
                        value={formData.guardian}
                        onChange={e => setFormData({ ...formData, guardian: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp Mobile Number (Active) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="0300-1234567"
                        value={formData.whatsapp}
                        onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="student@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">City in Pakistan *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lahore, Faisalabad, Islamabad, Multan, Peshawar"
                        value={formData.city}
                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-red-900/40"
                    >
                      <span>Continue to Academic Scores</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Academic Info */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                    <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider">
                      2. Academic Qualifications & PM&DC Eligibility
                    </h3>
                    <span className="text-[11px] text-slate-400 font-medium">Step 2 of 3</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">FSc Pre-Medical / Pre-Engineering Marks</label>
                      <input
                        type="text"
                        placeholder="e.g. 780 / 1100 (71%)"
                        value={formData.fscMarks}
                        onChange={e => setFormData({ ...formData, fscMarks: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Matric / O-Level Marks</label>
                      <input
                        type="text"
                        placeholder="e.g. 950 / 1100 (86%)"
                        value={formData.matricMarks}
                        onChange={e => setFormData({ ...formData, matricMarks: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">MDCAT Status</label>
                      <select
                        value={formData.mdcat}
                        onChange={e => setFormData({ ...formData, mdcat: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                      >
                        <option value="Passed 55%+">Passed 55%+ (Eligible for Direct PM&DC NOC)</option>
                        <option value="Awaiting MDCAT 2027">Awaiting MDCAT 2027 / Result Pending</option>
                        <option value="Overseas Student">Overseas Pakistani (Exempt)</option>
                        <option value="Non-Medical / Postgraduate / Visa">Non-Medical (BS / MS / PhD / Z-Visa / Italy Study)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-5 py-2.5 bg-[#111622] text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-white/10"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-red-900/40"
                    >
                      <span>Continue to Program Choice</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: University Choice */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                    <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider">
                      3. University & Intake Selection
                    </h3>
                    <span className="text-[11px] text-slate-400 font-medium">Step 3 of 3</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Applicant Education System</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(['Pakistan / Intl (Matric & Inter)', 'Nigeria (WAEC / NECO / BSc 2.2)'] as const).map((desk) => (
                            <button
                              key={desk}
                              type="button"
                              onClick={() => setApplicantDesk(desk)}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-left ${
                                applicantDesk === desk
                                  ? 'border-red-500 bg-red-950/60 text-white'
                                  : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                              }`}
                            >
                              {desk}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:col-span-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">Global Destination (7 Countries)</label>
                          <select
                            value={selectedDestination}
                            onChange={e => {
                              const val = e.target.value;
                              setSelectedDestination(val);
                              if (val.startsWith('China')) handleCountryChange('china');
                              else handleCountryChange('italy');
                            }}
                            className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                          >
                            {GLOBAL_DESTINATIONS.map(d => (
                              <option key={d.id} value={`${d.name} (${d.consultancyFee})`}>
                                {d.name} — {d.consultancyFee}
                              </option>
                            ))}
                            <option value="MBBS in Italy (IMAT 2027 — $2,500 3-Part Plan)">
                              MBBS in Italy (IMAT 2027 — $2,500 3-Part Plan)
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Payment Plan</label>
                          <select
                            value={paymentPlanChoice}
                            onChange={e => setPaymentPlanChoice(e.target.value as typeof paymentPlanChoice)}
                            className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                          >
                            <option value="3-Part Safe Plan ($500 Start -> $1,000 Admission -> $1,000 Visa)">
                              3-Part Safe Plan ($500 Start → $1k Admission → $1k Visa)
                            </option>
                            <option value="Standard Country Package ($1,000 - $1,500)">
                              Standard Country Package ($1,000 – $1,500)
                            </option>
                          </select>
                        </div>
                      </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Destination Country</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleCountryChange('china')}
                          className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                            country === 'china'
                              ? 'border-red-500 bg-red-600 text-white shadow-md shadow-red-900/40'
                              : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                          }`}
                        >
                          China (Study & Z-Visa)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCountryChange('italy')}
                          className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                            country === 'italy'
                              ? 'border-emerald-500 bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                              : 'border-white/10 bg-[#111622] text-slate-300 hover:text-white'
                          }`}
                        >
                          Italy (Study Visa Only)
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Program / Visa Track</label>
                      <select
                        value={formData.program}
                        onChange={e => setFormData({ ...formData, program: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                      >
                        {countryPrograms.map(p => (
                          <option key={p.slug} value={p.title}>
                            {p.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>

                    {country === 'china' && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Target University</label>
                        <select
                          value={formData.preferredUniv}
                          onChange={e => setFormData({ ...formData, preferredUniv: e.target.value })}
                          className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                        >
                          {UNIVERSITIES.map(u => (
                            <option key={u.id} value={u.name}>
                              {u.name} ({u.city})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className={country === 'italy' ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred 2027 Intake Session</label>
                      <select
                        value={formData.intake}
                        onChange={e => setFormData({ ...formData, intake: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 sm:py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                      >
                        {country === 'china' ? (
                          <>
                            <option value="March 2027 (Spring Accelerated)">March 2027 (Spring Accelerated Intake)</option>
                            <option value="September 2027 (Primary National Intake)">September 2027 (Primary National Intake)</option>
                            <option value="2027 Rolling (Z-Visa Work Permit Consultancy)">2027 Rolling (Z-Visa Work Permit Consultancy)</option>
                          </>
                        ) : (
                          <>
                            <option value="September 2027 (Italy Study Visa & Scholarships)">September 2027 (Italy Study Visa & DSU / MAECI Scholarships)</option>
                            <option value="2027 PhD Doctoral Calls (Study Visa Only)">2027 PhD Doctoral Calls (Study Visa Only)</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Additional Inquiries / Preferences</label>
                      <textarea
                        rows={3}
                        placeholder="Mention any specific scholarship requirements, hostel preferences, or visa questions..."
                        value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-[#111622] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                    <span>Free Document Verification Guarantee. No initial processing fee required.</span>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-5 py-2.5 bg-[#111622] text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-white/10"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-red-900/40 hover:shadow-ruby-glow transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Application & Open WhatsApp Slip</span>
                    </button>
                  </div>
                </div>
              )}

            </form>
          ) : (
            /* Official Generated Application Voucher */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto shadow-lg shadow-emerald-900/30 animate-bounce">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-red-950 text-red-300 border border-red-500/30 uppercase tracking-wider">
                  Application Logged Successfully
                </span>
                <h3 className="brand-font text-2xl sm:text-3xl font-extrabold text-white mt-3 mb-1">
                  OFFICIAL ADMISSION DOCKET GENERATED
                </h3>
                <div className="text-xs text-slate-400">
                  Application Tracking Reference: <strong className="text-red-400 font-mono text-sm">{refId}</strong>
                </div>
              </div>

              {/* Summary Docket Slip */}
              <div className="p-6 rounded-2xl bg-[#111622] border border-white/10 max-w-lg mx-auto text-left text-xs space-y-2.5">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Student Name:</span>
                  <span className="font-bold text-white">{formData.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Guardian Name:</span>
                  <span className="font-bold text-white">{formData.guardian}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Destination & Program:</span>
                  <span className="font-bold text-white">{country.toUpperCase()} — {formData.program}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Target University:</span>
                  <span className="font-bold text-red-400">
                    {country === 'china' ? formData.preferredUniv : 'Italian Public University (Study Visa Only)'}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Academic Intake:</span>
                  <span className="font-bold text-white">{formData.intake}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">PM&DC Verification Status:</span>
                  <span className="font-bold text-emerald-400">Under Fast-Track Review</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppHref(`Assalam-o-Alaikum Humayl Admissions, my application reference is ${refId}. Please verify my documents.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect with Lahore Admissions Officer</span>
                </a>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCurrentStep(1);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#111622] hover:bg-[#161D2C] text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-white/10"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
