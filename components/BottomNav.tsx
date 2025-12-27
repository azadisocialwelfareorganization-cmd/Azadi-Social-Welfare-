
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { Home, Info, Heart, Users, MessageCircle } from 'lucide-react';

const BottomNav: React.FC = () => {
  const { lang } = useApp();
  const location = useLocation();

  const navItems = [
    { name: translations.navHome[lang], path: '/', icon: Home },
    { name: translations.navAbout[lang], path: '/about', icon: Info },
    { name: translations.navDonation[lang], path: '/donation', icon: Heart, isCenter: true },
    { name: translations.navLeaders[lang], path: '/leaders', icon: Users },
    { name: translations.navContact[lang], path: '/contact', icon: MessageCircle },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[60] lg:hidden">
      {/* Background with higher fidelity blur */}
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-200/50 dark:border-slate-800/50 pb-safe-area shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center h-20 px-4 relative">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative -top-8 flex flex-col items-center group"
                >
                  <div className={`w-16 h-16 rounded-[1.75rem] flex items-center justify-center shadow-2xl transform transition-all duration-500 group-active:scale-90 group-active:rotate-3 ${
                    isActive 
                      ? 'bg-emerald-600 text-white shadow-emerald-500/40' 
                      : 'bg-emerald-500 text-white shadow-emerald-500/30'
                  }`}>
                    <Icon size={30} fill={isActive ? "currentColor" : "none"} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest mt-2 transition-colors duration-300 ${
                    isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                  }`}>
                    {item.name}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center flex-1 h-full transition-all group active:scale-95"
              >
                <div className={`p-2 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 scale-110' 
                    : 'text-slate-400 dark:text-slate-500'
                }`}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter mt-1 transition-colors duration-300 ${
                  isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                }`}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;