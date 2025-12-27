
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
}

export interface TranslationStrings {
  [key: string]: {
    en: string;
    bn: string;
  };
}
