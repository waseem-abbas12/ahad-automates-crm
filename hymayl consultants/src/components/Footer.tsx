import React from 'react';
import { ShieldCheck, Clock, Phone, MessageSquare } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_HREF, buildWhatsAppHref } from '../config/contact';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030508] border-t border-white/[0.08] text-slate-400 text-xs pb-28 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl overflow-hidden border border-red-500/40 shadow-lg shadow-red-950/40 bg-black p-0.5">
                <div className="w-full h-full rounded-lg overflow-hidden flex items-center justify-center bg-black relative">
                  <img
                    src="/logo.png"
                    alt="Humayl Consultants Emblem"
                    className="w-[125%] h-[125%] max-w-none object-cover object-[center_28%]"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="brand-font text-xl font-black tracking-wider text-gradient-silver">HUMAYL</span>
                  <span className="text-xs font-black tracking-widest text-gradient-red uppercase">CONSULTANTS</span>
                </div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">SMC (PVT) LIMITED</div>
              </div>
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Pakistan’s premier PM&DC-recognized overseas educational consultancy for 2027 admissions. Authorized representative for China (Study & Z-Visa Work Permit Consultancy) and Italy (Study Visa & DSU/MAECI Scholarships Only).
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>SECP Corporate Registered • PM&DC & MOE Compliant</span>
            </div>
          </div>

          {/* China 2027 Tracks */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 sm:mb-4 border-b border-white/[0.08] pb-1.5">
              China 2027 Tracks
            </h4>
            <ul className="space-y-2">
              <li><Link to="/china" className="hover:text-red-400 transition-colors block py-0.5">China 2027 Overview</Link></li>
              <li><Link to="/china/language-course" className="hover:text-red-400 transition-colors block py-0.5">Language Course (After Matric)</Link></li>
              <li><Link to="/china/bs-mbbs" className="hover:text-red-400 transition-colors block py-0.5">BS & MBBS Programs</Link></li>
              <li><Link to="/china/ms" className="hover:text-red-400 transition-colors block py-0.5">MS & CSC Scholarships</Link></li>
              <li><Link to="/china/phd" className="hover:text-red-400 transition-colors block py-0.5">PhD Fellowships</Link></li>
              <li><Link to="/china/work-permit-z-visa" className="hover:text-red-400 transition-colors block py-0.5">Work Permit (Z Visa)</Link></li>
            </ul>
          </div>

          {/* Italy 2027 Tracks */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 sm:mb-4 border-b border-white/[0.08] pb-1.5">
              Italy (Study Visa Only)
            </h4>
            <ul className="space-y-2">
              <li><Link to="/italy" className="hover:text-emerald-400 transition-colors block py-0.5">Italy 2027 Overview</Link></li>
              <li><Link to="/italy/mbbs" className="hover:text-emerald-400 transition-colors block py-0.5">MBBS in Italy (IMAT 2027)</Link></li>
              <li><Link to="/italy/bs" className="hover:text-emerald-400 transition-colors block py-0.5">BS / Bachelor’s (DSU)</Link></li>
              <li><Link to="/italy/ms" className="hover:text-emerald-400 transition-colors block py-0.5">MS / Master’s (MAECI & IYT)</Link></li>
              <li><Link to="/italy/phd" className="hover:text-emerald-400 transition-colors block py-0.5">Funded PhD Fellowships</Link></li>
              <li><Link to="/italy/scholarships" className="hover:text-emerald-400 transition-colors block py-0.5">2027 Scholarships Target</Link></li>
              <li><Link to="/programs" className="hover:text-emerald-400 transition-colors block py-0.5">All China & Italy Universities</Link></li>
            </ul>
          </div>

          {/* Pakistan Offices */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 sm:mb-4 border-b border-white/[0.08] pb-1.5">
              Offices & Desks
            </h4>
            <div className="space-y-3">
              <div>
                <strong className="text-white block mb-0.5">Lahore Head Office:</strong>
                <p className="text-[11px] text-slate-400 leading-relaxed">Suite 402, Al-Hafeez Heights, Ghalib Rd, Gulberg III, Lahore.</p>
              </div>
              <div>
                <strong className="text-white block mb-0.5">Islamabad Branch:</strong>
                <p className="text-[11px] text-slate-400 leading-relaxed">Ground Floor, Beverly Centre, Blue Area, Islamabad.</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <a
                  href={CONTACT_TEL_HREF}
                  className="flex items-center gap-1.5 text-slate-200 hover:text-red-400 font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={buildWhatsAppHref('Assalam-o-Alaikum Humayl Team, I want admission details for 2027')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>WhatsApp Official Desk</span>
                </a>
              </div>
              <div className="pt-1 flex items-center gap-1.5 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                <span>Mon - Sat: 9:30 AM - 6:30 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/[0.06] bg-[#020305] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Humayl Consultants SMC (Pvt) Limited. All Rights Reserved. SECP Corporate Registration.
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/admission-process" className="hover:text-red-400">Visa Guides</Link>
            <span>•</span>
            <Link to="/about-us" className="hover:text-red-400">About Us</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-red-400">Offices & Maps</Link>
            <span>•</span>
            <Link to="/apply" className="hover:text-red-400">Apply Online 2027</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
