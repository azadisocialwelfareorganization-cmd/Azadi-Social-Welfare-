
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../AppContext';
import { translations, logoUrl } from '../constants';
import { Menu, X, Languages, Sun, Moon, Lock } from 'lucide-react';

const Header: React.FC = () => {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: translations.navHome[lang], path: '/' },
    { name: translations.navAbout[lang], path: '/about' },
    { name: translations.navLeaders[lang], path: '/leaders' },
    { name: translations.navEvents[lang], path: '/events' },
    { name: translations.navDonation[lang], path: '/donation' },
    { name: translations.navContact[lang], path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center relative transition-transform group-hover:scale-110 overflow-hidden bg-white dark:bg-slate-800 rounded-xl shadow-inner border border-slate-100 dark:border-slate-700">
              {!logoError ? (
                <img 
                  src={logoUrl} 
                  alt="Azadi Organization Logo" 
                  className="w-full h-full object-contain p-1"
                  onError={() => {
                    console.warn("Logo failed to load, switching to placeholder.");
                    setLogoError(true);
                  }}
                />
              ) : (
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg lg:text-xl shadow-lg">A</div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base lg:text-lg text-emerald-800 dark:text-emerald-400 leading-none">
                {translations.orgName[lang]}
              </span>
              <span className="text-[9px] lg:text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {translations.slogan[lang]}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
                  location.pathname === item.path
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            <div className="flex items-center space-x-3 ml-4 border-l border-slate-200 dark:border-slate-700 pl-4">
              <Link
                to="/admin"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 transition-all font-semibold text-sm shadow-sm"
              >
                <Lock size={16} />
                <span>{translations.navAdmin[lang]}</span>
              </Link>
              <button
                onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                title="Switch Language"
              >
                <Languages size={20} />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                title="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>
          </nav>

          {/* Mobile Utility Actions (Language & Theme) */}
          <div className="xl:hidden flex items-center space-x-2">
            <button
                onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
                title="Switch Language"
            >
                <Languages size={18} className="text-slate-600 dark:text-slate-300" />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} className="text-slate-600" /> : <Sun size={18} className="text-amber-400" />}
            </button>
            <Link to="/admin" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">
               <Lock size={18} className="text-slate-600 dark:text-slate-300" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
