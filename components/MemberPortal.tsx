import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit2, 
  Trash2, 
  UserCheck, 
  UserCircle2, 
  Download, 
  Grid, 
  List, 
  Phone, 
  Mail, 
  CheckCircle, 
  X, 
  Camera, 
  ShieldCheck, 
  Award, 
  Users,
  RefreshCw,
  Tag,
  Printer,
  FileText
} from 'lucide-react';
import { Leader } from '../types';

interface MemberPortalProps {
  committeeList: Leader[];
  lang: 'en' | 'bn';
  onSaveMember: (member: Leader) => Promise<void>;
  onDeleteMember: (id: string) => Promise<void>;
}

export const MemberPortal: React.FC<MemberPortalProps> = ({
  committeeList,
  lang,
  onSaveMember,
  onDeleteMember,
}) => {
  // State for search and filter controls
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rank' | 'name'>('rank');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Leader | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Statistics
  const stats = useMemo(() => {
    const total = committeeList.length;
    const executive = committeeList.filter(m => (m.category || 'executive') === 'executive').length;
    const advisory = committeeList.filter(m => m.category === 'advisory').length;
    const generalOrLife = committeeList.filter(m => m.category === 'general' || m.category === 'life').length;
    const active = committeeList.filter(m => (m.status || 'active') === 'active').length;
    return { total, executive, advisory, generalOrLife, active };
  }, [committeeList]);

  // Filter & Search Logic
  const filteredMembers = useMemo(() => {
    return committeeList.filter((member) => {
      // Search term matching (BN name, EN name, BN position, EN position, phone, email)
      const matchesSearch = 
        !searchTerm ||
        (member.name?.en || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.name?.bn || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.position?.en || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.position?.bn || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.phone || '').includes(searchTerm) ||
        (member.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(member.rank).includes(searchTerm);

      // Category match
      const memberCategory = member.category || 'executive';
      const matchesCategory = categoryFilter === 'all' || memberCategory === categoryFilter;

      // Status match
      const memberStatus = member.status || 'active';
      const matchesStatus = statusFilter === 'all' || memberStatus === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    }).sort((a, b) => {
      if (sortBy === 'rank') {
        return (a.rank || 0) - (b.rank || 0);
      } else {
        const nameA = (lang === 'bn' ? a.name.bn : a.name.en) || '';
        const nameB = (lang === 'bn' ? b.name.bn : b.name.en) || '';
        return nameA.localeCompare(nameB);
      }
    });
  }, [committeeList, searchTerm, categoryFilter, statusFilter, sortBy, lang]);

  // Open modal for editing or new member
  const handleOpenModal = (member?: Leader) => {
    if (member) {
      setEditingMember({ ...member });
    } else {
      setEditingMember({
        id: Date.now().toString(),
        name: { en: '', bn: '' },
        position: { en: '', bn: '' },
        rank: committeeList.length + 1,
        category: 'executive',
        status: 'active',
        phone: '',
        email: ''
      });
    }
    setIsModalOpen(true);
  };

  // Image Upload handler inside modal
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingMember) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingMember({ ...editingMember, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Member
  const handleSave = async () => {
    if (!editingMember) return;
    if (!editingMember.name.en && !editingMember.name.bn) {
      alert(lang === 'bn' ? 'সদস্যের নাম প্রদান করুন' : 'Please provide a member name');
      return;
    }
    try {
      setIsSaving(true);
      await onSaveMember(editingMember);
      setIsModalOpen(false);
      setEditingMember(null);
    } catch (err) {
      console.error(err);
      alert('Failed to save member record.');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Member
  const handleDelete = async (id: string) => {
    if (window.confirm(lang === 'bn' ? 'আপনি কি নিশ্চিত এই সদস্যের রেকর্ডটি মুছে ফেলতে চান?' : 'Are you sure you want to delete this member record?')) {
      await onDeleteMember(id);
    }
  };

  // Quick toggle status
  const handleToggleStatus = async (member: Leader) => {
    const newStatus = (member.status || 'active') === 'active' ? 'inactive' : 'active';
    await onSaveMember({ ...member, status: newStatus });
  };

  // Export Member Directory CSV
  const handleExportCSV = () => {
    const headers = ['Rank', 'Name (EN)', 'Name (BN)', 'Position (EN)', 'Position (BN)', 'Category', 'Status', 'Phone', 'Email'];
    const rows = filteredMembers.map(m => [
      m.rank,
      `"${m.name.en.replace(/"/g, '""')}"`,
      `"${m.name.bn.replace(/"/g, '""')}"`,
      `"${m.position.en.replace(/"/g, '""')}"`,
      `"${m.position.bn.replace(/"/g, '""')}"`,
      m.category || 'executive',
      m.status || 'active',
      m.phone || '',
      m.email || ''
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Azadi_Member_Directory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Member Directory as Printable PDF Report
  const handleExportPDF = () => {
    const reportWindow = window.open('', '_blank');
    if (!reportWindow) return;

    const dateStr = new Date().toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Azadi Welfare - Member Directory Report</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Inter:wght@400;600;700;800&display=swap');
            body { font-family: 'Inter', 'Hind Siliguri', sans-serif; padding: 32px; color: #1e293b; background: #fff; line-height: 1.5; }
            .header { text-align: center; border-bottom: 2px solid #059669; padding-bottom: 16px; margin-bottom: 20px; }
            .org-title { font-size: 22px; font-weight: 800; color: #047857; margin: 0; }
            .org-subtitle { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }
            .report-title { font-size: 15px; font-weight: 800; margin-top: 10px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; }
            .meta { display: flex; justify-content: space-between; font-size: 11px; color: #475569; margin-bottom: 20px; font-weight: 600; }
            .stats-bar { display: flex; gap: 12px; margin-bottom: 20px; }
            .stat-box { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; text-align: center; background: #f8fafc; }
            .stat-num { font-size: 18px; font-weight: 800; color: #047857; }
            .stat-lbl { font-size: 9px; color: #64748b; font-weight: 700; text-transform: uppercase; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px; }
            th { background: #047857; color: #fff; text-align: left; padding: 8px 10px; font-weight: 700; text-transform: uppercase; font-size: 10px; }
            td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
            tr:nth-child(even) { background: #f8fafc; }
            .badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 9px; font-weight: 700; text-transform: uppercase; }
            .active { background: #d1fae5; color: #065f46; }
            .inactive { background: #fee2e2; color: #991b1b; }
            .footer { margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 12px; display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; }
            @media print {
              body { padding: 0; }
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom: 20px; text-align: right;">
            <button onclick="window.print()" style="background: #047857; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 12px;">
              🖨️ Print or Save PDF
            </button>
          </div>
          <div class="header">
            <h1 class="org-title">${lang === 'bn' ? 'আজাদী সমাজ কল্যাণ সংস্থা' : 'Azadi Social Welfare Organization'}</h1>
            <div class="org-subtitle">${lang === 'bn' ? 'শিক্ষা • ঐক্য • সেবা • শান্তি • খেলাধুলা | প্রতিষ্ঠাতা: ১৯৮৮' : 'Education • Unity • Service • Peace • Sports | Estd. 1988'}</div>
            <div class="report-title">${lang === 'bn' ? 'অফিসিয়াল সদস্য নির্দেশিকা ও পরিচিতি রিপোর্ট' : 'Official Member Directory & Personnel Report'}</div>
          </div>
          <div class="meta">
            <div><strong>${lang === 'bn' ? 'রিপোর্ট তারিখ:' : 'Report Date:'}</strong> ${dateStr}</div>
            <div><strong>${lang === 'bn' ? 'মোট নিবন্ধিত সদস্য:' : 'Filtered Records:'}</strong> ${filteredMembers.length}</div>
          </div>
          <div class="stats-bar">
            <div class="stat-box"><div class="stat-num">${stats.total}</div><div class="stat-lbl">${lang === 'bn' ? 'মোট সদস্য' : 'Total Members'}</div></div>
            <div class="stat-box"><div class="stat-num">${stats.executive}</div><div class="stat-lbl">${lang === 'bn' ? 'কার্যনির্বাহী' : 'Executive'}</div></div>
            <div class="stat-box"><div class="stat-num">${stats.advisory}</div><div class="stat-lbl">${lang === 'bn' ? 'উপদেষ্টা' : 'Advisory'}</div></div>
            <div class="stat-box"><div class="stat-num">${stats.active}</div><div class="stat-lbl">${lang === 'bn' ? 'সক্রিয় কর্মকর্তা' : 'Active Members'}</div></div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>${lang === 'bn' ? 'নাম' : 'Name'}</th>
                <th>${lang === 'bn' ? 'পদবী' : 'Position'}</th>
                <th>${lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}</th>
                <th>${lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</th>
                <th>${lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredMembers.map((m, idx) => `
                <tr>
                  <td>${m.rank || idx + 1}</td>
                  <td><strong>${lang === 'bn' ? m.name.bn || m.name.en : m.name.en || m.name.bn}</strong></td>
                  <td>${lang === 'bn' ? m.position.bn || m.position.en : m.position.en || m.position.bn}</td>
                  <td style="text-transform: capitalize;">${m.category || 'Executive'}</td>
                  <td>${m.phone || 'N/A'}${m.email ? '<br/><span style="color:#64748b; font-size:9px;">' + m.email + '</span>' : ''}</td>
                  <td><span class="badge ${m.status === 'inactive' ? 'inactive' : 'active'}">${m.status || 'active'}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="footer">
            <div>Azadi Social Welfare Organization • Committee Portal</div>
            <div>Generated PDF Report • Official Document</div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `;

    reportWindow.document.write(htmlContent);
    reportWindow.document.close();
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500 leading-relaxed">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-widest mb-1">
            <ShieldCheck size={18} />
            <span>Official Committee Registry</span>
          </div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">
            {lang === 'bn' ? 'সদস্য পোর্টাল ও রেকর্ড ব্যবস্থাপনা' : 'Member Portal & Directory'}
          </h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            {lang === 'bn' ? 'কমিটি সদস্য ও নিবন্ধিত কর্মকর্তাদের অনুসন্ধান ও নিয়ন্ত্রণ' : 'Search, filter, manage, and verify organization committee members'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
            title="Export Directory as CSV"
          >
            <Download size={15} />
            <span>{lang === 'bn' ? 'CSV এক্সপোর্ট' : 'Export CSV'}</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
            title="Export Directory as PDF Report"
          >
            <Printer size={15} className="text-emerald-500" />
            <span>{lang === 'bn' ? 'PDF রিপোর্ট' : 'Export PDF'}</span>
          </button>

          <button
            onClick={() => handleOpenModal()}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-2"
          >
            <Plus size={16} />
            <span>{lang === 'bn' ? 'নতুন সদস্য' : 'Add Member'}</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Widgets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black">
            <Users size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'মোট সদস্য' : 'Total Members'}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{stats.total}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black">
            <Award size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'কার্যনির্বাহী' : 'Executive Officers'}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{stats.executive}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-black">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'উপদেষ্টা মণ্ডলী' : 'Advisory Board'}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{stats.advisory}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-black">
            <UserCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'সক্রিয় স্থিতি' : 'Active Status'}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{stats.active}</p>
          </div>
        </div>
      </div>

      {/* Toolbar: Search, Category Filters, Sort, View Toggle */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          
          {/* Real-Time Search Bar */}
          <div className="relative flex-grow max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'bn' ? 'নাম, পদবী, মোবাইল বা র‍্যাঙ্ক দিয়ে খুঁজুন...' : 'Search by name, position, phone, or rank...'}
              className="w-full pl-11 pr-10 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs md:text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-emerald-500 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Controls Right */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Sort Select */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{lang === 'bn' ? 'ক্রম:' : 'Sort:'}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rank' | 'name')}
                className="px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="rank">{lang === 'bn' ? 'র‍্যাঙ্ক অনুযায়ী (১, ২...)' : 'By Rank (1, 2...)'}</option>
                <option value="name">{lang === 'bn' ? 'নামের বর্ণানুক্রমিক' : 'Alphabetical Name'}</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                title="Grid Cards View"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                title="Table View"
              >
                <List size={16} />
              </button>
            </div>

          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider py-1.5 flex items-center gap-1">
            <Filter size={12} /> Filter Category:
          </span>
          {[
            { id: 'all', labelEn: 'All Categories', labelBn: 'সকল ক্যাটাগরি' },
            { id: 'executive', labelEn: 'Executive Council', labelBn: 'কার্যনির্বাহী পরিষদ' },
            { id: 'advisory', labelEn: 'Advisory Board', labelBn: 'উপদেষ্টা পরিষদ' },
            { id: 'general', labelEn: 'General Members', labelBn: 'সাধারণ সদস্য' },
            { id: 'life', labelEn: 'Life Members', labelBn: 'আজীবন সদস্য' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                categoryFilter === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          ))}

          <span className="ml-auto text-xs font-bold text-slate-400 self-center">
            Showing <strong className="text-slate-800 dark:text-white">{filteredMembers.length}</strong> of {committeeList.length} members
          </span>
        </div>
      </div>

      {/* Main Content Render: Grid or Table */}
      {filteredMembers.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-16 rounded-3xl border border-slate-100 dark:border-slate-800 text-center space-y-4">
          <UserCircle2 size={48} className="mx-auto text-slate-300 dark:text-slate-700" />
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">
            {lang === 'bn' ? 'কোনো সদস্য পাওয়া যায়নি' : 'No members match your criteria'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'bn' ? 'অনুসন্ধানের কীওয়ার্ড বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।' : 'Try clearing your search query or selecting a different category filter.'}
          </p>
          <button
            onClick={() => { setSearchTerm(''); setCategoryFilter('all'); setStatusFilter('all'); }}
            className="px-4 py-2 bg-emerald-500/10 text-emerald-600 font-bold text-xs rounded-xl hover:bg-emerald-500/20 transition-all inline-flex items-center gap-1.5"
          >
            <RefreshCw size={14} /> Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all group relative flex flex-col justify-between"
            >
              <div>
                {/* Header Row: Rank Badge & Status */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black bg-emerald-500 text-white px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Rank #{member.rank}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      (member.status || 'active') === 'active'
                        ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                    }`}>
                      {member.status || 'active'}
                    </span>
                    <button
                      onClick={() => handleToggleStatus(member)}
                      className="text-[10px] font-bold text-slate-400 hover:text-emerald-500 underline"
                      title="Click to toggle active status"
                    >
                      Toggle
                    </button>
                  </div>
                </div>

                {/* Main Profile Info */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 shadow-inner">
                    {member.image ? (
                      <img src={member.image} alt={member.name.en} className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 size={36} className="m-auto h-full text-slate-300" />
                    )}
                  </div>

                  <div className="min-w-0 flex-grow">
                    <h4 className="font-black text-slate-900 dark:text-white text-base truncate bn-font">
                      {lang === 'bn' ? (member.name.bn || member.name.en) : (member.name.en || member.name.bn)}
                    </h4>
                    {member.name.en && member.name.bn && (
                      <p className="text-[11px] font-semibold text-slate-400 truncate">
                        {lang === 'bn' ? member.name.en : member.name.bn}
                      </p>
                    )}
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1 uppercase tracking-tight truncate bn-font">
                      {lang === 'bn' ? (member.position.bn || member.position.en) : (member.position.en || member.position.bn)}
                    </p>
                  </div>
                </div>

                {/* Category Chip */}
                <div className="flex items-center gap-2 mb-4 text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl">
                  <Tag size={12} className="text-emerald-500" />
                  <span className="capitalize">{member.category || 'Executive Council'}</span>
                </div>

                {/* Optional Contact Meta */}
                {(member.phone || member.email) && (
                  <div className="space-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80 pt-3 mb-4">
                    {member.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={12} className="text-emerald-500" />
                        <span>{member.phone}</span>
                      </div>
                    )}
                    {member.email && (
                      <div className="flex items-center gap-2">
                        <Mail size={12} className="text-emerald-500" />
                        <span className="truncate">{member.email}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Card Actions */}
              <div className="flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800 pt-3 mt-2">
                <button
                  onClick={() => handleOpenModal(member)}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white text-slate-600 dark:text-slate-300 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                  title="Delete Member"
                >
                  <Trash2 size={16} />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="p-5">Rank</th>
                  <th className="p-5">Member Name</th>
                  <th className="p-5">Official Position</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Contact Info</th>
                  <th className="p-5 text-center">Status</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="p-5 font-black text-xs text-slate-500">#{member.rank}</td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
                          {member.image ? (
                            <img src={member.image} className="w-full h-full object-cover" />
                          ) : (
                            <UserCircle2 size={24} className="m-auto h-full text-slate-300" />
                          )}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 dark:text-white text-xs md:text-sm bn-font">
                            {member.name.bn || member.name.en}
                          </p>
                          <p className="text-[10px] text-slate-400 font-semibold">{member.name.en}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bn-font">
                      {member.position.bn || member.position.en}
                    </td>
                    <td className="p-5 text-xs font-medium text-slate-500 capitalize">
                      {member.category || 'executive'}
                    </td>
                    <td className="p-5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {member.phone || member.email || '—'}
                    </td>
                    <td className="p-5 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        (member.status || 'active') === 'active'
                          ? 'bg-emerald-500/10 text-emerald-600'
                          : 'bg-amber-500/10 text-amber-600'
                      }`}>
                        {member.status || 'active'}
                      </span>
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(member)}
                          className="p-2 text-slate-400 hover:text-emerald-500 rounded-lg bg-slate-100 dark:bg-slate-800 transition-all"
                          title="Edit Member"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(member.id)}
                          className="p-2 text-slate-400 hover:text-rose-500 rounded-lg bg-slate-100 dark:bg-slate-800 transition-all"
                          title="Delete Member"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Member Provision / Edit Modal */}
      {isModalOpen && editingMember && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-200 dark:border-slate-800">
            
            <div className="px-10 py-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tighter uppercase">
                {committeeList.find(m => m.id === editingMember.id) ? 'Modify Member Profile' : 'Register New Member'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 transition-all">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-10 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col sm:flex-row gap-8">
                
                {/* Image Upload */}
                <div className="space-y-4 shrink-0">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Member Photo</label>
                  <div 
                    className="w-36 h-36 rounded-[2rem] bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 relative overflow-hidden group cursor-pointer"
                    onClick={() => document.getElementById('portal-member-img-upload')?.click()}
                  >
                    {editingMember.image ? (
                      <img src={editingMember.image} className="w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-300"><Camera size={36} /></div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Camera className="text-white" size={28} />
                    </div>
                    <input id="portal-member-img-upload" type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </div>
                  <p className="text-[10px] font-bold text-center text-slate-400 italic">Click to upload avatar</p>
                </div>

                {/* Form Fields */}
                <div className="flex-grow space-y-4">
                  
                  {/* Name BN / EN */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (Bangla)</label>
                      <input 
                        type="text" 
                        value={editingMember.name.bn} 
                        onChange={e => setEditingMember({...editingMember, name: {...editingMember.name, bn: e.target.value}})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 bn-font outline-none focus:border-emerald-500 font-bold" 
                        placeholder="সদস্যের নাম লিখুন" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name (English)</label>
                      <input 
                        type="text" 
                        value={editingMember.name.en} 
                        onChange={e => setEditingMember({...editingMember, name: {...editingMember.name, en: e.target.value}})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-emerald-500 font-bold" 
                        placeholder="Enter Member Name" 
                      />
                    </div>
                  </div>

                  {/* Position BN / EN */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Position (Bangla)</label>
                      <input 
                        type="text" 
                        value={editingMember.position.bn} 
                        onChange={e => setEditingMember({...editingMember, position: {...editingMember.position, bn: e.target.value}})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 bn-font outline-none focus:border-emerald-500 font-bold" 
                        placeholder="যেমন: সভাপতি / সদস্য" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Position (English)</label>
                      <input 
                        type="text" 
                        value={editingMember.position.en} 
                        onChange={e => setEditingMember({...editingMember, position: {...editingMember.position, en: e.target.value}})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-emerald-500 font-bold" 
                        placeholder="e.g. President / Member" 
                      />
                    </div>
                  </div>

                  {/* Category & Status */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Committee Category</label>
                      <select 
                        value={editingMember.category || 'executive'} 
                        onChange={e => setEditingMember({...editingMember, category: e.target.value as any})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-emerald-500 font-bold"
                      >
                        <option value="executive">Executive Council (কার্যনির্বাহী)</option>
                        <option value="advisory">Advisory Board (উপদেষ্টা)</option>
                        <option value="general">General Member (সাধারণ)</option>
                        <option value="life">Life Member (আজীবন)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account Status</label>
                      <select 
                        value={editingMember.status || 'active'} 
                        onChange={e => setEditingMember({...editingMember, status: e.target.value as any})}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-emerald-500 font-bold"
                      >
                        <option value="active">Active (সক্রিয়)</option>
                        <option value="inactive">Inactive / Senior (নিষ্ক্রিয় / প্রবীণ)</option>
                        <option value="honorary">Honorary (সম্মানিত)</option>
                      </select>
                    </div>
                  </div>

                  {/* Rank, Phone, Email */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank (Order)</label>
                      <input 
                        type="number" 
                        value={editingMember.rank} 
                        onChange={e => setEditingMember({...editingMember, rank: parseInt(e.target.value) || 1})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile Phone</label>
                      <input 
                        type="text" 
                        value={editingMember.phone || ''} 
                        onChange={e => setEditingMember({...editingMember, phone: e.target.value})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold" 
                        placeholder="+880..." 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" 
                        value={editingMember.email || ''} 
                        onChange={e => setEditingMember({...editingMember, email: e.target.value})} 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold" 
                        placeholder="member@azadi.org" 
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div className="px-10 py-6 bg-slate-50 dark:bg-slate-800/50 flex gap-4 border-t border-slate-100 dark:border-slate-800">
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="flex-1 py-4 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-black rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all text-xs"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave} 
                disabled={isSaving}
                className="flex-2 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 text-xs"
              >
                <CheckCircle size={18} /> {isSaving ? 'Saving...' : 'Save Member Record'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default MemberPortal;
