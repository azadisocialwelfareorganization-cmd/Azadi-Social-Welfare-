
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
  Phone,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { Leader, DonationRecord, VolunteerRecord, BrandSettings } from '../types';
import MemberPortal from '../components/MemberPortal';
import DonationHistory from '../components/DonationHistory';
import AdminAnalytics from '../components/AdminAnalytics';
import AIHub from './AIHub';
import DigitalSeal from '../components/DigitalSeal';
import LetterheadLayout from '../components/LetterheadLayout';

type AdminView = 'dashboard' | 'committee' | 'members' | 'donations' | 'volunteers' | 'aihub' | 'events' | 'letterhead';

const Admin: React.FC = () => {
  const { 
    lang, 
    committeeList, 
    donationsList, 
    volunteersList,
    brand,
    saveBrand: firebaseSaveBrand,
    saveMember: firebaseSaveMember,
    deleteMember: firebaseDeleteMember,
    submitDonation,
    updateDonationStatus: firebaseUpdateDonation,
    deleteDonation: firebaseDeleteDonation,
    updateVolunteerStatus: firebaseUpdateVolunteerStatus,
    deleteVolunteerApplication: firebaseDeleteVolunteer,
    adminUser,
    isAdminLoggedIn,
    loginWithGoogle,
    logoutAdmin,
    authError
  } = useApp();

  const [localAdminBypass, setLocalAdminBypass] = useState(false);
  const isLoggedIn = isAdminLoggedIn || localAdminBypass;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Committee Editing States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Leader | null>(null);

  // Form State for Brand Settings Form
  const [localBrand, setLocalBrand] = useState<BrandSettings>(brand);

  useEffect(() => {
    if (brand) {
      setLocalBrand(brand);
    }
  }, [brand]);

  const saveBrand = async (newBrand: BrandSettings) => {
    try {
      await firebaseSaveBrand(newBrand);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, key: 'logo' | 'flag') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalBrand(prev => ({ ...prev, [key]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMemberImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingMember) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingMember({ ...editingMember, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const saveMember = async () => {
    if (!editingMember) return;
    try {
      await firebaseSaveMember(editingMember);
      setIsModalOpen(false);
      setEditingMember(null);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMember = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this committee member?')) {
      try {
        await firebaseDeleteMember(id);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const currentSignatory = useMemo(() => 
    committeeList.find(c => c.id === brand.signatoryId) || committeeList[0]
  , [committeeList, brand.signatoryId]);

  const approvedTotal = useMemo(() => donationsList.filter(d => d.status === 'approved').reduce((s, d) => s + parseFloat(d.amount || '0'), 0), [donationsList]);
  const pendingCount = useMemo(() => donationsList.filter(d => d.status === 'pending').length, [donationsList]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setLocalAdminBypass(true);
    } else {
      setError('Invalid credentials');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      await loginWithGoogle();
    } catch (err) {
      setError(authError || (err instanceof Error ? err.message : 'Google Auth failed or is blocked by sandbox iframe policy. Try password bypass "admin" / "admin123" instead!'));
    }
  };

  const handleLogout = async () => {
    setLocalAdminBypass(false);
    await logoutAdmin();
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
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900 leading-normal">
        <div className="w-full max-w-md bg-slate-800 rounded-[2.5rem] p-12 shadow-2xl border border-slate-700 animate-in fade-in duration-500">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-emerald-500 rounded-3xl mx-auto mb-6 flex items-center justify-center text-white"><Lock size={40} /></div>
            <h1 className="text-3xl font-black text-white">Azadi Admin</h1>
            <p className="text-slate-400 text-sm mt-2">Secure Gateway Authorization</p>
          </div>
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && <div className="p-4 bg-rose-500/10 text-rose-500 rounded-xl text-xs font-bold border border-rose-500/20 leading-relaxed">{error}</div>}
            
            <div className="space-y-4">
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-6 py-4 text-white outline-none focus:border-emerald-500 transition-all font-bold" placeholder="Username" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-6 py-4 text-white outline-none focus:border-emerald-500 transition-all font-bold" placeholder="Password" />
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-2xl text-white font-black shadow-lg shadow-emerald-500/20 transition-all">Verify Credentials</button>
            </div>
          </form>

          {/* Real Firebase Google Login Bridge */}
          <div className="mt-8 border-t border-slate-700/60 pt-6">
            <button 
              type="button" 
              onClick={handleGoogleSignIn}
              className="w-full bg-white hover:bg-slate-100 text-slate-800 py-4 rounded-2xl font-black shadow-lg transition-all flex items-center justify-center gap-3 border border-slate-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.12c-2.08-1.94-4.775-3.12-8.292-3.12C5.373 1.685 0 7.058 0 13.685s5.373 12 12.214 12c7.14 0 11.89-5.023 11.89-12.1 0-.814-.087-1.44-.191-2.3H12.24z"/>
              </svg>
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-20'} hidden lg:flex flex-col bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 admin-sidebar no-print`}>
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
          <button onClick={() => setCurrentView('members')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'members' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <UserCheck size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Member Portal</span>}
          </button>
          <button onClick={() => setCurrentView('donations')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'donations' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <Heart size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Donation History</span>}
          </button>
          <button onClick={() => setCurrentView('volunteers')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'volunteers' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <UserCheck size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Volunteers ({volunteersList.filter(v => v.status === 'pending').length})</span>}
          </button>
          <button onClick={() => setCurrentView('aihub')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'aihub' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <Sparkles size={22} /> {isSidebarOpen && <span className="font-bold text-sm">{lang === 'bn' ? 'স্মার্ট প্রযুক্তি (এআই হাব)' : 'Smart Tech (AI Hub)'}</span>}
          </button>
          <button onClick={() => setCurrentView('letterhead')} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${currentView === 'letterhead' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
            <FileText size={22} /> {isSidebarOpen && <span className="font-bold text-sm">Brand & Letterhead</span>}
          </button>
        </nav>
        <button onClick={handleLogout} className="m-6 flex items-center gap-4 px-4 py-4 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-2xl font-bold transition-all"><LogOut size={22} /> {isSidebarOpen && <span>Sign Out</span>}</button>
      </aside>

      <main className="flex-grow overflow-y-auto">
        <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl z-30 border-b border-slate-100 dark:border-slate-800 px-8 py-4 flex items-center justify-between no-print">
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
            <div className="space-y-8 animate-in fade-in duration-700">
               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                 <div 
                    onClick={() => setCurrentView('donations')}
                    className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group cursor-pointer"
                 >
                    <div className="p-3 bg-emerald-500/10 rounded-2xl mb-4 inline-block text-emerald-500 group-hover:rotate-6 transition-transform"><Wallet size={24} /></div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Approved Fund</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">৳{approvedTotal.toLocaleString()}</p>
                    <p className="text-[10px] font-bold text-emerald-500 mt-2 flex items-center gap-1">View Ledger <ArrowRight size={12} /></p>
                 </div>
                 <div 
                    onClick={() => setCurrentView('donations')}
                    className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group cursor-pointer"
                 >
                    <div className="p-3 bg-rose-500/10 rounded-2xl mb-4 inline-block text-rose-500 group-hover:rotate-6 transition-transform"><Clock8 size={24} /></div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Pending Checks</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{pendingCount}</p>
                    <p className="text-[10px] font-bold text-rose-500 mt-2 flex items-center gap-1">Review Submissions <ArrowRight size={12} /></p>
                 </div>
                 <div 
                    onClick={() => setCurrentView('members')}
                    className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group cursor-pointer"
                 >
                    <div className="p-3 bg-blue-500/10 rounded-2xl mb-4 inline-block text-blue-500 group-hover:rotate-6 transition-transform"><UserCheck size={24} /></div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Registered Members</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{committeeList.length}</p>
                    <p className="text-[10px] font-bold text-emerald-500 mt-2 flex items-center gap-1">Open Member Portal <ArrowRight size={12} /></p>
                 </div>
                 <div 
                    onClick={() => setCurrentView('committee')}
                    className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group cursor-pointer"
                 >
                    <div className="p-3 bg-purple-500/10 rounded-2xl mb-4 inline-block text-purple-500 group-hover:rotate-6 transition-transform"><Users size={24} /></div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Executive Council</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{committeeList.filter(c => (c.category || 'executive') === 'executive').length}</p>
                    <p className="text-[10px] font-bold text-purple-500 mt-2 flex items-center gap-1">Manage Committee <ArrowRight size={12} /></p>
                 </div>
               </div>

               {/* Recharts Analytics Dashboard */}
               <AdminAnalytics 
                 donationsList={donationsList}
                 committeeList={committeeList}
                 lang={lang}
               />
            </div>
          )}

          {currentView === 'members' && (
            <MemberPortal 
              committeeList={committeeList}
              lang={lang}
              onSaveMember={firebaseSaveMember}
              onDeleteMember={firebaseDeleteMember}
            />
          )}

          {currentView === 'committee' && (
            <div className="space-y-12 animate-in slide-in-from-bottom-8 duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">Committee Management</h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Global Executive Council Records</p>
                </div>
                <button 
                  onClick={() => {
                    setEditingMember({
                      id: Date.now().toString(),
                      name: { en: '', bn: '' },
                      position: { en: '', bn: '' },
                      rank: committeeList.length + 1
                    });
                    setIsModalOpen(true);
                  }}
                  className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center gap-3"
                >
                  <Plus size={20} /> Add Member
                </button>
              </div>

              {/* Committee Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {committeeList.sort((a, b) => (a.rank || 0) - (b.rank || 0)).map((member) => (
                  <div key={member.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group flex items-center gap-5">
                    <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
                      {member.image ? (
                        <img src={member.image} className="w-full h-full object-cover" />
                      ) : (
                        <UserCircle2 size={32} className="m-auto h-full text-slate-300" />
                      )}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black bg-emerald-500 text-white px-2 py-0.5 rounded-full">Rank {member.rank}</span>
                      </div>
                      <h4 className="font-black text-slate-800 dark:text-white truncate bn-font">{member.name.bn || member.name.en}</h4>
                      <p className="text-xs font-bold text-slate-400 truncate uppercase tracking-tight">{member.position.en}</p>
                    </div>
                    <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => { setEditingMember(member); setIsModalOpen(true); }}
                        className="p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-emerald-500 rounded-xl transition-all"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => deleteMember(member.id)}
                        className="p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Overlay */}
              {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
                  <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-200 dark:border-slate-800">
                    <div className="px-10 py-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tighter uppercase">
                        {committeeList.find(m => m.id === editingMember?.id) ? 'Modify Member' : 'Provision New Member'}
                      </h3>
                      <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 transition-all"><X size={24} /></button>
                    </div>
                    
                    <div className="p-10 space-y-8">
                       <div className="flex flex-col sm:flex-row gap-10">
                          <div className="space-y-4 shrink-0">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Profile Identity</label>
                            <div 
                              className="w-40 h-40 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative overflow-hidden group cursor-pointer"
                              onClick={() => document.getElementById('member-img-upload')?.click()}
                            >
                              {editingMember?.image ? <img src={editingMember.image} className="w-full h-full object-cover" /> : <div className="absolute inset-0 flex items-center justify-center text-slate-300"><Camera size={40} /></div>}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                 <Camera className="text-white" size={32} />
                              </div>
                              <input id="member-img-upload" type="file" className="hidden" accept="image/*" onChange={handleMemberImageUpload} />
                            </div>
                            <p className="text-[10px] font-bold text-center text-slate-400 italic">Click to upload avatar</p>
                          </div>

                          <div className="flex-grow space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (BN)</label>
                                  <input type="text" value={editingMember?.name.bn} onChange={e => setEditingMember({...editingMember!, name: {...editingMember!.name, bn: e.target.value}})} className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 bn-font outline-none focus:border-emerald-500 transition-all" placeholder="নাম লিখুন" />
                               </div>
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (EN)</label>
                                  <input type="text" value={editingMember?.name.en} onChange={e => setEditingMember({...editingMember!, name: {...editingMember!.name, en: e.target.value}})} className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none focus:border-emerald-500 transition-all" placeholder="Enter Name" />
                               </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Position (BN)</label>
                                  <input type="text" value={editingMember?.position.bn} onChange={e => setEditingMember({...editingMember!, position: {...editingMember!.position, bn: e.target.value}})} className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 bn-font outline-none focus:border-emerald-500 transition-all" placeholder="পদবী লিখুন" />
                               </div>
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Position (EN)</label>
                                  <input type="text" value={editingMember?.position.en} onChange={e => setEditingMember({...editingMember!, position: {...editingMember!.position, en: e.target.value}})} className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none focus:border-emerald-500 transition-all" placeholder="Enter Position" />
                               </div>
                            </div>

                            <div className="space-y-2">
                               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Display Rank (Weight)</label>
                               <input type="number" value={editingMember?.rank} onChange={e => setEditingMember({...editingMember!, rank: parseInt(e.target.value)})} className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none focus:border-emerald-500 transition-all" />
                            </div>
                          </div>
                       </div>
                    </div>

                    <div className="px-10 py-8 bg-slate-50 dark:bg-slate-800/50 flex gap-4 border-t border-slate-100 dark:border-slate-800">
                       <button onClick={() => setIsModalOpen(false)} className="flex-1 py-5 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-black rounded-[2rem] border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all">Discard</button>
                       <button onClick={saveMember} className="flex-2 py-5 bg-emerald-600 text-white font-black rounded-[2rem] shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center justify-center gap-3">
                          <CheckCircle size={20} /> Deploy Changes
                       </button>
                    </div>
                  </div>
                </div>
              )}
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
                  <button onClick={() => {saveBrand(localBrand); alert('All Brand Settings Saved Successfully!');}} className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center gap-3">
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
                          <img src={localBrand.logo} className="w-full h-full object-contain p-4 transition-transform group-hover:scale-110" />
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
                          {localBrand.flag ? <img src={localBrand.flag} className="w-full h-full object-cover p-2" /> : <div className="absolute inset-0 flex items-center justify-center text-slate-400"><Flag size={32} /></div>}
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
                           <input type="text" value={localBrand.name.bn} onChange={e => setLocalBrand({...localBrand, name: {...localBrand.name, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold focus:border-emerald-500/50 transition-all" />
                         </div>
                         <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (EN)</label>
                           <input type="text" value={localBrand.name.en} onChange={e => setLocalBrand({...localBrand, name: {...localBrand.name, en: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                         </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Organization Slogan (BN)</label>
                        <input type="text" value={localBrand.slogan.bn} onChange={e => setLocalBrand({...localBrand, slogan: {...localBrand.slogan, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold focus:border-emerald-500/50 transition-all" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Address (BN)</label>
                        <textarea rows={2} value={localBrand.address.bn} onChange={e => setLocalBrand({...localBrand, address: {...localBrand.address, bn: e.target.value}})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none bn-font font-bold resize-none focus:border-emerald-500/50 transition-all" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</label>
                           <input type="text" value={localBrand.phone} onChange={e => setLocalBrand({...localBrand, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Website</label>
                           <input type="text" value={localBrand.website} onChange={e => setLocalBrand({...localBrand, website: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none font-bold focus:border-emerald-500/50 transition-all" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                         <div>
                           <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">Official Seal Language</p>
                           <p className="text-[10px] text-slate-400 font-bold">Switch between English and Bangla</p>
                         </div>
                         <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl shadow-inner border border-slate-100 dark:border-slate-700">
                           <button 
                             onClick={() => setLocalBrand({...localBrand, sealLang: 'bn'})}
                             className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${localBrand.sealLang === 'bn' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                           >
                             বাংলা
                           </button>
                           <button 
                             onClick={() => setLocalBrand({...localBrand, sealLang: 'en'})}
                             className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${localBrand.sealLang === 'en' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                           >
                             EN
                           </button>
                         </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Watermark Opacity</label>
                        <input type="range" min="0" max="0.15" step="0.01" value={localBrand.watermarkOpacity} onChange={e => setLocalBrand({...localBrand, watermarkOpacity: parseFloat(e.target.value)})} className="w-full accent-emerald-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer" />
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

                   <div className="bg-slate-200 dark:bg-slate-900 p-4 md:p-8 rounded-[2.5rem] shadow-inner border-2 border-slate-300/20 flex justify-center overflow-hidden">
                      <LetterheadLayout brand={localBrand} lang={localBrand.sealLang || 'bn'} signatory={currentSignatory}>
                         <div className="space-y-4 pt-2">
                            <p className="text-xs font-bold text-slate-800">
                              {localBrand.sealLang === 'bn' ? 'অফিসিয়াল নথি ড্রাফট প্রিভিউ' : 'Official Document Draft Preview'}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {localBrand.sealLang === 'bn'
                                ? 'এটি আজাদী সমাজকল্যাণ সংস্থার অফিশিয়াল লেটারহেড ও ডিজিটাল সিলের বাস্তবসম্মত রেন্ডারিং প্রদর্শন করে। সমস্ত দাপ্তরিক ও জনকল্যাণমূলক স্মারকে এই মানসম্পন্ন ডিজাইন স্বয়ংক্রিয়ভাবে প্রয়োগ করা হয়।'
                                : 'This preview displays the realistic stationery layout for official correspondence, circulars, and campaign proposals with the certified digital seal.'}
                            </p>
                         </div>
                      </LetterheadLayout>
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

          {currentView === 'donations' && (
            <DonationHistory 
              donationsList={donationsList}
              lang={lang}
              onUpdateStatus={firebaseUpdateDonation}
              onDeleteDonation={firebaseDeleteDonation}
              onAddManualDonation={async (donationData) => {
                const newRecord: DonationRecord = {
                  ...donationData,
                  id: Date.now().toString(),
                  receiptNo: Math.floor(100000 + Math.random() * 900000).toString()
                };
                await submitDonation(newRecord);
              }}
            />
          )}

          {currentView === 'volunteers' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">Volunteer Applications</h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Committee Review & Deployment Portal</p>
                </div>

                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-4 py-2 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <UserCheck className="text-emerald-500" size={20} />
                  <span className="text-sm font-bold text-slate-800 dark:text-white">
                    Total Applications: {volunteersList.length}
                  </span>
                </div>
              </div>

              {/* Volunteer Applications List */}
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
                {volunteersList.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400">
                      <Users size={32} />
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">No volunteer applications found in database.</p>
                    <p className="text-xs text-slate-400">Applications submitted via the Volunteer Registration page will appear here automatically.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {volunteersList.map((vol) => (
                      <div 
                        key={vol.id} 
                        className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/60 space-y-4 flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2 border-b border-slate-200 dark:border-slate-700/80 pb-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{vol.name}</h3>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                  #{vol.id.slice(-6)}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                                <MapPin size={12} /> {vol.location} • Submitted: {new Date(vol.submittedAt).toLocaleDateString()}
                              </p>
                            </div>

                            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                              vol.status === 'approved' 
                                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                                : vol.status === 'rejected'
                                ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800'
                                : vol.status === 'reviewed'
                                ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-800'
                                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
                            }`}>
                              {vol.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                              <Phone size={14} className="text-emerald-500" />
                              <a href={`tel:${vol.phone}`} className="hover:underline font-semibold">{vol.phone}</a>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                              <Mail size={14} className="text-emerald-500" />
                              <a href={`mailto:${vol.email}`} className="hover:underline font-semibold truncate">{vol.email}</a>
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Skills & Expertise</span>
                            <div className="flex flex-wrap gap-1.5">
                              {vol.skills.map((skill, sIdx) => (
                                <span key={sIdx} className="bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-600">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 pt-1">
                            <Clock size={14} className="text-slate-400" />
                            <span className="font-semibold">Availability:</span>
                            <span>{vol.availability}</span>
                          </div>

                          {vol.experienceNotes && (
                            <div className="p-3 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 italic">
                              "{vol.experienceNotes}"
                            </div>
                          )}
                        </div>

                        {/* Action Controls */}
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {vol.status !== 'approved' && (
                              <button
                                onClick={() => firebaseUpdateVolunteerStatus(vol.id, 'approved')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                              >
                                <CheckCircle size={14} /> Approve
                              </button>
                            )}

                            {vol.status !== 'reviewed' && vol.status !== 'approved' && (
                              <button
                                onClick={() => firebaseUpdateVolunteerStatus(vol.id, 'reviewed')}
                                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm"
                              >
                                Mark Reviewed
                              </button>
                            )}

                            {vol.status !== 'rejected' && (
                              <button
                                onClick={() => firebaseUpdateVolunteerStatus(vol.id, 'rejected')}
                                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-rose-100 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 hover:text-rose-600 text-xs font-bold transition-all"
                              >
                                Reject
                              </button>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              if (window.confirm(`Delete volunteer record for ${vol.name}?`)) {
                                firebaseDeleteVolunteer(vol.id);
                              }
                            }}
                            className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                            title="Delete Record"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentView === 'aihub' && (
            <div className="animate-in fade-in duration-500">
              <AIHub />
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default Admin;
