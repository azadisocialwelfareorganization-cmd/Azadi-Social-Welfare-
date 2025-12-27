
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { translations } from '../constants';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const { lang } = useApp();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = translations.contactErrorName[lang];
    }

    if (!formData.email.trim()) {
      newErrors.email = translations.contactErrorEmail[lang];
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = translations.contactErrorEmailInvalid[lang];
    }

    if (!formData.message.trim()) {
      newErrors.message = translations.contactErrorMessage[lang];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-bold mb-8">{translations.navContact[lang]}</h1>
          <p className="text-slate-500 mb-12 text-lg leading-relaxed">
            {lang === 'bn' 
              ? 'আমাদের সাথে যেকোনো প্রয়োজনে যোগাযোগ করুন। আমরা আপনার মতামত ও পরামর্শের অপেক্ষায় আছি।'
              : 'Contact us for any need. We are waiting for your feedback and suggestions.'}
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-xl">
                <MapPin />
              </div>
              <div>
                <h4 className="font-bold mb-1">{lang === 'bn' ? 'ঠিকানা' : 'Address'}</h4>
                <p className="text-slate-500 text-sm">{translations.address[lang]}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl">
                <Phone />
              </div>
              <div>
                <h4 className="font-bold mb-1">{lang === 'bn' ? 'ফোন' : 'Phone'}</h4>
                <p className="text-slate-500 text-sm">{translations.phone[lang]}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-xl">
                <Mail />
              </div>
              <div>
                <h4 className="font-bold mb-1">{lang === 'bn' ? 'ইমেইল' : 'Email'}</h4>
                <p className="text-slate-500 text-sm">{translations.email[lang]}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl relative overflow-hidden">
          {isSuccess && (
            <div className="absolute inset-0 bg-white/90 dark:bg-slate-900/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-500">
              <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mb-6 scale-125">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {translations.contactSuccess[lang]}
              </h3>
              <button 
                onClick={() => setIsSuccess(false)}
                className="mt-6 text-sm font-bold text-emerald-600 hover:underline"
              >
                {lang === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send another message'}
              </button>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">{lang === 'bn' ? 'নাম' : 'Name'}</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 transition-all outline-none focus:ring-2 ring-emerald-500 ${
                      errors.name ? 'border-rose-500 ring-rose-500' : 'border-transparent'
                    }`} 
                  />
                  {errors.name && (
                    <p className="text-rose-500 text-xs mt-1 ml-1 flex items-center gap-1 font-medium">
                      <AlertCircle size={12} /> {errors.name}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">{lang === 'bn' ? 'ইমেইল' : 'Email'}</label>
                <div className="relative">
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 transition-all outline-none focus:ring-2 ring-emerald-500 ${
                      errors.email ? 'border-rose-500 ring-rose-500' : 'border-transparent'
                    }`} 
                  />
                  {errors.email && (
                    <p className="text-rose-500 text-xs mt-1 ml-1 flex items-center gap-1 font-medium">
                      <AlertCircle size={12} /> {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">{lang === 'bn' ? 'বার্তা' : 'Message'}</label>
              <div className="relative">
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4} 
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 transition-all outline-none focus:ring-2 ring-emerald-500 resize-none ${
                    errors.message ? 'border-rose-500 ring-rose-500' : 'border-transparent'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="text-rose-500 text-xs mt-1 ml-1 flex items-center gap-1 font-medium">
                    <AlertCircle size={12} /> {errors.message}
                  </p>
                )}
              </div>
            </div>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  {lang === 'bn' ? 'বার্তা পাঠান' : 'Send Message'}
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
