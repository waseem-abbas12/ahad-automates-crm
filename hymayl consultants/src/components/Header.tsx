import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  MapPin,
  Menu,
  X,
  ArrowRight,
  MessageSquare,
  Phone,
  GraduationCap,
  ChevronDown,
} from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';

const CHINA_MENU = [
  { label: 'China 2027 Overview', path: '/china' },
  { label: 'Language Course (After Matric)', path: '/china/language-course' },
  { label: 'BS or MBBS Programs', path: '/china/bs-mbbs' },
  { label: 'MS (Master’s & CSC)', path: '/china/ms' },
  { label: 'PhD (Doctoral Fellowships)', path: '/china/phd' },
  { label: 'Work Permit Consultancy (Z Visa)', path: '/china/work-permit-z-visa' },
];

const ITALY_MENU = [
  { label: 'Italy 2027 Overview', path: '/italy' },
  { label: 'BS / Bachelor’s (Study Visa)', path: '/italy/bs' },
  { label: 'MS / Master’s (DSU & MAECI)', path: '/italy/ms' },
  { label: 'PhD (Funded Study Visa)', path: '/italy/phd' },
  { label: '2027 Scholarships Target Hub', path: '/italy/scholarships' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'china' | 'italy' | null>(null);
  const { currentPath } = useRouter();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const flatLinks = [
    { label: 'Universities', path: '/programs' },
    { label: 'Scholarships', path: '/scholarships' },
    { label: 'Visa Guide', path: '/admission-process' },
    { label: 'MBBS China', path: '/mbbs-in-china' },
    { label: 'About', path: '/about-us' },
    { label: 'Contact', path: '/contact' },
  ];

  const isChinaActive = currentPath.startsWith('/china') || currentPath.startsWith('/pathway/china');
  const isItalyActive = currentPath.startsWith('/italy') || currentPath.startsWith('/pathway/italy');

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#05070B]/95 backdrop-blur-2xl border-b border-white/[0.08] transition-all">
        {/* Top Advisory Ticker */}
        <div className="bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#991B1B] text-white text-[11px] sm:text-xs font-medium py-1.5 px-3 sm:px-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 truncate">
              <span className="inline-block w-2 h-2 rounded-full bg-white shadow-sm shadow-white animate-pulse flex-shrink-0" />
              <span className="font-extrabold tracking-wider uppercase text-[10px] sm:text-xs flex-shrink-0">
                2027 Admissions:
              </span>
              <span className="truncate text-red-100 font-medium">
                China (Study & Z-Visa) & Italy (Study Visa & Scholarships Only) Now Open
              </span>
            </div>
            <div className="flex items-center gap-3 text-[10px] sm:text-xs flex-shrink-0">
              <span className="flex items-center gap-1 text-white font-bold bg-black/20 px-2 py-0.5 rounded-full border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5 text-red-200" /> PM&DC / MOE Gazetted
              </span>
              <span className="hidden md:flex items-center gap-1 text-red-100 font-medium">
                <MapPin className="w-3.5 h-3.5 text-white" /> Lahore • Islamabad • China Ground Desk
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo & Corporate Identity */}
            <Link
              to="/"
              onClick={() => {
                setMobileMenuOpen(false);
                setOpenDropdown(null);
              }}
              className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0"
            >
              <div className="relative w-11 h-11 sm:w-13 sm:h-13 flex-shrink-0 rounded-xl overflow-hidden border border-red-500/40 group-hover:border-red-500 transition-all duration-300 shadow-lg shadow-red-950/40 bg-[#05070B] p-0.5">
                <div className="w-full h-full rounded-lg overflow-hidden flex items-center justify-center bg-black relative">
                  <div className="absolute inset-0 bg-red-600/10 blur-[6px] pointer-events-none" />
                  <img
                    src="/logo.png"
                    alt="Humayl Consultants Emblem"
                    className="w-[125%] h-[125%] max-w-none object-cover object-[center_28%] transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 sm:gap-2">
                  <span className="brand-font text-lg sm:text-2xl font-black tracking-wider text-gradient-silver">
                    HUMAYL
                  </span>
                  <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] text-gradient-red uppercase">
                    CONSULTANTS
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">
                  <span className="uppercase text-slate-300 font-semibold tracking-wider">SMC (PVT) LIMITED</span>
                  <span className="text-slate-600 hidden xs:inline">•</span>
                  <span className="text-red-400/90 hidden sm:inline font-medium">
                    China & Italy 2027 Overseas Educational Advisory
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav Items with China & Italy Dropdowns */}
            <nav className="hidden xl:flex items-center gap-1 text-xs font-semibold text-slate-300">
              <Link
                to="/"
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currentPath === '/'
                    ? 'text-white font-bold bg-white/[0.06] border border-red-500/30'
                    : 'hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                Home
              </Link>

              {/* China Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('china')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'china' ? null : 'china')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                    isChinaActive
                      ? 'text-white font-bold bg-red-950/60 border border-red-500/40'
                      : 'hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <span>China 2027</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {openDropdown === 'china' && (
                  <div className="absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="rounded-2xl bg-[#0B0F17] border border-white/15 p-2 shadow-2xl space-y-1">
                      {CHINA_MENU.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setOpenDropdown(null)}
                          className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                            currentPath === item.path
                              ? 'bg-red-600 text-white'
                              : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Italy Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('italy')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'italy' ? null : 'italy')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                    isItalyActive
                      ? 'text-white font-bold bg-emerald-950/60 border border-emerald-500/40'
                      : 'hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <span>Italy 2027</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {openDropdown === 'italy' && (
                  <div className="absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="rounded-2xl bg-[#0B0F17] border border-white/15 p-2 shadow-2xl space-y-1">
                      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-950/40 rounded-lg border border-amber-500/30 mb-1">
                        Study Visa Only • No Work Permit
                      </div>
                      {ITALY_MENU.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setOpenDropdown(null)}
                          className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                            currentPath === item.path
                              ? 'bg-emerald-600 text-white'
                              : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {flatLinks.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-2.5 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'text-white font-bold bg-white/[0.06] border border-red-500/30 shadow-sm'
                        : 'hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action Hub */}
            <div className="hidden sm:flex items-center gap-2.5">
              <a
                href="https://wa.me/923000000000?text=Assalam-o-Alaikum%20Humayl%20Team%2C%20I%20want%20to%20apply%20for%202027%20Admissions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-300 text-xs font-bold transition-all shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Desk</span>
              </a>

              <Link
                to="/apply"
                className="px-4 py-2 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-red-900/40 transition-all hover:shadow-ruby-glow"
              >
                <span>Apply Online</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Action + Hamburger */}
            <div className="flex xl:hidden items-center gap-2">
              <a
                href="https://wa.me/923000000000?text=Assalam-o-Alaikum%20Humayl%20Team%2C%20I%20want%20to%20inquire%20about%202027%20Admissions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 sm:hidden"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                className="p-2.5 rounded-xl bg-[#111622] border border-white/10 text-slate-200 hover:text-white focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-red-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Fullscreen Overlay Drawer */}
          {mobileMenuOpen && (
            <div className="xl:hidden fixed inset-x-0 top-[calc(4rem+1px)] sm:top-[calc(5rem+1px)] bottom-0 bg-[#05070B]/98 backdrop-blur-2xl border-t border-white/10 z-50 overflow-y-auto p-4 flex flex-col justify-between">
              <div className="space-y-4">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold ${
                    currentPath === '/' ? 'bg-red-950/60 text-red-300 border border-red-500/40' : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <span>Home</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>

                {/* China Mobile Section */}
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-wider text-red-400 font-bold px-3 py-1">
                    China 2027 Pathways
                  </div>
                  {CHINA_MENU.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                        currentPath === item.path ? 'bg-red-600 text-white' : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>

                {/* Italy Mobile Section */}
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold px-3 py-1">
                    Italy 2027 (Study Visa Only)
                  </div>
                  {ITALY_MENU.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                        currentPath === item.path ? 'bg-emerald-600 text-white' : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>

                {/* Other Platform Pages */}
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1">
                    Platform Resources
                  </div>
                  {flatLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                        currentPath === item.path ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 pb-28 border-t border-white/10 mt-6 flex flex-col gap-3">
                <Link
                  to="/apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 text-white font-bold rounded-xl text-xs text-center shadow-lg shadow-red-900/40 block"
                >
                  Apply Online for 2027 Admissions
                </Link>
                <a
                  href="https://wa.me/923000000000?text=Assalam-o-Alaikum%20Humayl%20Team%2C%20I%20want%20to%20apply%20for%202027%20Admissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 font-bold rounded-xl text-xs text-center flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Chat on WhatsApp (+92 300 0000000)</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Floating Bottom Action Bar for Mobile Users */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#070A10]/95 backdrop-blur-2xl border-t border-white/10 p-2 sm:hidden flex items-center justify-around gap-2 shadow-2xl">
        <a
          href="tel:+923000000000"
          className="flex-1 py-2.5 px-2 bg-[#111622] border border-white/10 rounded-xl text-center text-[11px] font-bold text-slate-200 flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-red-400" />
          <span>Call Desk</span>
        </a>
        <a
          href="https://wa.me/923000000000?text=Assalam-o-Alaikum%20Humayl%20Team%2C%20I%20want%20admission%20details%20for%202027"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-center text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/40"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/apply"
          className="flex-1 py-2.5 px-2 bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-xl text-center text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-md shadow-red-950/40"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Apply Now</span>
        </Link>
      </div>
    </>
  );
};
