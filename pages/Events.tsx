
import React from 'react';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Events: React.FC = () => {
  const { lang } = useApp();

  const mockEvents = [
    { title: { en: "Annual Sports Competition", bn: "বার্ষিক ক্রীড়া প্রতিযোগিতা" }, date: "20 Mar 2024", location: "Sylhet Govt. College Ground" },
    { title: { en: "Free Medical Camp", bn: "ফ্রি মেডিকেল ক্যাম্প" }, date: "05 Apr 2024", location: "Mirbox Tula Ward Office" },
    { title: { en: "Ramadan Food Distribution", bn: "রমজান ইফতার সামগ্রী বিতরণ" }, date: "12 Apr 2024", location: "Org Headquarters" }
  ];

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">{translations.navEvents[lang]}</h1>
        <p className="text-slate-500">{lang === 'bn' ? 'আসন্ন এবং অতীতের ঘটনাসমূহ' : 'Upcoming and past events'}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockEvents.map((event, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800">
            <div className="h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
              <img src={`https://picsum.photos/seed/${i+10}/400/250`} className="w-full h-full object-cover" alt="Event" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">{event.title[lang]}</h3>
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} className="text-emerald-500" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-emerald-500" />
                  <span>{event.location}</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white transition-all font-bold rounded-xl text-xs uppercase tracking-widest">
                {translations.viewMore[lang]}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
