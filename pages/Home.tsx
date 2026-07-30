import React from 'react';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { ArrowRight, BookOpen, Heart, Users, Shield, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { lang } = useApp();

  const features = [
    { icon: <BookOpen className="text-blue-500" />, title: lang === 'bn' ? 'শিক্ষা' : 'Education', subtitle: lang === 'bn' ? 'বৃত্তি ও সহায়তা' : 'Scholarships & Literacy', color: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/50' },
    { icon: <Users className="text-emerald-500" />, title: lang === 'bn' ? 'ঐক্য' : 'Unity', subtitle: lang === 'bn' ? 'সামাজিক মেলবন্ধন' : 'Community Bonding', color: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50' },
    { icon: <Heart className="text-rose-500" />, title: lang === 'bn' ? 'সেবা' : 'Service', subtitle: lang === 'bn' ? 'ত্রাণ ও চিকিৎসা' : 'Relief & Healthcare', color: 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50' },
    { icon: <Shield className="text-amber-500" />, title: lang === 'bn' ? 'শান্তি' : 'Peace', subtitle: lang === 'bn' ? 'ভ্রাতৃত্ব ও সম্প্রীতি' : 'Harmony & Security', color: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50' },
    { icon: <Trophy className="text-purple-500" />, title: lang === 'bn' ? 'ক্রীড়া' : 'Sports', subtitle: lang === 'bn' ? 'যুব উন্নয়ন' : 'Youth Development', color: 'bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/50' },
  ];

  return (
    <div className="animate-fade-in space-y-0">
      
      {/* Hero Section */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white pt-20 pb-16">
        
        {/* Decorative Radial Lighting */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
          <div className="max-w-3xl space-y-8">
            
            {/* Established Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 text-xs font-black tracking-widest text-emerald-300 uppercase bg-emerald-950/80 rounded-full border border-emerald-500/30 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>{translations.established[lang]}</span>
            </div>

            {/* Title & Slogan */}
            <div className="space-y-4">
              <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white ${lang === 'bn' ? 'bn-font' : ''}`}>
                {translations.orgName[lang]}
              </h1>
              <p className="text-lg sm:text-2xl text-emerald-100/90 leading-relaxed font-semibold max-w-2xl">
                {translations.slogan[lang]}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link 
                to="/donation" 
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl transition-all shadow-xl shadow-emerald-900/40 hover:scale-[1.02] active:scale-95 group"
              >
                <span>{translations.navDonation[lang]}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link 
                to="/about" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-sm uppercase tracking-wider rounded-2xl border border-slate-700/80 backdrop-blur-md transition-all hover:scale-[1.02] active:scale-95"
              >
                <span>{translations.navAbout[lang]}</span>
              </Link>
            </div>

            {/* Quick Key Metrics */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">35+</div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'বছরের সেবা' : 'Years Active'}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">500+</div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'কার্যক্রম' : 'Projects Done'}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">10k+</div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'উপকৃত' : 'Lives Impacted'}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Slogan Core Pillars Section */}
      <section className="py-24 bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {translations.footerTagline[lang]}
            </h2>
            <div className="w-16 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((f, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-3xl ${f.color} border flex flex-col items-center text-center card-hover transition-all duration-300`}
              >
                <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm mb-4 border border-slate-100 dark:border-slate-800">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{f.title}</h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{f.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent AI Hub Banner */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="max-w-2xl space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-wider bg-emerald-500/10 uppercase text-emerald-300 border border-emerald-500/30">
              <Sparkles size={14} className="text-emerald-400" />
              <span>Azadi AI Innovation Hub</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {lang === 'bn' ? 'স্মার্ট প্রযুক্তিতে সমাজসেবা' : 'Welfare Empowered by AI'}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
              {lang === 'bn' 
                ? 'আমাদের নতুন এআই হাবের মাধ্যমে আপনার দানের রিয়েল-টাইম প্রভাব হিসাব করুন, প্রস্তাবনা তৈরি করুন এবং অফিসিয়াল লেটারহেড জেনারেট করুন অতি দ্রুত।' 
                : 'Calculate your donation impact in real-time, generate professional grant proposals, and polish draft letters ready to be printed on our official letterhead using Gemini AI.'}
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link 
              to="/ai-hub" 
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 group"
            >
              <span>{lang === 'bn' ? 'এআই হাব ব্যবহার করুন' : 'Launch Azadi AI Hub'}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Transparency & Governance Banner */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white dark:bg-slate-950 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <CheckCircle2 className="text-emerald-600" size={28} />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? '১০০% স্বচ্ছতা' : '100% Financial Transparency'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {lang === 'bn' ? 'প্রত্যেকটি অনুদানের মানি রসিদ ও অডিট রিপোর্ট সর্বসাধারণের জন্য উন্মুক্ত।' : 'Every single transaction and donation receipt is audited and transparently logged.'}
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-slate-950 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <CheckCircle2 className="text-emerald-600" size={28} />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'কার্যনির্বাহী পরিষদ' : 'Dedicated Executive Board'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {lang === 'bn' ? 'অভিজ্ঞ ও নিবেদিতপ্রাণ নেতৃত্ব দ্বারা আমাদের সকল কার্যক্রম পরিচালিত হয়।' : 'Guided by experienced community leaders committed to non-profit excellence.'}
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-slate-950 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <CheckCircle2 className="text-emerald-600" size={28} />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'সরাসরি উপকারভোগী' : 'Direct Field Impact'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {lang === 'bn' ? 'বিনা খরচে দরিদ্র ও সুবিধাবঞ্চিত মানুষদের কাছে সকল সহায়তা পৌঁছে দেওয়া হয়।' : '100% of public relief donations directly reach needy families without overheads.'}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
