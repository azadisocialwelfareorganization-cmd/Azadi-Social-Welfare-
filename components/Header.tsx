import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../AppContext';
import { translations, logoUrl } from '../constants';
import { Menu, X, Languages, Sun, Moon, Lock, Shield, ArrowRight, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: translations.navHome[lang], path: '/' },
    { name: translations.navAbout[lang], path: '/about' },
    { name: translations.navLeaders[lang], path: '/leaders' },
    { name: translations.navEvents[lang], path: '/events' },
    { name: translations.navDonation[lang], path: '/donation' },
    { name: translations.navVolunteer[lang], path: '/volunteer' },
    { name: translations.navContact[lang], path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200/80 dark:border-slate-800' 
          : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-4 border-b border-slate-100 dark:border-slate-800/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-18">
            
            {/* Brand / Logo Section */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 lg:w-13 lg:h-13 flex items-center justify-center relative transition-all duration-300 group-hover:scale-105 overflow-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700 p-1">
                {!logoError ? (
                  <img 
                    src={logoUrl} 
                    alt="Azadi Organization Logo" 
                    className="w-full h-full object-contain"
                    onError={() => {
                      console.warn("Logo failed to load, switching to placeholder.");
                      setLogoError(true);
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-sm">A</div>
                )}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-sm sm:text-base lg:text-lg text-emerald-900 dark:text-emerald-400 leading-tight truncate tracking-tight">
                  {translations.orgName[lang]}
                </span>
                <span className="text-[10px] lg:text-[11px] font-semibold text-slate-500 dark:text-slate-400 tracking-wide truncate">
                  {translations.slogan[lang]}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3.5 py-2 rounded-xl text-xs lg:text-sm font-bold transition-all duration-200 relative ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Admin, Language, Theme & Mobile Menu Trigger */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Language Switcher */}
              <button
                onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 transition-all font-bold text-xs border border-slate-200/60 dark:border-slate-700/60"
                title={lang === 'en' ? 'Switch to Bangla' : 'Switch to English'}
              >
                <Languages size={15} className="text-emerald-600 dark:text-emerald-400" />
                <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700/80 transition-all text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60"
                title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              >
                {theme === 'light' ? (
                  <Moon size={18} className="text-slate-700 transition-transform duration-300 hover:-rotate-12" />
                ) : (
                  <Sun size={18} className="text-amber-400 transition-transform duration-300 hover:rotate-45" />
                )}
              </button>

              {/* Admin Access Quick Button (Desktop) */}
              <Link
                to="/admin"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-emerald-700 dark:hover:bg-emerald-400 dark:hover:text-white transition-all font-bold text-xs shadow-sm"
              >
                <Lock size={14} />
                <span>{translations.navAdmin[lang]}</span>
              </Link>

              {/* Mobile / Tablet Drawer Toggle Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="xl:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 transition-all border border-slate-200/60 dark:border-slate-700/60"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity xl:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Side Drawer Content */}
      <div className={`fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300 ease-in-out transform xl:hidden flex flex-col justify-between border-l border-slate-200 dark:border-slate-800 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 overflow-y-auto">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-base shadow-sm">A</div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">Azadi Welfare</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Estd. 1988</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="py-6 space-y-1.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && <ArrowRight size={16} />}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <Link
              to="/admin"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs uppercase tracking-wider shadow-md"
            >
              <Lock size={16} />
              <span>{translations.navAdmin[lang]}</span>
            </Link>

            <Link
              to="/donation"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/20"
            >
              <Heart size={16} />
              <span>{translations.navDonation[lang]}</span>
            </Link>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {translations.slogan[lang]}
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;
