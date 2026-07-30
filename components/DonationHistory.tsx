import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Wallet, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  TrendingUp, 
  Receipt, 
  FileText, 
  Calendar, 
  Phone, 
  Hash, 
  Tag, 
  Trash2, 
  Eye, 
  X, 
  RefreshCw, 
  ShieldCheck, 
  ArrowUpRight, 
  DollarSign, 
  PieChart, 
  Check, 
  AlertCircle,
  Printer,
  Sparkles
} from 'lucide-react';
import { DonationRecord } from '../types';

interface DonationHistoryProps {
  donationsList: DonationRecord[];
  lang: 'en' | 'bn';
  onUpdateStatus: (id: string, status: 'approved' | 'rejected' | 'pending') => Promise<void>;
  onDeleteDonation: (id: string) => Promise<void>;
  onAddManualDonation?: (donation: Omit<DonationRecord, 'id' | 'receiptNo'>) => Promise<void>;
}

export const DonationHistory: React.FC<DonationHistoryProps> = ({
  donationsList,
  lang,
  onUpdateStatus,
  onDeleteDonation,
  onAddManualDonation,
}) => {
  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'pending' | 'rejected'>('all');
  const [purposeFilter, setPurposeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'amount-high' | 'amount-low'>('newest');
  
  // Modal States
  const [selectedReceipt, setSelectedReceipt] = useState<DonationRecord | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State for Manual Donation Entry
  const [newDonation, setNewDonation] = useState({
    name: '',
    phone: '',
    amount: '',
    purpose: 'General Welfare (সাধারণ অনুদান)',
    txId: '',
    paymentMethod: 'bKash',
    status: 'approved' as 'approved' | 'pending' | 'rejected',
    date: new Date().toISOString().slice(0, 10),
    note: ''
  });

  // Calculate Summary Metrics
  const metrics = useMemo(() => {
    const totalTransactions = donationsList.length;
    const approvedList = donationsList.filter(d => d.status === 'approved');
    const pendingList = donationsList.filter(d => d.status === 'pending');
    const rejectedList = donationsList.filter(d => d.status === 'rejected');

    const totalFundsRaised = approvedList.reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);
    const pendingFunds = pendingList.reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);
    const avgDonation = approvedList.length > 0 ? Math.round(totalFundsRaised / approvedList.length) : 0;

    // Category breakdown
    const purposeMap: Record<string, number> = {};
    approvedList.forEach(d => {
      const p = d.purpose || 'General Welfare';
      purposeMap[p] = (purposeMap[p] || 0) + (parseFloat(d.amount) || 0);
    });

    const purposeBreakdown = Object.entries(purposeMap).map(([purpose, amount]) => ({
      purpose,
      amount,
      percentage: totalFundsRaised > 0 ? Math.round((amount / totalFundsRaised) * 100) : 0
    })).sort((a, b) => b.amount - a.amount);

    return {
      totalTransactions,
      approvedCount: approvedList.length,
      pendingCount: pendingList.length,
      rejectedCount: rejectedList.length,
      totalFundsRaised,
      pendingFunds,
      avgDonation,
      purposeBreakdown
    };
  }, [donationsList]);

  // Extract unique purposes for filter dropdown
  const uniquePurposes = useMemo(() => {
    const set = new Set<string>();
    donationsList.forEach(d => { if (d.purpose) set.add(d.purpose); });
    return Array.from(set);
  }, [donationsList]);

  // Filtered & Sorted Transactions
  const filteredDonations = useMemo(() => {
    return donationsList
      .filter(d => {
        // Search term
        const query = searchTerm.toLowerCase().trim();
        const matchesSearch = !query ||
          (d.name || '').toLowerCase().includes(query) ||
          (d.phone || '').includes(query) ||
          (d.txId || '').toLowerCase().includes(query) ||
          (d.receiptNo || '').toLowerCase().includes(query) ||
          (d.purpose || '').toLowerCase().includes(query) ||
          (d.amount || '').includes(query);

        // Status filter
        const matchesStatus = statusFilter === 'all' || d.status === statusFilter;

        // Purpose filter
        const matchesPurpose = purposeFilter === 'all' || d.purpose === purposeFilter;

        return matchesSearch && matchesStatus && matchesPurpose;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return (b.date || '').localeCompare(a.date || '') || b.id.localeCompare(a.id);
        } else if (sortBy === 'oldest') {
          return (a.date || '').localeCompare(b.date || '') || a.id.localeCompare(b.id);
        } else if (sortBy === 'amount-high') {
          return (parseFloat(b.amount) || 0) - (parseFloat(a.amount) || 0);
        } else if (sortBy === 'amount-low') {
          return (parseFloat(a.amount) || 0) - (parseFloat(b.amount) || 0);
        }
        return 0;
      });
  }, [donationsList, searchTerm, statusFilter, purposeFilter, sortBy]);

  // Export CSV Handler
  const handleExportCSV = () => {
    const headers = ['Receipt No', 'Date', 'Donor Name', 'Phone', 'Amount (BDT)', 'Purpose', 'Payment Method / TXID', 'Status'];
    const rows = filteredDonations.map(d => [
      d.receiptNo || d.id,
      d.date,
      `"${(d.name || '').replace(/"/g, '""')}"`,
      `"${d.phone || ''}"`,
      d.amount || '0',
      `"${(d.purpose || '').replace(/"/g, '""')}"`,
      `"${d.paymentMethod ? d.paymentMethod + ' - ' : ''}${d.txId || ''}"`,
      d.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Azadi_Donation_History_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Donation Records as Printable PDF Financial Ledger
  const handleExportPDF = () => {
    const reportWindow = window.open('', '_blank');
    if (!reportWindow) return;

    const dateStr = new Date().toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const totalFilteredAmount = filteredDonations
      .filter(d => d.status === 'approved')
      .reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Azadi Welfare - Donation Ledger Report</title>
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
            .approved { background: #d1fae5; color: #065f46; }
            .pending { background: #fef3c7; color: #92400e; }
            .rejected { background: #fee2e2; color: #991b1b; }
            .amount { font-weight: 800; color: #047857; text-align: right; }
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
            <div class="report-title">${lang === 'bn' ? 'অফিসিয়াল অনুদান হিসাব ও তহবিল অডিট রিপোর্ট' : 'Official Donation Ledger & Financial Audit Report'}</div>
          </div>
          <div class="meta">
            <div><strong>${lang === 'bn' ? 'রিপোর্ট তারিখ:' : 'Report Date:'}</strong> ${dateStr}</div>
            <div><strong>${lang === 'bn' ? 'মোট লেনদেন:' : 'Transactions:'}</strong> ${filteredDonations.length}</div>
          </div>
          <div class="stats-bar">
            <div class="stat-box"><div class="stat-num">৳${totalFilteredAmount.toLocaleString()}</div><div class="stat-lbl">${lang === 'bn' ? 'অনুমোদিত মোট তহবিল' : 'Approved Total'}</div></div>
            <div class="stat-box"><div class="stat-num">${filteredDonations.filter(d => d.status === 'approved').length}</div><div class="stat-lbl">${lang === 'bn' ? 'অনুমোদিত লেনদেন' : 'Approved Count'}</div></div>
            <div class="stat-box"><div class="stat-num">${filteredDonations.filter(d => d.status === 'pending').length}</div><div class="stat-lbl">${lang === 'bn' ? 'অপেক্ষমাণ লেনদেন' : 'Pending Verification'}</div></div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Receipt #</th>
                <th>${lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                <th>${lang === 'bn' ? 'দাতার নাম' : 'Donor Name'}</th>
                <th>${lang === 'bn' ? 'উদ্দেশ্য' : 'Purpose'}</th>
                <th>${lang === 'bn' ? 'মেথড / TXID' : 'Method / TXID'}</th>
                <th>${lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}</th>
                <th style="text-align: right;">${lang === 'bn' ? 'পরিমাণ (৳)' : 'Amount (BDT)'}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredDonations.map((d) => `
                <tr>
                  <td><strong>#${d.receiptNo || d.id.slice(-6)}</strong></td>
                  <td>${d.date || 'N/A'}</td>
                  <td><strong>${d.name || 'Anonymous'}</strong><br/><span style="color:#64748b; font-size:9px;">${d.phone || ''}</span></td>
                  <td>${d.purpose || 'General Welfare'}</td>
                  <td>${d.paymentMethod ? d.paymentMethod + ' - ' : ''}${d.txId || 'N/A'}</td>
                  <td><span class="badge ${d.status}">${d.status}</span></td>
                  <td class="amount">৳${parseFloat(d.amount || '0').toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr style="background: #f1f5f9; font-weight: 800;">
                <td colspan="6" style="text-align: right; padding: 10px;">${lang === 'bn' ? 'অনুমোদিত মোট অনুদান (টাকা):' : 'Total Approved Funds:'}</td>
                <td class="amount" style="font-size: 13px; padding: 10px;">৳${totalFilteredAmount.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
          <div class="footer">
            <div>Azadi Social Welfare Organization • Financial Transparency Portal</div>
            <div>Generated PDF Report • Official Audit Record</div>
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

  // Submit Manual Entry
  const handleCreateManualDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDonation.name || !newDonation.amount) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে দাতার নাম ও অনুদানের পরিমাণ লিখুন।' : 'Please enter donor name and amount.');
      return;
    }
    try {
      setIsSubmitting(true);
      if (onAddManualDonation) {
        await onAddManualDonation({
          name: newDonation.name,
          phone: newDonation.phone || 'N/A',
          amount: newDonation.amount,
          purpose: newDonation.purpose,
          txId: newDonation.txId || `CASH-${Date.now().toString().slice(-6)}`,
          date: newDonation.date,
          status: newDonation.status,
          paymentMethod: newDonation.paymentMethod,
          note: newDonation.note
        });
      }
      setIsAddModalOpen(false);
      setNewDonation({
        name: '',
        phone: '',
        amount: '',
        purpose: 'General Welfare (সাধারণ অনুদান)',
        txId: '',
        paymentMethod: 'bKash',
        status: 'approved',
        date: new Date().toISOString().slice(0, 10),
        note: ''
      });
    } catch (err) {
      console.error(err);
      alert('Failed to log donation record.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500 leading-relaxed">
      
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-widest mb-1">
            <Heart size={18} className="fill-emerald-500/20" />
            <span>Financial Transparency & Audit Ledger</span>
          </div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter">
            {lang === 'bn' ? 'অনুদান ইতিহাস ও আর্থিক বিবরণী' : 'Donation History & Ledger'}
          </h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            {lang === 'bn' ? 'সংগঠনের সকল অনুদান লেনদেন, যাচাইকরণ ও ফান্ড সামারি' : 'Complete record of community contributions, verification status, and fund summary'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
            title="Export CSV Audit File"
          >
            <Download size={15} />
            <span>{lang === 'bn' ? 'CSV এক্সপোর্ট' : 'Export Audit CSV'}</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
            title="Export PDF Financial Ledger"
          >
            <Printer size={15} className="text-emerald-500" />
            <span>{lang === 'bn' ? 'PDF অডিট রিপোর্ট' : 'Export PDF'}</span>
          </button>

          {onAddManualDonation && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-2"
            >
              <Plus size={16} />
              <span>{lang === 'bn' ? 'ম্যানুয়াল অনুদান' : 'Log Donation'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Funds Raised */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute right-4 top-4 w-12 h-12 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
            <Wallet size={24} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
            {lang === 'bn' ? 'মোট সংগৃহীত তহবিল (অনুমোদিত)' : 'Total Funds Raised (Approved)'}
          </p>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
            ৳{metrics.totalFundsRaised.toLocaleString()}
          </p>
          <p className="text-xs font-bold text-slate-400 mt-2 flex items-center gap-1">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span>{metrics.approvedCount} verified transactions</span>
          </p>
        </div>

        {/* Pending Verification */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute right-4 top-4 w-12 h-12 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
            <Clock size={24} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
            {lang === 'bn' ? 'অপেক্ষমাণ অনুদান (যাচাইযোগ্য)' : 'Pending Verification'}
          </p>
          <p className="text-3xl font-black text-amber-500 tracking-tight">
            ৳{metrics.pendingFunds.toLocaleString()}
          </p>
          <p className="text-xs font-bold text-slate-400 mt-2 flex items-center gap-1">
            <AlertCircle size={14} className="text-amber-500" />
            <span>{metrics.pendingCount} pending reviews</span>
          </p>
        </div>

        {/* Total Submissions */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute right-4 top-4 w-12 h-12 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
            <FileText size={24} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
            {lang === 'bn' ? 'মোট আবেদন সংখ্যা' : 'Total Submissions'}
          </p>
          <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {metrics.totalTransactions}
          </p>
          <div className="flex gap-2 text-[10px] font-bold text-slate-400 mt-2">
            <span className="text-emerald-600">{metrics.approvedCount} Appr.</span> • 
            <span className="text-amber-500">{metrics.pendingCount} Pend.</span> • 
            <span className="text-rose-500">{metrics.rejectedCount} Rej.</span>
          </div>
        </div>

        {/* Average Contribution */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute right-4 top-4 w-12 h-12 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
            <TrendingUp size={24} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
            {lang === 'bn' ? 'গড় অনুদানের পরিমাণ' : 'Avg. Donor Contribution'}
          </p>
          <p className="text-3xl font-black text-purple-600 dark:text-purple-400 tracking-tight">
            ৳{metrics.avgDonation.toLocaleString()}
          </p>
          <p className="text-xs font-bold text-slate-400 mt-2">
            Per verified supporter
          </p>
        </div>

      </div>

      {/* Purpose / Campaign Breakdown Visualizer */}
      {metrics.purposeBreakdown.length > 0 && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieChart size={18} className="text-emerald-500" />
              <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">
                {lang === 'bn' ? 'খাত অনুযায়ী অনুদান বিভাজন' : 'Fund Allocation by Campaign / Purpose'}
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-400">Approved Allocation</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.purposeBreakdown.map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-800 dark:text-slate-200 truncate pr-2">{item.purpose}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 shrink-0">৳{item.amount.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div className="text-[10px] text-right font-black text-slate-400">
                  {item.percentage}% of raised funds
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toolbar: Search, Filters, Sort */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          
          {/* Search Bar */}
          <div className="relative flex-grow max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'bn' ? 'দাতার নাম, মোবাইল, রসিদ নং বা TXID দিয়ে খুঁজুন...' : 'Search by donor name, phone, TXID, or receipt #...'}
              className="w-full pl-11 pr-10 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs md:text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-emerald-500 transition-all"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort & Purpose Filter Right */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Purpose Select */}
            {uniquePurposes.length > 0 && (
              <select
                value={purposeFilter}
                onChange={(e) => setPurposeFilter(e.target.value)}
                className="px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="all">{lang === 'bn' ? 'সকল খাত (All Purposes)' : 'All Purposes'}</option>
                {uniquePurposes.map((p, idx) => (
                  <option key={idx} value={p}>{p}</option>
                ))}
              </select>
            )}

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="newest">{lang === 'bn' ? 'সর্বশেষ প্রথম (Newest)' : 'Newest First'}</option>
              <option value="oldest">{lang === 'bn' ? 'পুরাতন প্রথম (Oldest)' : 'Oldest First'}</option>
              <option value="amount-high">{lang === 'bn' ? 'সর্বোচ্চ অনুদান (Highest Amount)' : 'Highest Amount'}</option>
              <option value="amount-low">{lang === 'bn' ? 'সর্বনিম্ন অনুদান (Lowest Amount)' : 'Lowest Amount'}</option>
            </select>

          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {[
            { id: 'all', labelEn: `All Submissions (${donationsList.length})`, labelBn: `সকল (${donationsList.length})` },
            { id: 'approved', labelEn: `Approved (${metrics.approvedCount})`, labelBn: `অনুমোদিত (${metrics.approvedCount})` },
            { id: 'pending', labelEn: `Pending (${metrics.pendingCount})`, labelBn: `অপেক্ষমাণ (${metrics.pendingCount})` },
            { id: 'rejected', labelEn: `Rejected (${metrics.rejectedCount})`, labelBn: `বাতিল (${metrics.rejectedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? tab.labelBn : tab.labelEn}
            </button>
          ))}

          <span className="ml-auto text-xs font-bold text-slate-400 self-center">
            Showing <strong className="text-slate-800 dark:text-white">{filteredDonations.length}</strong> records
          </span>
        </div>
      </div>

      {/* Ledger Table Section */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/50">
                <th className="p-6">Date & Receipt</th>
                <th className="p-6">Donor Info</th>
                <th className="p-6">Payment Method / TXID</th>
                <th className="p-6">Purpose / Cause</th>
                <th className="p-6">Amount (BDT)</th>
                <th className="p-6 text-center">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <Receipt size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-3" />
                    <p className="text-base font-bold text-slate-700 dark:text-slate-300">
                      {lang === 'bn' ? 'কোনো অনুদান রেকর্ড পাওয়া যায়নি' : 'No donation records match your filter criteria'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {lang === 'bn' ? 'ফিল্টার বা সার্চ ফিল্ড পরিবর্তন করে চেষ্টা করুন।' : 'Try resetting your search term or status selection.'}
                    </p>
                    <button
                      onClick={() => { setSearchTerm(''); setStatusFilter('all'); setPurposeFilter('all'); }}
                      className="mt-4 px-4 py-2 bg-emerald-500/10 text-emerald-600 font-bold text-xs rounded-xl hover:bg-emerald-500/20 transition-all inline-flex items-center gap-1.5"
                    >
                      <RefreshCw size={14} /> Clear Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredDonations.map((donation) => (
                  <tr key={donation.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    
                    {/* Date & Receipt */}
                    <td className="p-6">
                      <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Calendar size={12} className="text-emerald-500" />
                        {donation.date}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 font-bold mt-1">
                        #{donation.receiptNo || donation.id.slice(-6)}
                      </p>
                    </td>

                    {/* Donor Info */}
                    <td className="p-6">
                      <p className="font-black text-slate-900 dark:text-white text-sm">
                        {donation.name}
                      </p>
                      {donation.phone && (
                        <p className="text-xs font-semibold text-slate-400 flex items-center gap-1 mt-0.5">
                          <Phone size={12} className="text-slate-400" />
                          {donation.phone}
                        </p>
                      )}
                    </td>

                    {/* Payment / TXID */}
                    <td className="p-6">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md inline-block">
                          TXID: {donation.txId || 'N/A'}
                        </span>
                        {donation.paymentMethod && (
                          <p className="text-[10px] font-bold text-slate-400">
                            Via {donation.paymentMethod}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Purpose */}
                    <td className="p-6">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl inline-block max-w-[200px] truncate">
                        {donation.purpose}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="p-6">
                      <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                        ৳{parseFloat(donation.amount || '0').toLocaleString()}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="p-6 text-center">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        donation.status === 'approved'
                          ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                          : donation.status === 'rejected'
                          ? 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                      }`}>
                        {donation.status === 'approved' && <CheckCircle2 size={12} />}
                        {donation.status === 'rejected' && <XCircle size={12} />}
                        {donation.status === 'pending' && <Clock size={12} />}
                        {donation.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        
                        {/* View Digital Receipt */}
                        <button
                          onClick={() => setSelectedReceipt(donation)}
                          className="p-2 text-slate-500 hover:text-emerald-600 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 rounded-xl transition-all"
                          title="View Digital Receipt"
                        >
                          <Receipt size={16} />
                        </button>

                        {/* Approve / Reject Toggles */}
                        {donation.status === 'pending' && (
                          <>
                            <button
                              onClick={() => onUpdateStatus(donation.id, 'approved')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1"
                              title="Approve Donation"
                            >
                              <CheckCircle2 size={14} /> Approve
                            </button>
                            <button
                              onClick={() => onUpdateStatus(donation.id, 'rejected')}
                              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1"
                              title="Reject Donation"
                            >
                              <XCircle size={14} /> Reject
                            </button>
                          </>
                        )}

                        {donation.status === 'approved' && (
                          <button
                            onClick={() => onUpdateStatus(donation.id, 'pending')}
                            className="text-[10px] font-bold text-slate-400 hover:text-amber-500 underline"
                            title="Revert to Pending"
                          >
                            Reset
                          </button>
                        )}

                        {/* Delete Record */}
                        <button
                          onClick={() => {
                            if (window.confirm(lang === 'bn' ? 'আপনি কি নিশ্চিত এই অনুদান রেকর্ডটি মুছে ফেলতে চান?' : 'Are you sure you want to permanently delete this donation record?')) {
                              onDeleteDonation(donation.id);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                          title="Delete Record"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Receipt Modal View */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" onClick={() => setSelectedReceipt(null)}></div>
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[2.5rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-200 dark:border-slate-800">
            
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center gap-2 text-emerald-600">
                <ShieldCheck size={20} />
                <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-base">
                  Official Money Receipt
                </h3>
              </div>
              <button onClick={() => setSelectedReceipt(null)} className="p-2 text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            {/* Receipt Body */}
            <div className="p-8 space-y-6">
              
              <div className="border-2 border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/10 p-6 rounded-3xl text-center space-y-2">
                <p className="text-[10px] font-black uppercase text-emerald-600 tracking-widest">Azadi Social Welfare Organization</p>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white">DONATION RECEIPT</h4>
                <p className="text-xs font-mono font-bold text-slate-400">Receipt No: #{selectedReceipt.receiptNo || selectedReceipt.id}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Donor Name</span>
                  <span className="font-black text-slate-900 dark:text-white">{selectedReceipt.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Phone / Contact</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.phone || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Date of Transaction</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.date}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Transaction ID (TXID)</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{selectedReceipt.txId || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Purpose / Sector</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.purpose}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800 items-center">
                  <span className="text-slate-400 font-semibold">Amount Received</span>
                  <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    ৳{parseFloat(selectedReceipt.amount || '0').toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-semibold">Verification Status</span>
                  <span className="font-black uppercase text-xs text-emerald-600">{selectedReceipt.status}</span>
                </div>
              </div>

              <div className="pt-2 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Thank you for supporting community social welfare & development.
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="px-8 py-5 bg-slate-50 dark:bg-slate-800/50 flex gap-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Printer size={16} /> Print Receipt
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="flex-1 py-3 bg-emerald-600 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-500/20 hover:bg-emerald-500 transition-all"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Log Manual Entry Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-[2.5rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-200 dark:border-slate-800">
            
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-lg">
                Log Manual / Offline Donation
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateManualDonation} className="p-8 space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Donor Name *</label>
                  <input
                    type="text"
                    required
                    value={newDonation.name}
                    onChange={e => setNewDonation({...newDonation, name: e.target.value})}
                    placeholder="e.g. Haji Mohammad Rahim"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <input
                    type="text"
                    value={newDonation.phone}
                    onChange={e => setNewDonation({...newDonation, phone: e.target.value})}
                    placeholder="+88017..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount (BDT ৳) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newDonation.amount}
                    onChange={e => setNewDonation({...newDonation, amount: e.target.value})}
                    placeholder="e.g. 5000"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-black text-sm text-emerald-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</label>
                  <input
                    type="date"
                    value={newDonation.date}
                    onChange={e => setNewDonation({...newDonation, date: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Purpose / Cause</label>
                  <select
                    value={newDonation.purpose}
                    onChange={e => setNewDonation({...newDonation, purpose: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold text-xs"
                  >
                    <option value="General Welfare (সাধারণ অনুদান)">General Welfare (সাধারণ অনুদান)</option>
                    <option value="Winter Clothes Drive (শীতবস্ত্র বিতরণ)">Winter Clothes Drive (শীতবস্ত্র বিতরণ)</option>
                    <option value="Disaster Relief (দুর্যোগ ত্রাণ)">Disaster Relief (দুর্যোগ ত্রাণ)</option>
                    <option value="Education Assistance (শিক্ষা সহায়তা)">Education Assistance (শিক্ষা সহায়তা)</option>
                    <option value="Healthcare Fund (চিকিৎসা ফান্ড)">Healthcare Fund (চিকিৎসা ফান্ড)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Method</label>
                  <select
                    value={newDonation.paymentMethod}
                    onChange={e => setNewDonation({...newDonation, paymentMethod: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-bold text-xs"
                  >
                    <option value="bKash">bKash Mobile Banking</option>
                    <option value="Nagad">Nagad Mobile Banking</option>
                    <option value="Cash">Cash Hand Deposit</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction ID (Optional)</label>
                <input
                  type="text"
                  value={newDonation.txId}
                  onChange={e => setNewDonation({...newDonation, txId: e.target.value})}
                  placeholder="e.g. 9J4K2L8M or CASH-001"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-mono text-xs"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-600 font-bold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-2 py-3.5 bg-emerald-600 text-white font-black rounded-xl text-xs shadow-lg shadow-emerald-500/20 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={16} />
                  {isSubmitting ? 'Saving...' : 'Save Donation Entry'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default DonationHistory;
