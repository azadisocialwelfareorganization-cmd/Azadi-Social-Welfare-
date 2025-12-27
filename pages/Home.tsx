
import React from 'react';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { ArrowRight, BookOpen, Heart, Users, Shield, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { lang } = useApp();

  const features = [
    { icon: <BookOpen className="text-blue-500" />, title: lang === 'bn' ? 'শিক্ষা' : 'Education', color: 'bg-blue-50 dark:bg-blue-900/20' },
    { icon: <Users className="text-emerald-500" />, title: lang === 'bn' ? 'ঐক্য' : 'Unity', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { icon: <Heart className="text-rose-500" />, title: lang === 'bn' ? 'সেবা' : 'Service', color: 'bg-rose-50 dark:bg-rose-900/20' },
    { icon: <Shield className="text-amber-500" />, title: lang === 'bn' ? 'শান্তি' : 'Peace', color: 'bg-amber-50 dark:bg-amber-900/20' },
    { icon: <Trophy className="text-purple-500" />, title: lang === 'bn' ? 'ক্রীড়া' : 'Sports', color: 'bg-purple-50 dark:bg-purple-900/20' },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-emerald-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-300 uppercase bg-emerald-800/50 rounded-full border border-emerald-700">
              {translations.established[lang]}
            </span>
            <h1 className={`text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight ${lang === 'bn' ? 'bn-font' : ''}`}>
              {translations.orgName[lang]}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed font-light">
              {translations.slogan[lang]}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/donation" 
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-all shadow-xl shadow-emerald-900/50 group"
              >
                {translations.navDonation[lang]}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/about" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 backdrop-blur-sm transition-all"
              >
                {translations.navAbout[lang]}
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                <div className="w-1 h-2 bg-white/50 rounded-full"></div>
            </div>
        </div>
      </section>

      {/* Slogan Features */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{translations.footerTagline[lang]}</h2>
            <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((f, i) => (
              <div 
                key={i} 
                className={`p-8 rounded-3xl ${f.color} flex flex-col items-center text-center group hover:scale-105 transition-all duration-300 cursor-default border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm hover:shadow-xl`}
              >
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-md mb-6 group-hover:rotate-12 transition-transform">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold">{f.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Placeholder */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
                <div className="text-5xl font-black text-emerald-600 mb-2">35+</div>
                <div className="text-slate-500 font-medium">{lang === 'bn' ? 'বছরের অভিজ্ঞতা' : 'Years of Experience'}</div>
            </div>
            <div>
                <div className="text-5xl font-black text-emerald-600 mb-2">500+</div>
                <div className="text-slate-500 font-medium">{lang === 'bn' ? 'সফল কার্যক্রম' : 'Successful Events'}</div>
            </div>
            <div>
                <div className="text-5xl font-black text-emerald-600 mb-2">10k+</div>
                <div className="text-slate-500 font-medium">{lang === 'bn' ? 'উপকৃত মানুষ' : 'People Helped'}</div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
