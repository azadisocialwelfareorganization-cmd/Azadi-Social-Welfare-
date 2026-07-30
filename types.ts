
export type Language = 'en' | 'bn';
export type Theme = 'light' | 'dark';

export interface Leader {
  id: string;
  name: {
    en: string;
    bn: string;
  };
  position: {
    en: string;
    bn: string;
  };
  image?: string;
  rank: number;
  category?: 'executive' | 'advisory' | 'general' | 'life';
  status?: 'active' | 'inactive' | 'honorary';
  phone?: string;
  email?: string;
}

export interface DonationRecord {
  id: string;
  name: string;
  phone: string;
  amount: string;
  purpose: string;
  txId: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  receiptNo: string;
  paymentMethod?: string;
  note?: string;
}

export interface VolunteerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  skills: string[];
  availability: string;
  experienceNotes?: string;
  status: 'pending' | 'approved' | 'rejected' | 'reviewed';
  submittedAt: string;
}

export interface TranslationStrings {
  [key: string]: {
    en: string;
    bn: string;
  };
}

export interface BrandSettings {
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
