import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { translations, logoUrl } from '../constants';
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Heart, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const { lang } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-12 border-t border-slate-800/80 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand & Mission Statement */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-2xl p-1.5 flex items-center justify-center shadow-md border border-slate-800">
                <img src={logoUrl} alt="Azadi Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white leading-tight">{translations.orgName[lang]}</h3>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">{translations.established[lang]}</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              {translations.footerTagline[lang]} {translations.slogan[lang]}.
            </p>
            
            {/* Social Channels */}
            <div className="flex items-center gap-3 pt-1">
              <a 
                href="#" 
                className="hover:text-white hover:bg-emerald-600 transition-all p-2.5 bg-slate-900 rounded-xl text-slate-400 border border-slate-800/80 shadow-xs" 
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="#" 
                className="hover:text-white hover:bg-emerald-600 transition-all p-2.5 bg-slate-900 rounded-xl text-slate-400 border border-slate-800/80 shadow-xs" 
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                className="hover:text-white hover:bg-emerald-600 transition-all p-2.5 bg-slate-900 rounded-xl text-slate-400 border border-slate-800/80 shadow-xs" 
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-slate-800/80 pb-3">
              {translations.quickLinks[lang]}
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navHome[lang]}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navAbout[lang]}
                </Link>
              </li>
              <li>
                <Link to="/leaders" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navLeaders[lang]}
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navEvents[lang]}
                </Link>
              </li>
              <li>
                <Link to="/donation" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navDonation[lang]}
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="text-emerald-500">•</span> {translations.navVolunteer[lang]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact Info */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-slate-800/80 pb-3">
              {translations.navContact[lang]}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/80">
                <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 flex-shrink-0 mt-0.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 block">Address</span>
                  <span className="text-xs text-slate-300 font-medium leading-relaxed">{translations.address[lang]}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/80">
                <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 flex-shrink-0 mt-0.5">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 block">Phone</span>
                  <span className="text-xs text-slate-300 font-medium">{translations.phone[lang]}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/80 sm:col-span-2">
                <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 flex-shrink-0 mt-0.5">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 block">Email Inquiry</span>
                  <span className="text-xs text-slate-300 font-medium">{translations.email[lang]}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} <strong className="text-slate-300">{translations.orgName[lang]}</strong>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">
              ESTD. 1988 • SYLHET, BANGLADESH
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-emerald-600 hover:text-white rounded-xl text-slate-400 transition-all border border-slate-800"
              title="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
