
import { TranslationStrings, Leader } from './types';

// Updated to the most reliable direct thumbnail link for Google Drive images
export const logoUrl = "https://drive.google.com/thumbnail?id=1Phw6cYsqn5ptrL4Va5NgyZFsv0SnPrB3&sz=w1000";

export const translations: TranslationStrings = {
  orgName: {
    en: "Azadi Social Welfare Organization",
    bn: "আজাদী সমাজ কল্যাণ সংঘ"
  },
  slogan: {
    en: "Education, Unity, Service, Peace, Sports",
    bn: "শিক্ষা, ঐক্য, সেবা, শান্তি, ক্রীড়া"
  },
  established: {
    en: "Established: June 10, 1988 (27 Jaistha 1395)",
    bn: "১০ জুন ১৯৮৮ (২৭ শে জৈষ্ঠ ১৩৯৫)"
  },
  address: {
    en: "Road No 01, Mirboxtula, Sylhet-3100, Bangladesh",
    bn: "রোড নং ০১, মিরবক্সটুলা, সিলেট-৩১০০, বাংলাদেশ"
  },
  phone: {
    en: "+880 1711-975488",
    bn: "+৮৮০ ১৭১১-৯৭৫৪৮৮"
  },
  email: {
    en: "azadisocialwelfareorganization@gmail.com",
    bn: "azadisocialwelfareorganization@gmail.com"
  },
  website: {
    en: "AZADI-1988.VERCEL.APP",
    bn: "AZADI-1988.VERCEL.APP"
  },
  navHome: { en: "Home", bn: "প্রচ্ছদ" },
  navAbout: { en: "About Us", bn: "আমাদের সম্পর্কে" },
  navLeaders: { en: "Leaders", bn: "নেতৃত্ব" },
  navEvents: { en: "Events", bn: "ইভেন্ট" },
  navDonation: { en: "Donation", bn: "দান" },
  navVolunteer: { en: "Volunteer", bn: "স্বেচ্ছাসেবক" },
  navContact: { en: "Contact", bn: "যোগাযোগ" },
  navLetterhead: { en: "Letterhead", bn: "লেটারহেড" },
  navAIHub: { en: "AI Hub", bn: "এআই হাব" },
  navAdmin: { en: "Admin", bn: "এডমিন" },
  mission: { en: "Our Mission", bn: "আমাদের লক্ষ্য" },
  vision: { en: "Our Vision", bn: "আমাদের ভবিষ্যৎ পরিকল্পনা" },
  committeeTitle: { en: "Executive Committee", bn: "কার্যনির্বাহী কমিটি" },
  viewMore: { en: "View More", bn: "আরও দেখুন" },
  quickLinks: { en: "Quick Links", bn: "দ্রুত লিঙ্ক" },
  footerTagline: { en: "Working for a better tomorrow.", bn: "একটি সুন্দর আগামীর জন্য কাজ করছি।" },
  donorName: { en: "Donor Name", bn: "দাতার নাম" },
  mobileNumber: { en: "Mobile Number", bn: "মোবাইল নম্বর" },
  purpose: { en: "Purpose of Donation", bn: "দানের খাত/উদ্দেশ্য" },
  amountLabel: { en: "Amount (BDT)", bn: "পরিমাণ (টাকা)" },
  txIdLabel: { en: "Transaction ID", bn: "ট্রানজেকশন আইডি" },
  submitDonation: { en: "Submit Donation Info", bn: "তথ্য জমা দিন" },
  pendingApproval: { en: "Pending Approval", bn: "অনুমোদনের অপেক্ষায়" },
  approved: { en: "Approved", bn: "অনুমোদিত" },
  rejected: { en: "Rejected", bn: "প্রত্যাখ্যাত" },
  recentDonors: { en: "Honorable Donors", bn: "সম্মানিত দাতা তালিকা" },
  contactErrorName: { en: "Name is required", bn: "নাম আবশ্যক" },
  contactErrorEmail: { en: "Email is required", bn: "ইমেইল আবশ্যক" },
  contactErrorEmailInvalid: { en: "Invalid email address", bn: "সঠিক ইমেইল ঠিকানা দিন" },
  contactErrorMessage: { en: "Message is required", bn: "বার্তা আবশ্যক" },
  contactSuccess: { en: "Message sent successfully!", bn: "বার্তা সফলভাবে পাঠানো হয়েছে!" }
};

export const committee: Leader[] = [
  {
    id: "1",
    name: { en: "Md. Abdus Sabir (Tutul)", bn: "মোঃ আব্দুছ ছাবির (টুটুল)" },
    position: { en: "President", bn: "সভাপতি" },
    rank: 1
  },
  {
    id: "2",
    name: { en: "S.S. Nurul Huda Chow (Adv. Shahanur)", bn: "এস এস নুরুল হুদা চৌঃ (এডঃ শাহানুর)" },
    position: { en: "Vice President", bn: "সহ-সভাপতি" },
    rank: 2
  },
  {
    id: "3",
    name: { en: "Aminur Rahman (Shamim)", bn: "আমিনুর রহমান (শামীম)" },
    position: { en: "Vice President", bn: "সহ-সভাপতি" },
    rank: 3
  },
  {
    id: "4",
    name: { en: "Jubed Ahmed", bn: "জুবেদ আহমদ" },
    position: { en: "Vice President", bn: "সহ-সভাপতি" },
    rank: 4
  },
  {
    id: "5",
    name: { en: "Junel Ahmed", bn: "জুনেল আহমদ" },
    position: { en: "General Secretary", bn: "সাধারণ সম্পাদক" },
    rank: 5
  },
  {
    id: "6",
    name: { en: "Kawsar Ahmed (Pappu)", bn: "কাওসার আহমদ (পাপ্পু)" },
    position: { en: "Assistant General Secretary", bn: "সহ-সাধারণ সম্পাদক" },
    rank: 6
  },
  {
    id: "7",
    name: { en: "Tarek Ahmed", bn: "তারিক আহমদ" },
    position: { en: "Organizing Secretary", bn: "সাংগঠনিক সম্পাদক" },
    rank: 7
  },
  {
    id: "8",
    name: { en: "-", bn: "-" },
    position: { en: "Asst. Organizing Secretary", bn: "সহ-সাংগঠনিক সম্পাদক" },
    rank: 8
  },
  {
    id: "9",
    name: { en: "Najib Salam", bn: "নাজিব সালাম" },
    position: { en: "Social Welfare Secretary", bn: "সমাজ কল্যাণ সম্পাদক" },
    rank: 9
  },
  {
    id: "10",
    name: { en: "Samin Ahmed Limon", bn: "সামিন আহমদ লিমন" },
    position: { en: "Asst. Social Welfare Secretary", bn: "সহ-সমাজ কল্যাণ সম্পাদক" },
    rank: 10
  },
  {
    id: "11",
    name: { en: "Abdul Malik (Biplob)", bn: "আব্দুল মালিক (বিপ্লব)" },
    position: { en: "Treasurer", bn: "অর্থ সম্পাদক" },
    rank: 11
  },
  {
    id: "12",
    name: { en: "Abdul Hadi (Rumman)", bn: "আব্দুল হাদী (রুম্মান)" },
    position: { en: "Assistant Treasurer", bn: "সহ-অর্থ সম্পাদক" },
    rank: 12
  },
  {
    id: "13",
    name: { en: "Arafat Islam (Bony)", bn: "আরাফাত ইসলাম (বনি)" },
    position: { en: "Publicity Secretary", bn: "প্রচার সম্পাদক" },
    rank: 13
  },
  {
    id: "14",
    name: { en: "-", bn: "-" },
    position: { en: "Assistant Publicity Secretary", bn: "সহ-প্রচার সম্পাদক" },
    rank: 14
  },
  {
    id: "15",
    name: { en: "Rafayat Malik (Rafi)", bn: "রাফায়াত মালিক (রাফি)" },
    position: { en: "Sports Secretary", bn: "ক্রীড়া সম্পাদক" },
    rank: 15
  },
  {
    id: "16",
    name: { en: "Harun Ahmed", bn: "হারুণ আহমদ" },
    position: { en: "Assistant Sports Secretary", bn: "সহ-ক্রীড়া সম্পাদক" },
    rank: 16
  },
  {
    id: "17",
    name: { en: "Naim Ahmed", bn: "নাঈম আহমদ" },
    position: { en: "Religious Secretary", bn: "ধর্ম সম্পাদক" },
    rank: 17
  },
  {
    id: "18",
    name: { en: "-", bn: "-" },
    position: { en: "Assistant Religious Secretary", bn: "সহ-ধর্ম সম্পাদক" },
    rank: 18
  },
  {
    id: "19",
    name: { en: "Shafayat Rasul (Alif)", bn: "শাফায়াত রসুল (আলিফ)" },
    position: { en: "Education, Lit. & Culture Secretary", bn: "শিক্ষা-সাহিত্য ও সাংস্কৃতিক সম্পাদক" },
    rank: 19
  },
  {
    id: "20",
    name: { en: "Aminul Islam (Nabil)", bn: "আমিনul ইসলাম (নাবিল)" },
    position: { en: "Asst. Education, Lit. & Culture Secretary", bn: "সহ-শিক্ষা-সাহিত্য ও সাংস্কৃতিক সম্পাদক" },
    rank: 20
  },
  {
    id: "21",
    name: { en: "-", bn: "-" },
    position: { en: "Women's Affairs Secretary", bn: "মহিলা সম্পাদিকা" },
    rank: 21
  },
  {
    id: "22",
    name: { en: "-", bn: "-" },
    position: { en: "Asst. Women's Affairs Secretary", bn: "সহ-মহিলা সম্পাদিকা" },
    rank: 22
  },
  {
    id: "23",
    name: { en: "-", bn: "-" },
    position: { en: "Office Secretary", bn: "দপ্তর সম্পাদক" },
    rank: 23
  },
  {
    id: "24",
    name: { en: "-", bn: "-" },
    position: { en: "Assistant Office Secretary", bn: "সহ-দপ্তর সম্পাদক" },
    rank: 24
  }
];
