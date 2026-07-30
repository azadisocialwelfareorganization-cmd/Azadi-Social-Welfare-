
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './AppContext';
import { translations } from './constants';
import Home from './pages/Home';
import About from './pages/About';
import Leaders from './pages/Leaders';
import Events from './pages/Events';
import Donation from './pages/Donation';
import VolunteerRegistration from './pages/VolunteerRegistration';
import Contact from './pages/Contact';
import LetterheadPage from './pages/LetterheadPage';
import AIHub from './pages/AIHub';
import Admin from './pages/Admin';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import PwaOfflineBanner from './components/PwaOfflineBanner';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow pt-20 pb-20 lg:pb-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/leaders" element={<Leaders />} />
          <Route path="/events" element={<Events />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/volunteer" element={<VolunteerRegistration />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/letterhead" element={<LetterheadPage />} />
          <Route path="/ai-hub" element={<AIHub />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
      <BottomNav />
      <PwaOfflineBanner />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
};

export default App;