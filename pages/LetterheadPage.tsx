import React, { useMemo } from 'react';
import { useApp } from '../AppContext';
import LetterheadLayout from '../components/LetterheadLayout';

const LetterheadPage: React.FC = () => {
  const { committeeList, brand, lang } = useApp();

  const currentSignatory = useMemo(() => 
    committeeList.find(c => c.id === brand.signatoryId) || committeeList[0]
  , [committeeList, brand.signatoryId]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col items-center py-8 px-4 sm:px-6 print:bg-white print:p-0">
      <div className="w-full max-w-[850px] animate-in fade-in duration-500">
        <LetterheadLayout
          brand={brand}
          lang={lang}
          signatory={currentSignatory}
          showControlButtons={true}
          onBack={() => window.history.back()}
        >
          {/* Sample Letterhead Body Content */}
          <div className="space-y-6 pt-4 text-slate-700 dark:text-slate-800 leading-relaxed font-serif text-sm md:text-base">
            <p className="font-bold text-slate-900">
              {lang === 'bn' ? 'বরাবর,' : 'To,'}
            </p>
            <p className="font-bold text-slate-800">
              {lang === 'bn' ? 'সম্মানিত সাধারণ সদস্য ও সুধীবৃন্দ' : 'Honorable Executive Members & Community Leaders'}
            </p>
            
            <p className="pt-2">
              {lang === 'bn' 
                ? 'বিষয়: আজাদী সমাজকল্যাণ সংস্থার অফিসিয়াল কার্যক্রম সংক্রান্ত বিজ্ঞপ্তি।'
                : 'Subject: Official Communication & General Activity Memorandum.'}
            </p>

            <p className="pt-2 text-justify">
              {lang === 'bn'
                ? 'সবিনয় নিবেদন এই যে, আজাদী সমাজকল্যাণ সংস্থা ১৯৮৮ সাল থেকে সামাজিক উন্নয়ন, শিক্ষা, স্বাস্থ্যসেবা ও যুব উন্নয়নমূলক কার্যক্রম সুনামের সাথে পরিচালনা করে আসছে। অত্র সংস্থার সকল দপ্তর ও প্রকল্পের অফিশিয়াল যোগাযোগ, অনুমোদনপত্র ও প্রস্তাবনা এই রেজিস্টার্ড লেটারহেডে ডিজিটাল সিলের মাধ্যমে অনুমোদিত।'
                : 'Azadi Social Welfare Organization has been relentlessly dedicated to community progress, education support, healthcare relief, and youth empowerment since 1988. All official memoranda, proposal approvals, and administrative announcements are authenticated via this certified letterhead and digital seal system.'}
            </p>

            <p className="text-justify">
              {lang === 'bn'
                ? 'সামাজিক সম্প্রীতি ও স্বচ্ছতা বজায় রাখতে আমাদের সকল সদস্য ও শুভানুধ্যায়ীদের সর্বাত্মক সহযোগিতা কাম্য।'
                : 'We express our deepest gratitude to all patrons, volunteers, and well-wishers for their steadfast commitment to transparency and social justice in Sylhet.'}
            </p>
          </div>
        </LetterheadLayout>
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
