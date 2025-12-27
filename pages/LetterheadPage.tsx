
import React, { useEffect, useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { translations, logoUrl as defaultLogo, committee as initialCommittee } from '../constants';
import { MapPin, Phone, Mail, Globe, Printer, X, Flag } from 'lucide-react';
import { Leader } from '../types';

interface BrandSettings {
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

const DigitalSeal: React.FC<{ brand: BrandSettings; lang: 'en' | 'bn'; date: string }> = ({ brand, lang, date }) => {
  const orgName = lang === 'bn' ? brand.name.bn : "Azadi Social Welfare Organization";
  const footer = lang === 'bn' ? 'অফিসিয়াল সিল' : 'OFFICIAL SEAL';
  const estd = lang === 'bn' ? 'স্থাপিত: ১৯৮৮' : 'Established: 1988';
  
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64 pointer-events-none select-none drop-shadow-md">
      <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-800/60 fill-current overflow-visible">
        <defs>
          <path id="topCirclePath" d="M 30, 100 a 70,70 0 1,1 140,0" />
          <path id="bottomCirclePath" d="M 30, 100 a 70,70 0 1,0 140,0" />
        </defs>
        
        <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="1" />
        
        <text className={`${lang === 'bn' ? 'bn-font' : ''} font-black uppercase`} style={{ fontSize: lang === 'bn' ? '15px' : '9px' }}>
          <textPath xlinkHref="#topCirclePath" startOffset="50%" textAnchor="middle">
            {orgName}
          </textPath>
        </text>

        <text className={`${lang === 'bn' ? 'bn-font' : ''} font-bold opacity-70`} style={{ fontSize: lang === 'bn' ? '12px' : '8px' }}>
          <textPath xlinkHref="#bottomCirclePath" startOffset="50%" textAnchor="middle" side="right">
            {footer}
          </textPath>
        </text>
        
        <g transform="translate(100, 100)" className="text-center">
          <text y="-18" textAnchor="middle" className={`${lang === 'bn' ? 'bn-font' : ''} font-black`} style={{ fontSize: '10px' }}>{estd}</text>
          <line x1="-35" y1="-8" x2="35" y2="-8" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
          <text y="10" textAnchor="middle" className={`${lang === 'bn' ? 'bn-font' : ''} font-black tracking-tight`} style={{ fontSize: '15px' }}>{date}</text>
          <line x1="-25" y1="18" x2="25" y2="18" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
        </g>

        <circle cx="28" cy="100" r="3" />
        <circle cx="172" cy="100" r="3" />
      </svg>
    </div>
  );
};

const LetterheadPage: React.FC = () => {
  const [committeeList, setCommitteeList] = useState<Leader[]>([]);
  const [brand, setBrand] = useState<BrandSettings>({
    logo: defaultLogo,
    flag: '',
    name: { en: translations.orgName.en, bn: translations.orgName.bn },
    slogan: { en: translations.slogan.en, bn: translations.slogan.bn },
    address: { en: translations.address.en, bn: translations.address.bn },
    phone: translations.phone.en,
    email: translations.email.en,
    website: translations.website.en,
    signatoryId: '1',
    sealVisible: true,
    sealLang: 'bn',
    watermarkOpacity: 0.05
  });

  useEffect(() => {
    const storedCommittee = localStorage.getItem('azadi_committee');
    if (storedCommittee) setCommitteeList(JSON.parse(storedCommittee));
    else setCommitteeList(initialCommittee);

    const storedBrand = localStorage.getItem('azadi_brand_settings');
    if (storedBrand) setBrand(JSON.parse(storedBrand));
  }, []);

  const currentSignatory = useMemo(() => 
    committeeList.find(c => c.id === brand.signatoryId) || committeeList[0]
  , [committeeList, brand.signatoryId]);

  const getDynamicDate = (sealLang: 'en' | 'bn') => {
    return new Date().toLocaleDateString(sealLang === 'bn' ? 'bn-BD' : 'en-GB', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-12 px-4 print:bg-white print:p-0">
      {/* Stationery Layout: Professional A4 Print Frame */}
      <div className="bg-white w-full max-w-[850px] aspect-[1/1.414] shadow-2xl relative overflow-hidden flex flex-col print:shadow-none border border-slate-200 print:border-none animate-in fade-in duration-1000">
        
        {/* Header Block */}
        <div className="p-12 md:p-16 pb-0">
           {/* 1. Slogan Centered at the Very Top */}
           <div className="text-center mb-10">
              <p className="bn-font text-base md:text-2xl font-black tracking-[0.4em] text-[#004d33] opacity-70 uppercase mb-4">
                  {brand.slogan.bn}
              </p>
              
              {/* Logo (Left) and Flag (Right) Row with Centered Identity */}
              <div className="flex items-start justify-between gap-8 mb-6 relative">
                  {/* Left Side: Organization Logo */}
                  <div className="w-28 h-28 md:w-36 md:h-36 flex items-center justify-center p-3 bg-white rounded-full border-4 border-emerald-50 shadow-inner overflow-hidden flex-shrink-0">
                      <img src={brand.logo} alt="Org Logo" className="w-full h-full object-contain" />
                  </div>
                  
                  {/* Center Identity Block (Name & Address) */}
                  <div className="flex-1 text-center pt-4">
                      <h1 className="bn-font text-4xl md:text-6xl font-black text-[#004d33] leading-none tracking-tight uppercase mb-4">
                          {brand.name.bn}
                      </h1>
                      <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#004d33]/20 to-transparent mb-6"></div>
                      
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center gap-3 text-sm md:text-lg font-bold text-[#004d33]/80 bn-font max-w-xl mx-auto leading-relaxed">
                          <MapPin size={20} className="text-[#004d33] flex-shrink-0" />
                          {brand.address.bn}
                        </div>
                        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs md:text-sm font-black text-[#004d33]/60 uppercase tracking-widest">
                          <span className="flex items-center gap-2"><Phone size={16} /> {brand.phone}</span>
                          <span className="flex items-center gap-2"><Mail size={16} /> {brand.email}</span>
                          <span className="flex items-center gap-2"><Globe size={16} /> {brand.website}</span>
                        </div>
                      </div>
                  </div>

                  {/* Right Side: Organization Flag */}
                  <div className="w-28 h-16 md:w-44 md:h-28 bg-[#004d33] p-2 flex items-center justify-center border-4 border-[#004d33] shadow-lg relative overflow-hidden flex-shrink-0">
                      {brand.flag ? (
                        <img src={brand.flag} alt="Org Flag" className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-white/20"><Flag size={48} /></div>
                      )}
                      <div className="absolute inset-x-0 top-1/3 h-[2px] bg-white/10"></div>
                  </div>
              </div>
           </div>

           {/* Reference & Date Strip */}
           <div className="flex justify-between items-center mt-16 mb-24 text-base md:text-2xl font-bold">
               <div className="bn-font flex items-end gap-3 text-[#004d33]">
                   স্মারক নং: <span className="min-w-[320px] border-b-2 border-dotted border-slate-300 pb-1"></span>
               </div>
               <div className="bn-font flex items-end gap-3 text-[#004d33]">
                   তারিখ: <span className="min-w-[180px] border-b-2 border-dotted border-slate-300 pb-1 text-center">
                      {getDynamicDate('bn')}
                   </span>
               </div>
           </div>
        </div>

        {/* 6. Body Watermark Logo (Centered) */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/5 aspect-square flex items-center justify-center pointer-events-none transition-opacity duration-1000"
          style={{ opacity: brand.watermarkOpacity }}
        >
           <img src={brand.logo} className="w-full h-full object-contain grayscale" alt="Watermark" />
        </div>

        {/* Content Body Placeholder Area */}
        <div className="flex-grow px-20 md:px-32 text-slate-100 text-2xl italic select-none">
           <div className="space-y-12 pt-16">
              <div className="h-6 bg-slate-50 rounded-full w-3/4"></div>
              <div className="h-6 bg-slate-50 rounded-full w-full"></div>
              <div className="h-6 bg-slate-50 rounded-full w-5/6"></div>
              <div className="h-6 bg-slate-50 rounded-full w-full"></div>
              <div className="h-6 bg-slate-50 rounded-full w-2/3"></div>
           </div>
        </div>

        {/* Footer Area: Signatory & Official Seal */}
        <div className="p-20 md:p-32 pt-0 mt-auto relative">
           <div className="flex justify-between items-end relative z-10">
              {/* Official Auto-Generated Rubber Stamp */}
              {brand.sealVisible && (
                <div className="animate-in zoom-in-50 duration-700 origin-bottom-left scale-150 md:scale-[2]">
                   <DigitalSeal brand={brand} lang={brand.sealLang} date={getDynamicDate(brand.sealLang)} />
                </div>
              )}

              {/* Dynamic Signatory Signature Field */}
              <div className="text-center min-w-[280px] border-t-4 border-[#004d33] pt-6">
                  <p className="bn-font text-2xl md:text-4xl font-black text-[#004d33] leading-none mb-2">
                    {currentSignatory?.name.bn}
                  </p>
                  <p className="bn-font text-lg md:text-2xl font-bold text-[#004d33]/80 leading-none">
                    {currentSignatory?.position.bn}
                  </p>
                  <p className="text-[12px] md:text-sm font-black text-slate-400 uppercase tracking-[0.3em] mt-4">
                    {brand.name.en}
                  </p>
              </div>
           </div>
           
           {/* Professional Metadata Footer */}
           <div className="mt-20 flex justify-between items-center text-[11px] md:text-xs font-black text-slate-300 uppercase tracking-[0.4em] border-t border-slate-100 pt-8">
              <div className="flex items-center gap-3">
                 <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                 AUTHENTICATED OFFICIAL STATIONERY
              </div>
              <div className="flex items-center gap-8">
                 <span>{translations.website.en}</span>
                 <span>SYLHET • BANGLADESH</span>
              </div>
           </div>
        </div>
      </div>

      {/* Floating Control Buttons */}
      <div className="fixed bottom-12 right-12 flex flex-col gap-6 print:hidden">
        <button 
          onClick={() => window.history.back()}
          className="p-6 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full shadow-2xl hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
          title="Go Back"
        >
          <X size={32} />
        </button>
        <button 
          onClick={() => window.print()}
          className="p-6 bg-emerald-600 text-white rounded-full shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-all"
          title="Print Document"
        >
          <Printer size={32} />
        </button>
      </div>

      <style>{`
        @media print {
          body { background: white !important; margin: 0 !important; }
          .print\\:hidden { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:border-none { border: none !important; }
          @page {
            margin: 0;
            size: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default LetterheadPage;
