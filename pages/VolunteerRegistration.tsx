import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { VolunteerRecord } from '../types';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  HeartHandshake, 
  ShieldAlert, 
  Stethoscope, 
  GraduationCap, 
  Monitor, 
  Calendar, 
  Sparkles, 
  Clock, 
  Send, 
  Award, 
  Users, 
  ArrowRight,
  ChevronRight,
  FileText
} from 'lucide-react';

interface SkillOption {
  id: string;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  icon: React.ElementType;
}

const SKILL_OPTIONS: SkillOption[] = [
  {
    id: 'medical',
    title: { en: 'First Aid & Healthcare', bn: 'প্রাথমিক চিকিৎসা ও স্বাস্থ্যসেবা' },
    description: { en: 'Assisting in health camps and emergency medical response', bn: 'স্বাস্থ্য ক্যাম্প ও প্রাথমিক চিকিৎসা সহায়তায় অংশ নেওয়া' },
    icon: Stethoscope
  },
  {
    id: 'disaster',
    title: { en: 'Disaster Relief & Rescue', bn: 'দুর্যোগ ত্রাণ ও উদ্ধার কাজ' },
    description: { en: 'Flood response, emergency distribution, and field support', bn: 'বন্যা ও জরুরি ত্রাণ বিতরণে সরাসরি অংশগ্রহণ' },
    icon: ShieldAlert
  },
  {
    id: 'education',
    title: { en: 'Education & Mentoring', bn: 'শিক্ষা ও বিনামূল্যে টিউটোরিয়াল' },
    description: { en: 'Teaching underprivileged children and literacy programs', bn: 'দরিদ্র শিশুদের পড়াশোনায় সহায়তা ও সচেতনতা বৃদ্ধি' },
    icon: GraduationCap
  },
  {
    id: 'it_media',
    title: { en: 'IT, Media & Design', bn: 'আইটি, মিডিয়া ও প্রচার' },
    description: { en: 'Social media management, graphic design, photography & tech', bn: 'সোশ্যাল মিডিয়া, গ্রাফিক্স ডিজাইন ও ডিজিটাল কার্যক্রম' },
    icon: Monitor
  },
  {
    id: 'event_mgmt',
    title: { en: 'Event & Logistics Management', bn: 'ইভেন্ট ও লজিস্টিকস বাস্তবায়ন' },
    description: { en: 'Organizing community gatherings, sports, and cultural events', bn: 'সংঘের খেলাধুলা, সাংস্কৃতিক অনুষ্ঠান ও মিটিং আয়োজন' },
    icon: Calendar
  },
  {
    id: 'social_work',
    title: { en: 'Relief & Social Work', bn: 'শীতবস্ত্র, খাদ্য ও সমাজসেবা' },
    description: { en: 'Winter clothing drives, food relief and community surveys', bn: 'শীতবস্ত্র ড্রাইভ, খাদ্য সাহায্য ও সামাজিক কল্যাণ কাজ' },
    icon: HeartHandshake
  }
];

const AVAILABILITY_OPTIONS = [
  { id: 'weekends', label: { en: 'Weekends Only (Fri - Sat)', bn: 'শুধু সপ্তাহান্তে (শুক্রবার ও শনিবার)' } },
  { id: 'weekdays', label: { en: 'Weekdays (Sun - Thu)', bn: 'সপ্তাহের কার্যদিবসে (রবি - বৃহস্পতিবার)' } },
  { id: 'emergency', label: { en: 'Emergency / On-Call Only', bn: 'জরুরি প্রয়োজনে / বিশেষ পরিস্থিতিতে' } },
  { id: 'flexible', label: { en: 'Flexible / Any Time', bn: 'যেকোনো সময় / ফ্লেক্সিবল' } }
];

const VolunteerRegistration: React.FC = () => {
  const { lang, submitVolunteerApplication } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: 'Sylhet',
    availability: 'weekends',
    experienceNotes: ''
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>(['disaster', 'social_work']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<VolunteerRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(s => s !== skillId)
        : [...prev, skillId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim()) {
      setErrorMsg(lang === 'bn' ? 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।' : 'Please enter your full name.');
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMsg(lang === 'bn' ? 'সঠিক মোবাইল নম্বর প্রদান করুন।' : 'Please provide a valid phone number.');
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg(lang === 'bn' ? 'সঠিক ইমেইল ঠিকানা প্রদান করুন।' : 'Please enter a valid email address.');
      return;
    }

    if (selectedSkills.length === 0) {
      setErrorMsg(lang === 'bn' ? 'কমপক্ষে একটি দক্ষতা নির্বাচন করুন।' : 'Please select at least one skill area.');
      return;
    }

    setIsSubmitting(true);

    const recordId = 'vol_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    
    // Map selected skill keys to human readable labels
    const mappedSkills = selectedSkills.map(id => {
      const found = SKILL_OPTIONS.find(s => s.id === id);
      return found ? found.title[lang] : id;
    });

    const newRecord: VolunteerRecord = {
      id: recordId,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      location: formData.location.trim() || 'Sylhet',
      skills: mappedSkills,
      availability: AVAILABILITY_OPTIONS.find(a => a.id === formData.availability)?.label[lang] || formData.availability,
      experienceNotes: formData.experienceNotes.trim() || '',
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    try {
      await submitVolunteerApplication(newRecord);
      setSubmittedRecord(newRecord);
    } catch (err) {
      console.error('Error submitting volunteer registration:', err);
      setErrorMsg(
        lang === 'bn' 
          ? 'নিবন্ধন জমা দিতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।' 
          : 'Failed to submit registration. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      location: 'Sylhet',
      availability: 'weekends',
      experienceNotes: ''
    });
    setSelectedSkills(['disaster', 'social_work']);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white p-8 sm:p-12 shadow-2xl border border-emerald-700/30">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'bn' ? 'সমাজসেবায় অংশ নিন' : 'Join Community Service'}</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {lang === 'bn' ? 'স্বেচ্ছাসেবক নিবন্ধন' : 'Volunteer Registration'}
            </h1>
            
            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed">
              {lang === 'bn'
                ? '১৯৮৮ সাল থেকে আজাদী সমাজ কল্যাণ সংঘ সিলেট অঞ্চলে শিক্ষা, উন্নয়ন, দুর্যোগ ত্রাণ ও সামাজিক সেবায় কাজ করছে। আপনার দক্ষতা ও আগ্রহের ভিত্তিতে আমাদের টিমে যুক্ত হোন।'
                : 'Since 1988, Azadi Social Welfare Organization has been serving communities across Sylhet through disaster relief, healthcare, and education. Join our dedicated volunteer team today.'}
            </p>

            {/* Impact Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-emerald-700/50">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-700/40 rounded-xl text-emerald-300">
                  <Users size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">500+</div>
                  <div className="text-xs text-emerald-200/80">{lang === 'bn' ? 'সক্রিয় কর্মী' : 'Active Volunteers'}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-700/40 rounded-xl text-emerald-300">
                  <Award size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">35+ {lang === 'bn' ? 'বছর' : 'Years'}</div>
                  <div className="text-xs text-emerald-200/80">{lang === 'bn' ? 'জনসেবার ঐতিহ্য' : 'Service Heritage'}</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
                <div className="p-2.5 bg-emerald-700/40 rounded-xl text-emerald-300">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">100%</div>
                  <div className="text-xs text-emerald-200/80">{lang === 'bn' ? 'স্বচ্ছ সামাজিক উন্নয়ন' : 'Community Focused'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Confirmation Card */}
        {submittedRecord ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-100 dark:border-slate-800 text-center space-y-6 max-w-3xl mx-auto animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={48} />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'আপনার নিবন্ধন সফলভাবে জমা হয়েছে!' : 'Registration Submitted Successfully!'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
                {lang === 'bn' 
                  ? 'আজাদী কার্যনির্বাহী কমিটির নিকট আপনার আবেদন সংরক্ষিত হয়েছে। দ্রুতই রিভিউ সম্পন্ন করে আপনার সাথে যোগাযোগ করা হবে।'
                  : 'Your application has been stored directly into our database for executive committee review. Our team will contact you shortly.'}
              </p>
            </div>

            {/* Submission Receipt Summary */}
            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-6 text-left border border-slate-200 dark:border-slate-700/60 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'bn' ? 'আবেদন নম্বর' : 'Application Ref'}
                </span>
                <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  {submittedRecord.id.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'নাম' : 'Name'}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedRecord.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'মোবাইল' : 'Phone'}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedRecord.phone}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedRecord.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'অবস্থান' : 'Location'}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedRecord.location}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 text-xs block mb-1">{lang === 'bn' ? 'নির্বাচিত দক্ষতা' : 'Selected Skills'}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {submittedRecord.skills.map((skill, idx) => (
                      <span key={idx} className="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs font-medium px-2.5 py-1 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'সময়সূচী' : 'Availability'}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedRecord.availability}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block">{lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800/50">
                    <Clock size={14} />
                    {lang === 'bn' ? 'কমিটি পর্যালোচনায়' : 'Pending Review'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all shadow-md active:scale-95"
              >
                {lang === 'bn' ? 'নতুন আবেদন করুন' : 'Submit Another Application'}
              </button>
            </div>
          </div>
        ) : (
          /* Volunteer Form */
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 dark:border-slate-800 space-y-8">
            
            {/* Error Banner */}
            {errorMsg && (
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm font-medium flex items-center gap-3 animate-shake">
                <ShieldAlert className="w-5 h-5 flex-shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Section 1: Personal Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <User size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'bn' ? '১. ব্যক্তিগত তথ্য' : '1. Personal Details'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'আপনার যোগাযোগের জন্য সঠিক তথ্য দিন' : 'Provide your primary contact information'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang === 'bn' ? 'আপনার পুরো নাম' : 'Full Name'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'bn' ? 'উদাহরণ: মোঃ রফিকুল ইসলাম' : 'e.g. Md. Rafiqul Islam'}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang === 'bn' ? 'মোবাইল নম্বর' : 'Phone / Mobile'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={lang === 'bn' ? '০১৭১২-XXXXXX' : '+880 1712-XXXXXX'}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@mail.com"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang === 'bn' ? 'বর্তমান এলাকা / অবস্থান' : 'Location / District'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder={lang === 'bn' ? 'মিরবক্সটুলা, সিলেট' : 'Mirboxtula, Sylhet'}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Skills & Service Areas */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <Sparkles size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'bn' ? '২. আপনার দক্ষতা ও আগ্রহের ক্ষেত্র' : '2. Skills & Interest Areas'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'একাধিক পছন্দ করতে পারেন' : 'You can select multiple options'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SKILL_OPTIONS.map((skill) => {
                  const isSelected = selectedSkills.includes(skill.id);
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.id}
                      onClick={() => toggleSkill(skill.id)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 relative flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-500 shadow-md ring-1 ring-emerald-500'
                          : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className={`p-2.5 rounded-xl ${
                          isSelected 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}>
                          <Icon size={20} />
                        </div>
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <CheckCircle2 size={14} />}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                          {skill.title[lang]}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                          {skill.description[lang]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Availability & Time Commitment */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <Clock size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'bn' ? '৩. সময়সূচী ও প্রাপ্যতা' : '3. Availability'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'কখন আপনি স্বেচ্ছাসেবায় অংশ নিতে পারবেন?' : 'When are you available to volunteer?'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`cursor-pointer p-4 rounded-xl border flex items-center gap-3 transition-all ${
                      formData.availability === opt.id
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500'
                        : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="availability"
                      value={opt.id}
                      checked={formData.availability === opt.id}
                      onChange={e => setFormData({ ...formData, availability: e.target.value })}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {opt.label[lang]}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Section 4: Motivation & Notes */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                {lang === 'bn' ? 'পূর্বের অভিজ্ঞতা বা বার্তা (ঐচ্ছিক)' : 'Prior Experience & Additional Notes (Optional)'}
              </label>
              <textarea
                rows={3}
                value={formData.experienceNotes}
                onChange={e => setFormData({ ...formData, experienceNotes: e.target.value })}
                placeholder={lang === 'bn' ? 'আপনার কোনো সামাজিক সংগঠন বা স্বেচ্ছাসেবার অভিজ্ঞতা থাকলে উল্লেখ করুন...' : 'Mention any past volunteering experience or why you want to join...'}
                className="w-full p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
              ></textarea>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'তথ্য জমা দিলে তা সরাসরি ডাটাবেজে সংরক্ষিত হবে এবং কমিটি রিভিউ করবে।'
                  : 'Your information is stored directly into the database for committee review.'}
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{lang === 'bn' ? 'জমা হচ্ছে...' : 'Submitting...'}</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>{lang === 'bn' ? 'আবেদন জমা দিন' : 'Submit Application'}</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export default VolunteerRegistration;
