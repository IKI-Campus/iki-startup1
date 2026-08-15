import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId, Language } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageTransitionOverlay } from './components/PageTransitionOverlay';
import { FreeGuideModal } from './components/FreeGuideModal';
import { ChatWidget } from './components/ChatWidget';

import { HomePage } from './pages/HomePage';
import { NameCheckerPage } from './pages/NameCheckerPage';
import { ServicesPage } from './pages/ServicesPage';
import { SmartToolsPage } from './pages/SmartToolsPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { GoogleDriveManager } from './components/GoogleDriveManager';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>('ar');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [guideModalOpen, setGuideModalOpen] = useState<boolean>(false);

  // Update HTML dir attribute dynamically based on selected language
  useEffect(() => {
    const html = document.documentElement;
    if (language === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', language);
    }
  }, [language]);

  // Cinematic Page Switch Handler
  const handlePageChange = (newPage: PageId) => {
    if (newPage === currentPage) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        setIsTransitioning(false);
      }, 350);
    }, 300);
  };

  const handleOpenBooking = () => {
    handlePageChange('services');
    setTimeout(() => {
      const widget = document.getElementById('booking-widget');
      if (widget) {
        widget.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Tajawal',sans-serif] relative selection:bg-orange-500 selection:text-white">
      {/* Top Transition & Loading Curtain Overlay */}
      <PageTransitionOverlay isTransitioning={isTransitioning} />

      {/* Persistent Sticky Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={handlePageChange}
        language={language}
        setLanguage={setLanguage}
        onOpenBookingModal={handleOpenBooking}
        onOpenFreeGuideModal={() => setGuideModalOpen(true)}
      />

      {/* Main Dynamic View Content with AnimatePresence */}
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + '-' + language}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full"
          >
            {currentPage === 'home' && (
              <HomePage
                setCurrentPage={handlePageChange}
                language={language}
                onOpenGuideModal={() => setGuideModalOpen(true)}
                onOpenBookingModal={handleOpenBooking}
              />
            )}

            {currentPage === 'name-checker' && (
              <NameCheckerPage
                language={language}
                setCurrentPage={handlePageChange}
                onOpenBookingModal={handleOpenBooking}
              />
            )}

            {currentPage === 'services' && (
              <ServicesPage
                language={language}
                setCurrentPage={handlePageChange}
              />
            )}

            {currentPage === 'tools' && (
              <SmartToolsPage
                language={language}
                setCurrentPage={handlePageChange}
                onOpenBookingModal={handleOpenBooking}
              />
            )}

            {currentPage === 'about' && (
              <AboutPage
                language={language}
                setCurrentPage={handlePageChange}
                onOpenBookingModal={handleOpenBooking}
              />
            )}

            {currentPage === 'blog' && (
              <BlogPage
                language={language}
                onOpenGuideModal={() => setGuideModalOpen(true)}
              />
            )}

            {currentPage === 'contact' && (
              <ContactPage language={language} />
            )}

            {currentPage === 'terms' && (
              <TermsPage language={language} />
            )}

            {currentPage === 'drive' && (
              <GoogleDriveManager language={language} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Footer */}
      <Footer setCurrentPage={handlePageChange} language={language} />

      {/* Free Guide Download Lead Modal */}
      <FreeGuideModal
        isOpen={guideModalOpen}
        onClose={() => setGuideModalOpen(false)}
        language={language}
      />

      {/* Floating AI Customer Support Chatbot Widget */}
      <ChatWidget language={language} onNavigate={handlePageChange} />
    </div>
  );
}
