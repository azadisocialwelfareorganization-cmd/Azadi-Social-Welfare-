import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { 
  onSnapshot, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  query, 
  where, 
  updateDoc 
} from 'firebase/firestore';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  User 
} from 'firebase/auth';
import { Language, Theme, Leader, DonationRecord, VolunteerRecord, BrandSettings } from './types';
import { translations, committee as initialCommittee, logoUrl as defaultLogo } from './constants';

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  
  // Firebase Auth
  adminUser: User | null;
  isAdminLoggedIn: boolean;
  loginWithGoogle: () => Promise<User>;
  logoutAdmin: () => Promise<void>;
  authError: string;
  setAuthError: (err: string) => void;

  // Real-time Database Lists & Settings
  committeeList: Leader[];
  donationsList: DonationRecord[];
  volunteersList: VolunteerRecord[];
  brand: BrandSettings;

  // Database Accessors & Actions
  saveBrand: (settings: BrandSettings) => Promise<void>;
  saveMember: (member: Leader) => Promise<void>;
  deleteMember: (id: string) => Promise<void>;
  submitDonation: (donation: DonationRecord) => Promise<void>;
  updateDonationStatus: (id: string, status: 'pending' | 'approved' | 'rejected') => Promise<void>;
  deleteDonation: (id: string) => Promise<void>;
  submitVolunteerApplication: (volunteer: VolunteerRecord) => Promise<void>;
  updateVolunteerStatus: (id: string, status: VolunteerRecord['status']) => Promise<void>;
  deleteVolunteerApplication: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultBrandSettings: BrandSettings = {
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
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('bn');
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('theme') as Theme;
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  });

  // Auth States
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');

  // Firestore Synchronized States
  const [committeeList, setCommitteeList] = useState<Leader[]>([]);
  const [donationsList, setDonationsList] = useState<DonationRecord[]>([]);
  const [volunteersList, setVolunteersList] = useState<VolunteerRecord[]>([]);
  const [brand, setBrand] = useState<BrandSettings>(defaultBrandSettings);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAdminUser(user);
      if (user) {
        setIsAdminLoggedIn(true);
      } else {
        setIsAdminLoggedIn(false);
      }
    });
    return unsubscribe;
  }, []);

  // Real-time Committee Sync
  useEffect(() => {
    const path = 'committee';
    const unsubscribe = onSnapshot(collection(db, path), (snapshot) => {
      const list: Leader[] = [];
      snapshot.forEach((doc) => {
        list.push(doc.data() as Leader);
      });
      if (list.length > 0) {
        setCommitteeList(list.sort((a, b) => a.rank - b.rank));
      } else {
        // Fallback to initial content if Firestore is completely empty
        setCommitteeList(initialCommittee);
      }
    }, (error) => {
      console.warn('Fallback: Failed to sync committee from Firestore, loading static values.', error);
      setCommitteeList(initialCommittee);
    });

    return unsubscribe;
  }, []);

  // Real-time Brand Settings Sync
  useEffect(() => {
    const docRef = doc(db, 'settings', 'brand');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setBrand(docSnap.data() as BrandSettings);
      } else {
        setBrand(defaultBrandSettings);
      }
    }, (error) => {
      console.warn('Fallback: Failed to sync brand settings, loading static default settings.', error);
      setBrand(defaultBrandSettings);
    });

    return unsubscribe;
  }, []);

  // Real-time Donations Sync (Adaptive Query for Admins vs Public views)
  useEffect(() => {
    const collectionRef = collection(db, 'donations');
    
    // If Admin, query all donations. If public guest, query only approved ones.
    const donationQuery = isAdminLoggedIn
      ? collectionRef
      : query(collectionRef, where('status', '==', 'approved'));

    const unsubscribe = onSnapshot(donationQuery, (snapshot) => {
      const list: DonationRecord[] = [];
      snapshot.forEach((doc) => {
        list.push(doc.data() as DonationRecord);
      });
      setDonationsList(list);
    }, (error) => {
      console.warn('Error syncing donations database.', error);
    });

    return unsubscribe;
  }, [isAdminLoggedIn]);

  // Real-time Volunteers Sync (Admins only)
  useEffect(() => {
    if (!isAdminLoggedIn) {
      setVolunteersList([]);
      return;
    }

    const collectionRef = collection(db, 'volunteers');
    const unsubscribe = onSnapshot(collectionRef, (snapshot) => {
      const list: VolunteerRecord[] = [];
      snapshot.forEach((doc) => {
        list.push(doc.data() as VolunteerRecord);
      });
      // Sort newest applications first
      setVolunteersList(list.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()));
    }, (error) => {
      console.warn('Error syncing volunteers database.', error);
    });

    return unsubscribe;
  }, [isAdminLoggedIn]);

  // Google Login Actions
  const loginWithGoogle = async () => {
    try {
      setAuthError('');
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      return result.user;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setAuthError(errorMsg);
      throw err;
    }
  };

  const logoutAdmin = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Failed to logout admin user.', err);
    }
  };

  // Database Mutation Accessors wrapped in system-mandated handleFirestoreError
  const saveBrand = async (settings: BrandSettings) => {
    const docPath = 'settings/brand';
    try {
      await setDoc(doc(db, 'settings', 'brand'), settings);
      setBrand(settings);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  };

  const saveMember = async (member: Leader) => {
    const path = `committee/${member.id}`;
    try {
      await setDoc(doc(db, 'committee', member.id), member);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteMember = async (id: string) => {
    const path = `committee/${id}`;
    try {
      await deleteDoc(doc(db, 'committee', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const submitDonation = async (donation: DonationRecord) => {
    const path = `donations/${donation.id}`;
    try {
      await setDoc(doc(db, 'donations', donation.id), donation);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateDonationStatus = async (id: string, status: 'pending' | 'approved' | 'rejected') => {
    const path = `donations/${id}`;
    try {
      await updateDoc(doc(db, 'donations', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteDonation = async (id: string) => {
    const path = `donations/${id}`;
    try {
      await deleteDoc(doc(db, 'donations', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const submitVolunteerApplication = async (volunteer: VolunteerRecord) => {
    const path = `volunteers/${volunteer.id}`;
    try {
      await setDoc(doc(db, 'volunteers', volunteer.id), volunteer);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateVolunteerStatus = async (id: string, status: VolunteerRecord['status']) => {
    const path = `volunteers/${id}`;
    try {
      await updateDoc(doc(db, 'volunteers', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteVolunteerApplication = async (id: string) => {
    const path = `volunteers/${id}`;
    try {
      await deleteDoc(doc(db, 'volunteers', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <AppContext.Provider value={{ 
      lang, setLang, theme, toggleTheme,
      adminUser, isAdminLoggedIn, loginWithGoogle, logoutAdmin, authError, setAuthError,
      committeeList, donationsList, volunteersList, brand,
      saveBrand, saveMember, deleteMember, submitDonation, updateDonationStatus, deleteDonation,
      submitVolunteerApplication, updateVolunteerStatus, deleteVolunteerApplication
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
