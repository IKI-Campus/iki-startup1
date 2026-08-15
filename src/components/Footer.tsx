import React from 'react';
import { Logo } from './Logo';
import { PageId, Language } from '../types';
import { translations } from '../data/translations';
import { Phone, Mail, Instagram, ArrowUpRight, ShieldCheck, MapPin, MessageSquare } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, language }) => {
  const t = translations[language];

  const handleNav = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400 relative overflow-hidden">
      {/* Background Subtle Accent Meshes */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Col 1: Brand & Blurb */}
          <div className="space-y-4">
            <Logo size="md" />
            <p className="text-slate-400 text-sm leading-relaxed pt-2">
              {t.footerDesc}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.footerTrusted}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Cairo'] border-r-2 border-orange-500 pr-3">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.navHome}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.navServices}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('tools')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 text-orange-300 font-medium cursor-pointer"
                >
                  <span>{t.navTools || (language === 'ar' ? 'الأدوات الذكية' : 'Smart Tools')}</span>
                  <span className="text-[10px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded font-bold">جديد</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('name-checker')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 text-emerald-400 font-medium cursor-pointer"
                >
                  <span>{t.navNameChecker}</span>
                  <span className="text-[10px] bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-400">{t.freeTag}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('blog')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.navBlog}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.navAbout}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.navContact}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Contact Details */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Cairo'] border-r-2 border-orange-500 pr-3">
              {t.contactUs}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+212661862506"
                  className="flex items-center gap-3 text-slate-300 hover:text-orange-400 transition group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-orange-400 group-hover:border-orange-500/50">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">{t.contactPhoneLabel}</span>
                    <span className="font-semibold text-white dir-ltr">+212 661 862 506</span>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="mailto:ikipas@outlook.com"
                  className="flex items-center gap-3 text-slate-300 hover:text-orange-400 transition group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-orange-400 group-hover:border-orange-500/50">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">{t.contactEmailLabel}</span>
                    <span className="font-semibold text-white dir-ltr">ikipas@outlook.com</span>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://instagram.com/iki_startup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-orange-400 transition group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-pink-500 group-hover:border-pink-500/50">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">{t.contactInstaLabel}</span>
                    <span className="font-semibold text-white dir-ltr">@iki_startup</span>
                  </div>
                </a>
              </li>

              <li className="flex items-center gap-3 text-slate-400 pt-1">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs">{t.footerLocation}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick WhatsApp Chat & Social Badges */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Cairo'] border-r-2 border-orange-500 pr-3">
              {t.quickConsultation}
            </h4>
            <p className="text-xs text-slate-400">
              {t.quickConsultationSub}
            </p>
            <a
              href="https://wa.me/212661862506?text=Bonjour%20IKI%20STARTUP"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.chatWhatsapp}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="pt-2">
              <span className="block text-xs text-slate-500 mb-2">{t.followUs}</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://instagram.com/iki_startup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-pink-400 hover:border-pink-500/40 transition"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://wa.me/212661862506"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition"
                  aria-label="LinkedIn"
                >
                  <span className="font-bold text-xs">in</span>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition"
                  aria-label="TikTok"
                >
                  <span className="font-bold text-xs">Tk</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="dir-ltr text-center md:text-right">
            {t.footerRights}
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNav('terms')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              {t.termsLink}
            </button>
            <button
              onClick={() => handleNav('terms')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              {t.privacyLink}
            </button>
            <button
              onClick={() => handleNav('contact')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              {t.supportLink}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
