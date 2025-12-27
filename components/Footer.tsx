
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { translations, logoUrl } from '../constants';
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const { lang } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center">
                <img src={logoUrl} alt="Azadi Logo" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold text-white leading-tight">{translations.orgName[lang]}</h3>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              {translations.footerTagline[lang]} {translations.slogan[lang]}.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-emerald-400 transition-colors p-2 bg-slate-800 rounded-lg"><Facebook size={20} /></a>
              <a href="#" className="hover:text-emerald-400 transition-colors p-2 bg-slate-800 rounded-lg"><Twitter size={20} /></a>
              <a href="#" className="hover:text-emerald-400 transition-colors p-2 bg-slate-800 rounded-lg"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">{translations.quickLinks[lang]}</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">{translations.navAbout[lang]}</Link></li>
              <li><Link to="/leaders" className="hover:text-emerald-400 transition-colors">{translations.navLeaders[lang]}</Link></li>
              <li><Link to="/events" className="hover:text-emerald-400 transition-colors">{translations.navEvents[lang]}</Link></li>
              <li><Link to="/donation" className="hover:text-emerald-400 transition-colors">{translations.navDonation[lang]}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">{translations.navContact[lang]}</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                   <MapPin size={20} />
                </div>
                <span className="text-sm leading-relaxed">{translations.address[lang]}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                  <Phone size={20} />
                </div>
                <span className="text-sm">{translations.phone[lang]}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                  <Mail size={20} />
                </div>
                <span className="text-sm">{translations.email[lang]}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-60">
            &copy; {new Date().getFullYear()} {translations.orgName[lang]}. All rights reserved.
          </p>
          <div className="text-[10px] font-black tracking-[0.2em] text-slate-600">
             ESTD. 1988 • SYLHET, BANGLADESH
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
