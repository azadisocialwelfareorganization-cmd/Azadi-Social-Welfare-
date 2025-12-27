
import React from 'react';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { History, Target, Eye } from 'lucide-react';

const HadidCalligraphy: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative flex flex-col items-center justify-center py-12 px-4 overflow-hidden ${className}`}>
    {/* Architectural Geometric Background Elements */}
    <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] dark:opacity-[0.1] pointer-events-none">
      <svg width="800" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 200 L 800 200" stroke="currentColor" strokeWidth="1" />
        <path d="M400 0 L 400 400" stroke="currentColor" strokeWidth="1" />
        <circle cx="400" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 10" />
        <rect x="250" y="50" width="300" height="300" stroke="currentColor" strokeWidth="0.5" transform="rotate(45 400 200)" />
      </svg>
    </div>

    {/* The Verse Calligraphy */}
    <div className="relative z-10 text-center max-w-5xl mx-auto">
      <div className="mb-6">
        <span 
          dir="rtl" 
          className="block text-3xl md:text-5xl lg:text-6xl font-serif text-emerald-800 dark:text-emerald-400 leading-[1.8] md:leading-[1.6] tracking-wide animate-in fade-in slide-in-from-top-4 duration-1000"
          style={{ fontFamily: "'Traditional Arabic', 'Times New Roman', serif" }}
        >
          يُولِجُ ٱلَّيْلَ فِى ٱلنَّهَارِ وَيُولِجُ ٱلنَّهَارَ فِى ٱلَّيْلِ ۚ وَهُوَ عَلِيمٌۢ بِذَاتِ ٱلصُّدُورِ
        </span>
      </div>
      
      {/* Verse Reference Label */}
      <div className="flex items-center justify-center gap-4">
        <div className="h-[1px] w-12 bg-emerald-500/30"></div>
        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-slate-400 dark:text-slate-500">
          Surah Al-Hadid (57:6)
        </span>
        <div className="h-[1px] w-12 bg-emerald-500/30"></div>
      </div>
    </div>
  </div>
);

const About: React.FC = () => {
  const { lang } = useApp();

  return (
    <div className="bg-white dark:bg-slate-950 overflow-hidden">
      {/* Hadid Calligraphy Hero Section */}
      <div className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
        <HadidCalligraphy />
      </div>

      {/* Banner */}
      <div className="container mx-auto px-6 pt-16 pb-12 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">
            {translations.navAbout[lang]}
        </h1>
        <div className="w-32 h-2 bg-emerald-500 mx-auto rounded-full mb-8"></div>
        <p className={`text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto italic font-medium ${lang === 'bn' ? 'bn-font' : ''}`}>
          "{translations.slogan[lang]}"
        </p>
      </div>

      <div className="container mx-auto px-6 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-3xl border border-emerald-100 dark:border-emerald-800 relative overflow-hidden group">
                <div className="flex items-center space-x-4 mb-6 relative z-10">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm text-emerald-600">
                        <History size={28} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{lang === 'bn' ? 'ইতিহাস' : 'Our History'}</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg relative z-10">
                    {lang === 'bn' 
                      ? 'আজাদী সমাজ কল্যাণ সংঘ সিলেট শহরের মিরবক্সটুলায় অবস্থিত একটি ঐতিহ্যবাহী সামাজিক সংগঠন। ২৭ শে জৈষ্ঠ ১৩৯৫ বাংলা (১০ জুন ১৯৮৮) তারিখে প্রতিষ্ঠিত এই সংগঠনটি দীর্ঘ ৩৫ বছর ধরে শিক্ষা, ঐক্য, সেবা, শান্তি ও ক্রীড়ার প্রসারে কাজ করে যাচ্ছে।'
                      : 'Azadi Social Welfare Organization is a prestigious social organization located in Mirbox Tula, Sylhet. Founded on June 10, 1988 (27 Jaistha 1395 BS), this organization has been working for over 35 years to promote education, unity, service, peace, and sports.'}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
                    <Target className="text-blue-500 mb-6" size={32} />
                    <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{translations.mission[lang]}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {lang === 'bn' 
                            ? 'সমাজে শিক্ষার আলো ছড়িয়ে দেওয়া এবং অসহায় মানুষের সেবায় নিজেকে নিয়োজিত রাখা আমাদের প্রধান লক্ষ্য।' 
                            : 'Our primary goal is to spread the light of education in society and dedicate ourselves to the service of helpless people.'}
                    </p>
                </div>
                <div className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
                    <Eye className="text-purple-500 mb-6" size={32} />
                    <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{translations.vision[lang]}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {lang === 'bn' 
                            ? 'একটি সুন্দর ও সমৃদ্ধ সমাজ গঠন করা যেখানে প্রতিটি মানুষ তার প্রাপ্য অধিকার এবং সম্মান ফিরে পাবে।' 
                            : 'To build a beautiful and prosperous society where every human being will get back their due rights and respect.'}
                    </p>
                </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white dark:border-slate-900 transition-transform hover:scale-[1.02] duration-500">
                <img 
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" 
                    alt="Organization Activity" 
                    className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                   <div className="flex items-center gap-3 text-white">
                      <div className="p-2 bg-emerald-500 rounded-lg">
                        <svg className="w-8 h-4 text-white" viewBox="0 0 40 20" fill="currentColor">
                          <path d="M0 10 Q 20 0 40 10 Q 20 20 0 10" />
                        </svg>
                      </div>
                      <span className="font-bold text-sm tracking-widest uppercase">Estd. 1988</span>
                   </div>
                </div>
            </div>
            
            {/* Calligraphy inspired decorative elements */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-100 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
