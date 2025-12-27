
import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../AppContext';
import { translations, committee as initialCommittee, logoUrl as defaultLogo } from '../constants';
import { 
  Lock, 
  ArrowRight, 
  AlertCircle, 
  Users, 
  Heart, 
  Calendar, 
  Plus, 
  LogOut, 
  LayoutDashboard,
  Bell,
  Camera,
  Trash2,
  Edit2,
  Save,
  Wallet,
  Clock8,
  Menu,
  X,
  Search,
  UserCircle2,
  Clock,
  History,
  MapPin,
  CheckCircle,
  XCircle,
  FileText,
  Printer,
  Eye,
  Settings,
  ShieldCheck,
  Languages,
  Image as ImageIcon,
  Flag,
  Globe,
  Mail,
  Phone
} from 'lucide-react';
import { Leader, DonationRecord } from '../types';

type AdminView = 'dashboard' | 'committee' | 'donations' | 'events' | 'letterhead';

interface BrandSettings {
  logo: string;
  flag: string;
  name: { en: string; bn: string };
  slogan: { en: string; bn: string };
  address: { en: string; bn: string };
  phone: string;
  email: string;
  website: string;
  signatoryId: string;
  sealVisible: boolean;
  sealLang: 'en' | 'bn';
  watermarkOpacity: number;
}

const DigitalSeal: React.FC<{ brand: BrandSettings; lang: 'en' | 'bn'; date: string }> = ({ brand, lang, date }) => {
  const orgName = lang === 'bn' ? brand.name.bn : "Azadi Social Welfare Organization";
  const footer = lang === 'bn' ? 'অফিসিয়াল সিল' : 'OFFICIAL SEAL';
  const estd = lang === 'bn' ? 'স্থাপিত: ১৯৮৮' : 'Established: 1988';
  
  return (
    <div className="relative w-36 h-36 md:w-44 md:h-44 pointer-events-none select-none drop-shadow-sm">
      <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-800/60 fill-current overflow-visible">
        <defs>
          {/* Paths for curved text */}
          <path id="topCirclePath" d="M 30, 100 a 70,70 0 1,1 140,0" />
          <path id="bottomCirclePath" d="M 30, 100 a 70,70 0 1,0 140,0" />
        </defs>
        
        {/* Concentric Borders */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" strokeWidth="1" />
        
        {/* Top Curved Text (Organization Name) */}
        <text className={`${lang === 'bn' ? 'bn-font' : ''} font-black uppercase`} style={{ fontSize: lang === 'bn' ? '15px' : '10px' }}>
          <textPath xlinkHref="#topCirclePath" startOffset="50%" textAnchor="middle">
            {orgName}
          </textPath>
        </text>

        {/* Bottom Curved Text (Seal Designation) */}
        <text className={`${lang === 'bn' ? 'bn-font' : ''} font-bold opacity-70`} style={{ fontSize: lang === 'bn' ? '12px' : '9px' }}>
          <textPath xlinkHref="#bottomCirclePath" startOffset="50%" textAnchor="middle" side="right">
            {footer}
          </textPath>
        </text>
        
        {/* Center Static Content */}
        <g transform="translate(100, 100)" className="text-center">
          <text y="-14" textAnchor="middle" className={`${lang === 'bn' ? 'bn-font' : ''} font-black`} style={{ fontSize: '10px' }}>{estd}</text>
          <line x1="-30" y1="-5" x2="30" y2="-5" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
          <text y="12" textAnchor="middle" className={`${lang === 'bn' ? 'bn-font' : ''} font-black tracking-tight`} style={{ fontSize: '13px' }}>{date}</text>
          <line x1="-20" y1="18" x2="20" y2="18" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
        </g>

        {/* Decorative Stars */}
        <circle cx="28" cy="100" r="2.5" />
        <circle cx="172" cy="100" r="2.5" />
      </svg>
    </div>
  );
};

const Admin: React.FC = () => {
  const { lang } = useApp();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Persistence States
  const [committeeList, setCommitteeList] = useState<Leader[]>([]);
  const [donationsList, setDonationsList] = useState<DonationRecord[]>([]);
  const [brand, setBrand] = useState<BrandSettings>({
    logo: defaultLogo,
    flag: '',
    name: { en: translations.orgName.en, bn: translations.orgName.bn },
    slogan: { en: translations.slogan.en, bn: translations.slogan.bn },
    address: { en: translations.address.en, bn: translations.address.bn },
    phone: translations.phone.en,
    email: translations.email.en,
    website: translations.website.en,
    signatoryId: '1',
    sealVisible: true,
    sealLang: 'bn',
    watermarkOpacity: 0.05
  });

  useEffect(() => {
    const storedDonations = localStorage.getItem('azadi_donations');
    if (storedDonations) setDonationsList(JSON.parse(storedDonations));

    const storedCommittee = localStorage.getItem('azadi_committee');
    if (storedCommittee) setCommitteeList(JSON.parse(storedCommittee));
    else setCommitteeList(initialCommittee);

    const storedBrand = localStorage.getItem('azadi_brand_settings');
    if (storedBrand) setBrand(JSON.parse(storedBrand));
  }, []);

  const saveBrand = (newBrand: BrandSettings) => {
    localStorage.setItem('azadi_brand_settings', JSON.stringify(newBrand));
    setBrand(newBrand);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, key: 'logo' | 'flag') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        saveBrand({ ...brand, [key]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const currentSignatory = useMemo(() => 
    committeeList.find(c => c.id === brand.signatoryId) || committeeList[0]
  , [committeeList, brand.signatoryId]);

  const approvedTotal = useMemo(() => donationsList.filter(d => d.status === 'approved').reduce((s, d) => s + parseFloat(d.amount || '0'), 0), [donationsList]);
  const pendingCount = useMemo(() => donationsList.filter(d => d.status === 'pending').length, [donationsList]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') setIsLoggedIn(true);
    else setError('Invalid credentials');
  };

  const getDynamicDate = (sealLang: 'en' | 'bn') => {
    return new Date().toLocaleDateString(sealLang === 'bn' ? 'bn-BD' : 'en-GB', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900">
        <div className="w-full max-w-md bg-slate-800 rounded-[2.5rem] p-12 shadow-2xl border border-slate-700">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-emerald-500 rounded-3xl mx-auto mb-6 flex items-center justify-center text-white"><Lock size={40} /></div>
            <h1 className="text-3xl font-black text-white">Azadi Admin</h1>
            <p className="text-slate-400 text-sm mt-2">Secure Gateway Authorization</p>
          </div>
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && <div className="p-4 bg-rose-500/10 text-rose-500 rounded-xl text-xs font-bold border border-rose-500/20">{error}</div>}
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-6 py-4 text-white outline-none focus:border-emerald-500 transition-all font-bold" placeholder="Username" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-6 py-4 text-white outline-none focus:border-emerald-500 transition-all font-bold" placeholder="Password" />
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-2xl text-white font-black shadow-lg shadow-emerald-500/20 transition-all">Verify Access</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-20'} hidden lg:flex flex-col bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-all duration-300`}>
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black">A</div>
          {isSidebarOpen && <span className="font-black text-slate-800 dark:text-white uppercase tracking-tighter">Azadi Admin</span>}
        </div>
        <nav className="flex-grow px-4 space-y-2 mt-4">
          <button onClick={() => setCurrentView('dashboard')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'dashboard' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <LayoutDashboard size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Dashboard</span>}
          </button>
          <button onClick={() => setCurrentView('committee')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'committee' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <Users size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Committee</span>}
          </button>
          <button onClick={() => setCurrentView('letterhead')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'letterhead' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <FileText size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Brand & Letterhead</span>}
          </button>
        </nav>
        <button onClick={() => setIsLoggedIn(false)} className="m-6 flex items-center gap-4 px-4 py-4 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-2xl font-bold transition-all"><LogOut size={22} /> {isSidebarOpen && <span>Sign Out</span>}</button>
      </aside>

      <main className="flex-grow overflow-y-auto">
        <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl z-30 border-b border-slate-100 dark:border-slate-800 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:text-emerald-500 transition-colors"><Menu size={24} /></button>
            <h2 className="text-xl font-black text-slate-800 dark:text-white capitalize tracking-tighter">{currentView}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400 hover:text-emerald-500 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-800"></span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 overflow-hidden shadow-sm">
              <img src="https://picsum.photos/100/100" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <div className="p-8 lg:p-12 max-w-7xl mx-auto">
          {currentView === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in duration-700">
               <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl mb-4 inline-block text-emerald-500 group-hover:rotate-6 transition-transform"><Wallet size={24} /></div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Approved Fund</p>
                  <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">৳{approvedTotal.toLocaleString()}</p>
               </div>
               <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group">
                  <div className="p-3 bg-rose-500/10 rounded-2xl mb-4 inline-block text-rose-500 group-hover:rotate-6 transition-transform"><Clock8 size={24} /></div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Pending Checks</p>
                  <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{pendingCount}</p>
               </div>
            </div>
          )}

          {currentView === 'letterhead' && (
            <div className="space-y-12 animate-in slide-in-from-bottom-8 duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">Brand & Letterhead</h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Global Assets & Stationery Layout</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => window.open('#/letterhead', '_blank')} className="px-6 py-4 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-bold rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all">
                    <Printer size={20} /> Preview Print
                  </button>
                  <button onClick={() => {saveBrand(brand); alert('All Brand Settings Saved Successfully!');}} className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center gap-3">
                    <Save size={20} /> Save Changes
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                {/* Brand Control Panel */}
                <div className="xl:col-span-5 space-y-8">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-8">
                    <div className="flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 pb-6">
                       <ImageIcon className="text-emerald-500" size={20} />
                       <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-tight">BRAND ASSETS</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Org Logo</label>
                        <div 
                          className="aspect-square rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative overflow-hidden group cursor-pointer"
                          onClick={() => document.getElementById('logo-upload')?.click()}
                        >
                          <img src={brand.logo} className="w-full h-full object-contain p-4 transition-transform group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                             <ImageIcon className="text-white" size={24} />
                          </div>
                          <input id="logo-upload" type="file" className="hidden" accept="image/*" onChange={e => handleFileUpload(e, 'logo')} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Org Flag</label>
                        <div 
                          className="aspect-square rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative overflow-hidden group cursor-pointer"
                          onClick={() => document.getElementById('flag-upload')?.click()}
                        >
                          {brand.flag ? <img src={brand.flag} className="w-full h-full object-cover p-2" /> : <div className="absolute inset-0 flex items-center justify-center text-slate-400"><Flag size={32} /></div>}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                             <ImageIcon className="text-white" size={24} />
                          </div>
                          <input id="flag-upload" type="file" className="hidden" accept="image/*" onChange={e => handleFileUpload(e, 'flag')} />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (BN)</label>
                           <input type="text" value={brand.name.bn} onChange={e => setBrand({...brand, name: {...brand.name, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold focus:border-emerald-500/50 transition-all" />
                         </div>
                         <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (EN)</label>
                           <input type="text" value={brand.name.en} onChange={e => setBrand({...brand, name: {...brand.name, en: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                         </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Organization Slogan (BN)</label>
                        <input type="text" value={brand.slogan.bn} onChange={e => setBrand({...brand, slogan: {...brand.slogan, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold focus:border-emerald-500/50 transition-all" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Address (BN)</label>
                        <textarea rows={2} value={brand.address.bn} onChange={e => setBrand({...brand, address: {...brand.address, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold resize-none focus:border-emerald-500/50 transition-all" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</label>
                           <input type="text" value={brand.phone} onChange={e => setBrand({...brand, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Website</label>
                           <input type="text" value={brand.website} onChange={e => setBrand({...brand, website: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                         <div>
                           <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">Official Seal Language</p>
                           <p className="text-[10px] text-slate-400 font-bold">Switch between English and Bangla</p>
                         </div>
                         <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl shadow-inner border border-slate-100 dark:border-slate-700">
                           <button 
                             onClick={() => setBrand({...brand, sealLang: 'bn'})}
                             className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${brand.sealLang === 'bn' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                           >
                             বাংলা
                           </button>
                           <button 
                             onClick={() => setBrand({...brand, sealLang: 'en'})}
                             className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${brand.sealLang === 'en' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                           >
                             EN
                           </button>
                         </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Watermark Opacity</label>
                        <input type="range" min="0" max="0.15" step="0.01" value={brand.watermarkOpacity} onChange={e => setBrand({...brand, watermarkOpacity: parseFloat(e.target.value)})} className="w-full accent-emerald-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Letterhead Real-Time Preview Area */}
                <div className="xl:col-span-7 space-y-8">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 rounded-xl"><Eye size={20} /></div>
                         <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-tight">STATIONERY RENDER (A4)</h3>
                      </div>
                      <div className="flex gap-2 p-1 bg-white/50 dark:bg-slate-800/50 rounded-xl backdrop-blur-sm">
                         <button className="px-4 py-1 text-[10px] font-black bg-white dark:bg-slate-900 rounded-lg shadow-sm">A4 RATIO</button>
                      </div>
                   </div>

                   <div className="bg-slate-200 dark:bg-slate-900 p-10 md:p-16 rounded-[3rem] shadow-inner border-4 border-slate-300/20 flex justify-center overflow-hidden">
                      {/* Scaled A4 Sheet */}
                      <div className="bg-white w-full max-w-[500px] aspect-[1/1.41] shadow-2xl relative p-8 origin-top transform transition-all text-slate-900 flex flex-col">
                        
                        {/* Slogan Centered at the very top */}
                        <div className="text-center mb-4">
                           <p className="bn-font text-[10px] font-black text-[#004d33] uppercase tracking-[0.4em] leading-none mb-2">
                             {brand.slogan.bn}
                           </p>
                        </div>

                        {/* Top Header Section: Logo Left, Identity Center, Flag Right */}
                        <div className="flex items-start justify-between mb-6 relative">
                           {/* Left Side: Organization Logo */}
                           <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 flex items-center justify-center p-2 rounded-full border border-emerald-50 shadow-inner bg-white">
                              <img src={brand.logo} className="w-full h-full object-contain" />
                           </div>

                           {/* Center Column: Name & Address */}
                           <div className="flex-1 text-center px-4 pt-2">
                              <h1 className="bn-font text-2xl md:text-3xl font-black text-[#004d33] leading-tight tracking-tight mb-2 uppercase">
                                {brand.name.bn}
                              </h1>
                              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#004d33]/30 to-transparent mb-3"></div>
                              <div className="space-y-1">
                                <p className="bn-font text-[7px] font-bold text-[#004d33]/80 leading-relaxed max-w-[85%] mx-auto">
                                  {brand.address.bn}
                                </p>
                                <div className="flex justify-center gap-3 text-[5px] font-black text-[#004d33]/60 uppercase tracking-widest mt-2">
                                   <span className="flex items-center gap-1"><Phone size={6} /> {brand.phone}</span>
                                   <span className="flex items-center gap-1"><Mail size={6} /> {brand.email}</span>
                                   <span className="flex items-center gap-1"><Globe size={6} /> {brand.website}</span>
                                </div>
                              </div>
                           </div>

                           {/* Right Side: Organization Flag */}
                           <div className="w-20 h-12 md:w-24 md:h-14 flex-shrink-0 bg-[#004d33] border-2 border-emerald-800 p-1 flex items-center justify-center relative shadow-sm overflow-hidden">
                              {brand.flag ? (
                                <img src={brand.flag} className="w-full h-full object-cover" />
                              ) : (
                                <div className="text-white/20"><Flag size={20} /></div>
                              )}
                              <div className="absolute inset-x-0 top-1/3 h-[2px] bg-white/10"></div>
                           </div>
                        </div>

                        {/* Body Placeholder with Watermark */}
                        <div className="flex-grow relative px-4 border-t border-emerald-50/50 pt-8">
                           <div className="space-y-4 pt-2 opacity-5">
                              <div className="h-1.5 bg-slate-900 rounded-full w-3/4"></div>
                              <div className="h-1.5 bg-slate-900 rounded-full w-full"></div>
                              <div className="h-1.5 bg-slate-900 rounded-full w-5/6"></div>
                              <div className="h-1.5 bg-slate-900 rounded-full w-full"></div>
                              <div className="h-1.5 bg-slate-900 rounded-full w-2/3"></div>
                           </div>

                           {/* Watermark Logo (Centered) */}
                           <div 
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 aspect-square pointer-events-none flex items-center justify-center transition-opacity"
                              style={{ opacity: brand.watermarkOpacity }}
                           >
                              <img src={brand.logo} className="w-full h-full object-contain grayscale" />
                           </div>
                        </div>

                        {/* Footer Signatory & Seal */}
                        <div className="mt-auto px-4 pb-8 flex justify-between items-end">
                           {brand.sealVisible && (
                             <div className="origin-bottom-left animate-in zoom-in-50 duration-500">
                               <DigitalSeal brand={brand} lang={brand.sealLang} date={getDynamicDate(brand.sealLang)} />
                             </div>
                           )}

                           <div className="text-center w-36 border-t-2 border-[#004d33] pt-3">
                              <p className="bn-font text-[10px] font-black text-[#004d33] leading-none mb-1">{currentSignatory?.name.bn}</p>
                              <p className="bn-font text-[8px] font-bold text-[#004d33]/60 leading-none">{currentSignatory?.position.bn}</p>
                              <p className="text-[6px] font-black text-slate-300 uppercase tracking-widest mt-2">{brand.name.en}</p>
                           </div>
                        </div>

                        {/* Bottom Metadata Footer */}
                        <div className="absolute bottom-2 left-8 right-8 flex justify-between items-center text-[4px] font-black text-slate-200 uppercase tracking-[0.3em] pt-1">
                           <span>OFFICIAL STATIONERY AUTHENTICATED</span>
                           <span>{translations.website.en}</span>
                        </div>
                      </div>
                   </div>
                   
                   <div className="p-6 bg-blue-50 dark:bg-blue-950/20 rounded-3xl border border-blue-100 dark:border-blue-800 flex items-start gap-4">
                      <div className="p-2 bg-blue-600 text-white rounded-lg shadow-lg"><Printer size={20} /></div>
                      <div>
                         <p className="text-sm font-black text-blue-900 dark:text-blue-300 uppercase tracking-tight">Professional Print Standard</p>
                         <p className="text-[10px] font-bold text-blue-500/70 leading-relaxed">This preview represents the exact spatial layout for A4 printing. The hierarchy places the slogan first, flanked by identity markers, followed by organization branding and contact details for maximum official clarity.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
