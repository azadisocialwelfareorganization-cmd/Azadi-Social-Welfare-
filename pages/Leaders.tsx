
import React, { useMemo, useEffect, useState } from 'react';
import { useApp } from '../AppContext';
import { translations, committee as initialCommittee } from '../constants';
import { UserCircle2, UserMinus } from 'lucide-react';
import { Leader } from '../types';

const Leaders: React.FC = () => {
  const { lang } = useApp();
  const [committeeList, setCommitteeList] = useState<Leader[]>([]);

  useEffect(() => {
    const storedCommittee = localStorage.getItem('azadi_committee');
    if (storedCommittee) {
      setCommitteeList(JSON.parse(storedCommittee));
    } else {
      setCommitteeList(initialCommittee);
    }
  }, []);

  // Sort committee by rank
  const sortedCommittee = useMemo(() => {
    return [...committeeList].sort((a, b) => a.rank - b.rank);
  }, [committeeList]);

  return (
    <div className="py-20 min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
            {translations.committeeTitle[lang]}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            {lang === 'bn' 
              ? 'আমাদের নিবেদিতপ্রাণ কার্যকরী পরিষদ যারা সংগঠনের লক্ষ্য পূরণে নিরলসভাবে কাজ করে যাচ্ছেন।'
              : 'Our dedicated executive council members working tirelessly to achieve the organization\'s goals.'}
          </p>
          <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {sortedCommittee.map((member) => {
            const isVacant = member.name.en === '-' || member.name.bn === '-';
            
            return (
              <div 
                key={member.id}
                className={`group relative p-6 rounded-[2.5rem] transition-all duration-500 border ${
                  isVacant 
                    ? 'bg-slate-50/50 dark:bg-slate-900/30 border-dashed border-slate-200 dark:border-slate-800 opacity-80' 
                    : 'bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl border-slate-100 dark:border-slate-800 hover:-translate-y-2'
                }`}
              >
                {/* Image Display */}
                <div className={`aspect-square mb-6 rounded-3xl overflow-hidden relative transition-all ${
                  isVacant 
                    ? 'bg-slate-100/50 dark:bg-slate-800/30 border-2 border-dashed border-slate-200 dark:border-slate-700' 
                    : 'bg-slate-100 dark:bg-slate-800 group-hover:ring-4 ring-emerald-500/20 shadow-inner'
                }`}>
                  <div className={`absolute inset-0 flex flex-col items-center justify-center ${
                    isVacant ? 'text-slate-300 dark:text-slate-600' : 'text-slate-300 dark:text-slate-700'
                  }`}>
                    {member.image ? (
                      <img src={member.image} alt={member.name[lang]} className="w-full h-full object-cover" />
                    ) : isVacant ? (
                      <>
                        <UserMinus size={80} strokeWidth={1} className="mb-2" />
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Position Vacant</span>
                      </>
                    ) : (
                      <UserCircle2 size={120} strokeWidth={0.5} />
                    )}
                  </div>
                  
                  {!isVacant && (
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  )}
                </div>

                <div className="text-center space-y-2">
                  <div className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-1 ${
                    isVacant 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' 
                      : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                  }`}>
                    {member.position[lang]}
                  </div>
                  <h3 className={`text-xl font-bold transition-colors ${
                    isVacant 
                      ? 'text-slate-400 dark:text-slate-600 italic' 
                      : 'text-slate-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                    } ${lang === 'bn' ? 'bn-font' : ''}`}>
                    {isVacant ? (lang === 'bn' ? 'পদ খালি' : 'Vacant') : member.name[lang]}
                  </h3>
                </div>

                {/* Status indicator for active members */}
                {!isVacant && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Leaders;
