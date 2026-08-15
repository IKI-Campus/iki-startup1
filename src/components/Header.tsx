import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { PageId, Language } from '../types';
import { translations } from '../data/translations';
import { Menu, X, Calendar, Globe, Sparkles, PhoneCall } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenBookingModal?: () => void;
  onOpenFreeGuideModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
  onOpenBookingModal,
  onOpenFreeGuideModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string; badge?: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'tools', label: t.navTools || (language === 'ar' ? 'الأدوات الذكية' : language === 'fr' ? 'Outils Intelligents' : 'Smart Tools'), badge: language === 'ar' ? 'جديد ⚡' : 'New ⚡' },
    { id: 'name-checker', label: t.navNameChecker },
    { id: 'drive', label: t.navDrive },
    { id: 'blog', label: t.navBlog },
    { id: 'about', label: t.navAbout },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'ar', name: 'العربية', flag: '🇲🇦' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center focus:outline-none group text-right"
          >
            <Logo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-800/80">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white bg-orange-500/20 text-orange-400 border border-orange-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] bg-gradient-to-r from-orange-500/30 to-amber-500/30 border border-orange-500/40 text-orange-300 font-bold px-1.5 py-0.2 rounded-md leading-tight">
                      {item.badge}
                    </span>
                  )}
                  {item.id === 'name-checker' && !item.badge && (
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: Lang Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Dropdown Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5 text-orange-400" />
                <span>{languages.find((l) => l.code === language)?.name}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 w-36 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-1 z-50 text-xs">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-right hover:bg-slate-800 transition ${
                        language === lang.code ? 'text-orange-400 font-bold bg-orange-500/10' : 'text-slate-300'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Free Guide Button */}
            {onOpenFreeGuideModal && (
              <button
                onClick={onOpenFreeGuideModal}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-bold transition shadow-sm cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'ar' ? 'تحميل الدليل مجاناً 🎁' : language === 'fr' ? 'Guide Gratuit 🎁' : 'Free Guide 🎁'}</span>
              </button>
            )}

            {/* Book Consultation Orange CTA Button */}
            <button
              onClick={() => {
                if (onOpenBookingModal) {
                  onOpenBookingModal();
                } else {
                  handleNavClick('services');
                }
              }}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-slate-950 group-hover:rotate-12 transition-transform" />
              <span>{t.navCTA}</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-900 opacity-75" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Quick Lang toggle on mobile */}
            <button
              onClick={() => {
                const nextLang: Record<Language, Language> = { ar: 'fr', fr: 'en', en: 'ar' };
                setLanguage(nextLang[language]);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-orange-400 font-bold"
            >
              {language.toUpperCase()}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[70px] bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 shadow-2xl p-5 space-y-3 z-40 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-right px-4 py-3 rounded-xl font-medium text-base transition ${
                    isActive
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30 font-bold'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-xs bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full font-bold">
                        {item.badge}
                      </span>
                    )}
                    {item.id === 'name-checker' && !item.badge && (
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                        أداة مجانية
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-3">
            {onOpenFreeGuideModal && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFreeGuideModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 font-bold text-sm hover:bg-orange-500/20"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{language === 'ar' ? 'تحميل الدليل التأسيسي الشامل مجاناً 🎁' : language === 'fr' ? 'Télécharger le Guide Gratuit 🎁' : 'Download Free Guide 🎁'}</span>
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenBookingModal) {
                  onOpenBookingModal();
                } else {
                  handleNavClick('services');
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-base shadow-lg shadow-orange-500/20"
            >
              <Calendar className="w-5 h-5" />
              <span>{t.navCTA}</span>
            </button>

            <a
              href="https://wa.me/212661862506"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-sm font-medium hover:text-white"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>واتساب مباشر: +212 661 862 506</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
