import React, { useMemo } from 'react';
import { MapPin, Phone, Mail, Globe, Printer, X, Shield, CheckCircle2, Award } from 'lucide-react';
import DigitalSeal from './DigitalSeal';
import { Leader } from '../types';

export interface BrandSettings {
  logo: string;
  flag: string;
  name: { en: string; bn: string };
  slogan: { en: string; bn: string };
  address: { en: string; bn: string };
  phone: string;
  email: string;
  website: string;
  signatoryId: string;
  sealVisible: boolean;
  sealLang: 'en' | 'bn';
  watermarkOpacity: number;
}

interface LetterheadLayoutProps {
  brand: BrandSettings;
  lang?: 'en' | 'bn';
  signatory?: Leader;
  refNo?: string;
  date?: string;
  children?: React.ReactNode;
  showControlButtons?: boolean;
  onBack?: () => void;
  className?: string;
}

export const LetterheadLayout: React.FC<LetterheadLayoutProps> = ({
  brand,
  lang = 'bn',
  signatory,
  refNo,
  date,
  children,
  showControlButtons = false,
  onBack,
  className = '',
}) => {
  const isBn = lang === 'bn';

  const formattedDate = useMemo(() => {
    if (date) return date;
    return new Date().toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [date, isBn]);

  const defaultRefNo = refNo || (isBn ? 'স্মারক নং: আসকস/২০২৬/' : 'Ref No: ASWO/2026/');

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      {/* Stationery Frame: Standard A4 Ratio (1 : 1.414) */}
      <div 
        id="official-letterhead-document"
        className="bg-white text-slate-800 w-full max-w-[850px] aspect-[1/1.414] shadow-2xl relative overflow-hidden flex flex-col print:shadow-none border border-slate-200/80 print:border-none rounded-2xl print:rounded-none transition-all duration-300 font-sans"
        style={{ color: '#0f172a' }}
      >
        {/* Top Aesthetic Geometric Security Bar */}
        <div className="h-2.5 w-full bg-gradient-to-r from-[#004d33] via-emerald-600 to-[#d97706] relative">
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px] opacity-30"></div>
        </div>

        {/* Outer Fine Border Line for Authentic Stationery Look */}
        <div className="absolute inset-3 border border-[#004d33]/10 pointer-events-none rounded-xl print:rounded-none"></div>

        {/* Letterhead Header Section */}
        <div className="p-8 sm:p-12 md:p-14 pb-0 relative z-10">
          
          {/* Top Slogan Banner */}
          <div className="text-center mb-6">
            <span className="inline-block px-4 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 text-[#004d33] font-black text-[11px] md:text-xs tracking-[0.3em] uppercase bn-font">
              {isBn ? brand.slogan.bn : (brand.slogan.en || brand.slogan.bn)}
            </span>
          </div>

          {/* Main Organization Identity Row */}
          <div className="flex items-center justify-between gap-6 pb-6 border-b-2 border-[#004d33]/20 relative">
            
            {/* Left Logo Container */}
            <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 flex items-center justify-center p-2.5 bg-white rounded-2xl border-2 border-emerald-100 shadow-md relative group overflow-hidden">
              <img 
                src={brand.logo} 
                alt="Azadi Organization Logo" 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-bl-lg"></div>
            </div>

            {/* Center Organization Title & Slogan */}
            <div className="flex-1 text-center px-2">
              <h1 className={`text-2xl sm:text-3xl md:text-4xl font-black text-[#004d33] leading-none tracking-tight uppercase mb-2 ${isBn ? 'bn-font' : ''}`}>
                {isBn ? brand.name.bn : brand.name.en}
              </h1>

              {/* Dual Language Sub-title */}
              <p className="text-xs md:text-sm font-extrabold text-slate-600 tracking-wider uppercase mb-3">
                {isBn ? brand.name.en : brand.name.bn}
              </p>

              {/* Registration & Establishment Badge */}
              <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-black text-[#d97706] bg-amber-50/80 px-3 py-1 rounded-md border border-amber-200/60 uppercase tracking-widest">
                <Award size={13} className="text-[#d97706]" />
                <span>{isBn ? 'রেজি নং: এস-১৯৮৮ • স্থাপিত: ১৯৮৮ ইং' : 'Reg No: S-1988 • Estd: 1988'}</span>
              </div>
            </div>

            {/* Right Emblem / Flag Display */}
            <div className="w-24 h-20 md:w-36 md:h-24 flex-shrink-0 bg-[#004d33] p-1.5 rounded-xl border-2 border-[#004d33] shadow-md relative overflow-hidden flex items-center justify-center">
              {brand.flag ? (
                <img src={brand.flag} alt="Organization Flag" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <div className="flex flex-col items-center justify-center text-white/80 p-1 text-center">
                  <Shield size={28} className="text-amber-400 mb-1" />
                  <span className="text-[8px] font-black tracking-widest uppercase">SYLHET BD</span>
                </div>
              )}
            </div>

          </div>

          {/* Contact Details Bar */}
          <div className="py-3 px-4 bg-slate-50/80 rounded-xl border border-slate-200/60 mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[10px] md:text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5 bn-font">
              <MapPin size={13} className="text-[#004d33] flex-shrink-0" />
              {isBn ? brand.address.bn : brand.address.en}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={13} className="text-[#004d33] flex-shrink-0" />
              {brand.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} className="text-[#004d33] flex-shrink-0" />
              {brand.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Globe size={13} className="text-[#004d33] flex-shrink-0" />
              {brand.website}
            </span>
          </div>

          {/* Reference No & Date Bar */}
          <div className="flex justify-between items-center mt-8 text-xs md:text-sm font-extrabold text-[#004d33] border-b border-slate-200/80 pb-3">
            <div className="flex items-center gap-2 bn-font">
              <span className="text-slate-500">{isBn ? 'স্মারক নং:' : 'Ref. No:'}</span>
              <span className="font-black border-b border-dotted border-slate-400 px-2 py-0.5 min-w-[180px]">
                {defaultRefNo}
              </span>
            </div>

            <div className="flex items-center gap-2 bn-font">
              <span className="text-slate-500">{isBn ? 'তারিখ:' : 'Date:'}</span>
              <span className="font-black border-b border-dotted border-slate-400 px-2 py-0.5 min-w-[140px] text-center">
                {formattedDate}
              </span>
            </div>
          </div>

        </div>

        {/* Watermark Logo (Centered Background) */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 aspect-square flex items-center justify-center pointer-events-none transition-opacity duration-1000 z-0"
          style={{ opacity: brand.watermarkOpacity || 0.05 }}
        >
          <img src={brand.logo} className="w-full h-full object-contain grayscale" alt="Watermark" />
        </div>

        {/* Document Body Content Area */}
        <div className="flex-grow p-8 sm:p-12 md:p-14 py-6 relative z-10 flex flex-col justify-between min-h-[300px]">
          {children ? (
            <div className="text-slate-800 leading-relaxed text-xs sm:text-sm md:text-base font-medium space-y-4">
              {children}
            </div>
          ) : (
            /* Default Sample Body Placeholder */
            <div className="space-y-6 pt-4 text-slate-300 italic">
              <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
              <div className="h-4 bg-slate-100 rounded-full w-full"></div>
              <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
              <div className="h-4 bg-slate-100 rounded-full w-full"></div>
              <div className="h-4 bg-slate-100 rounded-full w-2/3"></div>
            </div>
          )}
        </div>

        {/* Footer Area: Approval Signatory & Official Digital Seal */}
        <div className="p-8 sm:p-12 md:p-14 pt-0 mt-auto relative z-10">
          <div className="flex justify-between items-end gap-6 pt-6 border-t border-slate-200/80">
            
            {/* Digital Seal Section */}
            <div className="relative">
              {brand.sealVisible && (
                <div className="transform -rotate-3 hover:rotate-0 transition-transform origin-bottom-left">
                  <DigitalSeal 
                    brand={brand} 
                    lang={brand.sealLang || lang} 
                    date={formattedDate} 
                    size={130} 
                  />
                </div>
              )}
            </div>

            {/* Official Signatory Box */}
            <div className="text-center min-w-[220px] sm:min-w-[260px]">
              {/* Signature Line */}
              <div className="w-full border-t-2 border-[#004d33] pt-2 mb-1">
                <p className={`text-sm sm:text-base font-black text-[#004d33] leading-tight ${isBn ? 'bn-font' : ''}`}>
                  {signatory ? (isBn ? signatory.name.bn : signatory.name.en) : (isBn ? 'মোহাম্মদ আব্দুস সবুর (টুটুল)' : 'Md. Abdus Sabir (Tutul)')}
                </p>
                <p className={`text-xs font-bold text-slate-600 leading-tight ${isBn ? 'bn-font' : ''}`}>
                  {signatory ? (isBn ? signatory.position.bn : signatory.position.en) : (isBn ? 'সভাপতি, কার্যনির্বাহী পরিষদ' : 'President, Executive Committee')}
                </p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  {brand.name.en}
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Security Footer */}
          <div className="mt-8 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 size={12} className="text-emerald-600" />
              <span>AUTHENTICATED OFFICIAL STATIONERY</span>
            </div>
            <div>
              <span>SYLHET • BANGLADESH</span>
            </div>
          </div>

        </div>

        {/* Bottom Aesthetic Accent Bar */}
        <div className="h-1.5 w-full bg-[#004d33]"></div>
      </div>

      {/* Floating Control Buttons for Print/Export */}
      {showControlButtons && (
        <div className="fixed bottom-8 right-8 flex items-center gap-3 print:hidden z-50">
          {onBack && (
            <button
              onClick={onBack}
              className="p-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-full shadow-2xl hover:scale-105 transition-all border border-slate-200 dark:border-slate-700"
              title="Close"
            >
              <X size={24} />
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-full shadow-2xl shadow-emerald-600/30 hover:scale-105 transition-all text-sm uppercase tracking-wider"
            title="Print Official Document"
          >
            <Printer size={20} />
            <span>Print Document</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default LetterheadLayout;
