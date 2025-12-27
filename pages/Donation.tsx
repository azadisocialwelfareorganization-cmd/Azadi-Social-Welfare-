
import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { translations, logoUrl } from '../constants';
import { 
  Heart, 
  Smartphone, 
  Banknote, 
  Info, 
  Copy, 
  Check, 
  Send, 
  Download, 
  Printer, 
  User, 
  Hash, 
  FileText, 
  CreditCard,
  Share2,
  Trophy
} from 'lucide-react';
import { DonationRecord } from '../types';

const DonationCalligraphy: React.FC = () => {
  return (
    <div className="relative w-full py-16 lg:py-24 px-6 overflow-hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 mb-12">
      {/* Structural Architectural Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] dark:opacity-[0.08] pointer-events-none">
        <svg width="1200" height="600" viewBox="0 0 1200 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 300 H 1200" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="600" cy="300" r="250" stroke="currentColor" strokeWidth="1" strokeDasharray="20 20" />
          <path d="M400 0 L 800 600" stroke="currentColor" strokeWidth="0.5" />
          <path d="M800 0 L 400 600" stroke="currentColor" strokeWidth="0.5" />
          <rect x="450" y="150" width="300" height="300" stroke="currentColor" strokeWidth="0.5" transform="rotate(45 600 300)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col items-center space-y-12">
          
          {/* Main Verse Container */}
          <div className="w-full text-center space-y-8 animate-in fade-in slide-in-from-top-8 duration-1000">
            <div className="inline-block relative">
              <div className="absolute -inset-4 bg-emerald-500/5 blur-2xl rounded-full"></div>
              <div 
                dir="rtl" 
                className="relative text-3xl md:text-5xl lg:text-7xl font-serif text-emerald-900 dark:text-emerald-400 leading-[1.8] md:leading-[1.5] tracking-wide"
                style={{ fontFamily: "'Traditional Arabic', 'Amiri', serif" }}
              >
                آمِنُوا بِاللَّهِ وَرَسُولِهِ وَأَنْفِقُوا مِمَّا جَعَلَكُمْ مُسْتَخْلَفِينَ فِيهِ ۖ فَالَّذِينَ آمَنُوا مِنْكُمْ وَأَنْفَقُوا لَهُمْ أَجْرٌ كَبِيرٌ
              </div>
            </div>

            {/* Premium Divider */}
            <div className="flex items-center justify-center gap-6">
              <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent via-emerald-500/30 to-emerald-500/50"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 dark:text-slate-500">
                Surah Al-Hadid 57:7
              </span>
              <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent via-emerald-500/30 to-emerald-500/50"></div>
            </div>
          </div>

          {/* Meaning Cards - Minimal & Clean */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 w-full">
            {/* Bangla Card */}
            <div className="group p-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 hover:border-emerald-500/20 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-500">অর্থ (বাংলা)</span>
              </div>
              <p className="bn-font text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed font-medium">
                "তোমরা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আন এবং আল্লাহ তোমাদেরকে যা কিছুর উত্তরাধিকারী করেছেন তা থেকে ব্যয় কর। তোমাদের মধ্যে যারা ঈমান আনবে ও ব্যয় করবে তাদের জন্য রয়েছে বড় পুরস্কার।"
              </p>
            </div>

            {/* English Card */}
            <div className="group p-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 hover:border-emerald-500/20 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-500">Meaning (English)</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed font-medium italic">
                "Believe in Allah and His Messenger and spend out of that in which He has made you successors. For those of you who have believed and spent, there will be a great reward."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DigitalReceipt: React.FC<{ donation: DonationRecord; onClose: () => void }> = ({ donation, onClose }) => {
  const { lang } = useApp();
  
  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const text = `Assalamu Alaikum, I have donated to Azadi Social Welfare Organization. 
Receipt No: ${donation.receiptNo}
Donor: ${donation.name}
Amount: ${donation.amount} BDT
Transaction ID: ${donation.txId}
Date: ${donation.date}`;
    window.open(`https://wa.me/8801711975488?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden print:shadow-none print:m-0 animate-in zoom-in-95 duration-300">
        <div id="printable-receipt" className="p-10 lg:p-12 space-y-8 bg-receipt-pattern">
          {/* Receipt Header */}
          <div className="flex justify-between items-start border-b-2 border-slate-100 dark:border-slate-800 pb-8">
            <div className="flex items-center gap-4">
              <img src={logoUrl} alt="Logo" className="w-16 h-16 object-contain" />
              <div>
                <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-400 leading-none mb-1 uppercase tracking-tight">{translations.orgName[lang]}</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{translations.address[lang]}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Receipt Number</p>
              <p className="text-lg font-mono font-black text-slate-800 dark:text-white">#{donation.receiptNo}</p>
            </div>
          </div>

          <div className="text-center py-4">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] mb-2">Payment Receipt</h3>
            <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full"></div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Donor Identity</span>
                <p className="text-lg font-black text-slate-800 dark:text-white">{donation.name}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Date</span>
                <p className="text-lg font-black text-slate-800 dark:text-white">{donation.date}</p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 space-y-6">
              <div className="flex justify-between items-center border-b border-dashed border-slate-200 dark:border-slate-700 pb-4">
                <span className="text-sm font-bold text-slate-500">Purpose</span>
                <span className="text-sm font-black text-slate-800 dark:text-white">{donation.purpose}</span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-slate-200 dark:border-slate-700 pb-4">
                <span className="text-sm font-bold text-slate-500">Transaction ID</span>
                <span className="text-sm font-mono font-black text-emerald-600 dark:text-emerald-400">{donation.txId}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-base font-black text-slate-800 dark:text-white uppercase tracking-wider">Amount Paid</span>
                <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">৳{donation.amount}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-slate-100 dark:border-slate-800">
             <div className="mb-4">
                <Heart className="mx-auto text-rose-500" size={32} fill="currentColor" />
             </div>
             <p className="text-xs font-bold text-slate-400 leading-relaxed max-w-xs mx-auto italic">
               "Your contribution illuminates the path for those in need. May Allah reward your generosity manifold."
             </p>
             <div className="mt-8 pt-4 flex justify-center">
                <div className="border-t-2 border-emerald-500/30 px-8 pt-2">
                   <p className="text-[10px] font-black uppercase text-emerald-600">Authorized Signature</p>
                </div>
             </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-8 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 print:hidden">
          <button onClick={handlePrint} className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-6 py-4 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-2xl font-bold shadow-sm hover:bg-slate-100 transition-all border border-slate-200 dark:border-slate-700">
            <Printer size={20} /> Print
          </button>
          <button onClick={handleShare} className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-6 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all">
            <Share2 size={20} /> Share
          </button>
          <button onClick={onClose} className="w-full py-4 text-slate-400 hover:text-rose-500 font-bold transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const Donation: React.FC = () => {
  const { lang } = useApp();
  const [copied, setCopied] = React.useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', amount: '', purpose: '', txId: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReceipt, setShowReceipt] = useState<DonationRecord | null>(null);
  const [approvedDonors, setApprovedDonors] = useState<DonationRecord[]>([]);

  useEffect(() => {
    // Load approved donors from simulated DB
    const stored = localStorage.getItem('azadi_donations');
    if (stored) {
      const all: DonationRecord[] = JSON.parse(stored);
      setApprovedDonors(all.filter(d => d.status === 'approved').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1500));

    const newDonation: DonationRecord = {
      id: Date.now().toString(),
      ...formData,
      date: new Date().toLocaleDateString('bn-BD'),
      status: 'pending',
      receiptNo: Math.floor(100000 + Math.random() * 900000).toString()
    };

    // Store in local simulated DB
    const existing = JSON.parse(localStorage.getItem('azadi_donations') || '[]');
    localStorage.setItem('azadi_donations', JSON.stringify([...existing, newDonation]));

    setIsSubmitting(false);
    setShowReceipt(newDonation);
    setFormData({ name: '', phone: '', amount: '', purpose: '', txId: '' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pb-20">
      <DonationCalligraphy />

      {showReceipt && <DigitalReceipt donation={showReceipt} onClose={() => setShowReceipt(null)} />}

      <div className="max-w-6xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Payment Methods & Recent Donors */}
        <div className="lg:col-span-5 space-y-12 animate-in fade-in slide-in-from-left-8 duration-700">
          
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight flex items-center gap-3">
              <CreditCard className="text-emerald-500" />
              {lang === 'bn' ? 'পেমেন্ট মাধ্যম' : 'Payment Channels'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {[
                { label: 'bKash (Personal)', value: '01711-975488', id: 'bkash', color: 'bg-rose-50 text-rose-600' },
                { label: 'Nagad (Personal)', value: '01711-975488', id: 'nagad', color: 'bg-amber-50 text-amber-600' }
              ].map((method) => (
                <button 
                  key={method.id}
                  onClick={() => handleCopy(method.value, method.id)}
                  className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-transparent hover:border-emerald-500/20 active:scale-[0.98] transition-all text-left group"
                >
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">{method.label}</span>
                    <span className="text-xl font-black text-slate-800 dark:text-white font-mono">{method.value}</span>
                  </div>
                  <div className="text-emerald-500">
                    {copied === method.id ? <Check size={24} /> : <Copy size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Approved Donor List */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight flex items-center gap-3">
              <Trophy className="text-amber-500" />
              {translations.recentDonors[lang]}
            </h2>
            {approvedDonors.length === 0 ? (
               <div className="p-10 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] text-center">
                  <p className="text-slate-400 font-bold italic">No public donors to display yet.</p>
               </div>
            ) : (
              <div className="space-y-4">
                {approvedDonors.slice(0, 5).map(donor => (
                  <div key={donor.id} className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm animate-in slide-in-from-bottom-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center font-black text-emerald-600 uppercase">{donor.name.charAt(0)}</div>
                      <div>
                        <p className="font-black text-slate-800 dark:text-white leading-none">{donor.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{donor.purpose}</p>
                      </div>
                    </div>
                    <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">৳{donor.amount}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Submission Form */}
        <div className="lg:col-span-7 animate-in fade-in slide-in-from-right-8 duration-700 delay-150">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] p-8 lg:p-12 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-3xl rounded-full"></div>
            
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                  <Send size={24} />
                </div>
                <div>
                   <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{lang === 'bn' ? 'তথ্য পাঠান' : 'Submit Details'}</h2>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{lang === 'bn' ? 'আপনার পেমেন্ট ভেরিফাই করুন' : 'Verify your contribution'}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{translations.donorName[lang]}</label>
                    <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500/30 transition-all outline-none font-bold text-slate-800 dark:text-white" placeholder="e.g. John Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{translations.mobileNumber[lang]}</label>
                    <div className="relative">
                      <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500/30 transition-all outline-none font-bold text-slate-800 dark:text-white" placeholder="017XX-XXXXXX" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{translations.purpose[lang]}</label>
                    <div className="relative">
                      <FileText className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <select required value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500/30 transition-all outline-none font-bold text-slate-800 dark:text-white appearance-none">
                        <option value="">Select Purpose</option>
                        <option value="General Fund">General Fund</option>
                        <option value="Education Support">Education Support</option>
                        <option value="Medical Assistance">Medical Assistance</option>
                        <option value="Religious Fund">Religious Fund</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{translations.amountLabel[lang]}</label>
                    <div className="relative">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 font-black">৳</span>
                      <input type="number" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500/30 transition-all outline-none font-bold text-slate-800 dark:text-white" placeholder="0.00" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{translations.txIdLabel[lang]}</label>
                  <div className="relative">
                    <Hash className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input type="text" required value={formData.txId} onChange={e => setFormData({...formData, txId: e.target.value})} className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500/30 transition-all outline-none font-bold text-slate-800 dark:text-white font-mono" placeholder="ABC123XYZ" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-3xl shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 group"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      {translations.submitDonation[lang]}
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-6 text-center">
                 <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-full text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em]">
                   <Info size={14} />
                   Secure Verification System Active
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;
