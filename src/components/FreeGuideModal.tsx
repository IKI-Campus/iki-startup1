import React, { useState } from 'react';
import { X, Download, CheckCircle, Sparkles, Mail, User, Phone, Compass, Scale, Zap, Layout, FileText } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { generateStartupGuide5PagesPdf } from '../services/startupGuidePdfService';

interface FreeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const FreeGuideModal: React.FC<FreeGuideModalProps> = ({ isOpen, onClose, language }) => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectName, setProjectName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const t = translations[language];

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      await generateStartupGuide5PagesPdf(
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          projectName: projectName.trim()
        },
        language
      );
    } catch (err) {
      console.error('Error generating 5-page PDF:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    await handleDownload();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Decorative Glow */}
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full w-fit mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.modalGiftBadge}</span>
            </div>

            <h3 className="text-2xl font-extrabold text-white font-['Cairo'] mb-2">
              {t.modalTitle}
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mb-4 leading-relaxed">
              {t.modalSubtitle}
            </p>

            {/* Guide Contents List with Icons */}
            <div className="mb-5 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'ar' ? 'محتويات الدليل المجاني:' : language === 'fr' ? 'Contenu du guide :' : 'Guide Contents:'}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {/* Item 1 */}
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/70">
                  <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0 mt-0.5">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-[12px]">
                      {language === 'ar' ? 'خارطة طريق التأسيس' : language === 'fr' ? 'Feuille de route' : 'Incorporation Roadmap'}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {language === 'ar' ? 'خطوات عملية من الفكرة للإنطلاق' : language === 'fr' ? 'Du concept au lancement' : 'Step-by-step to launch'}
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/70">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-[12px]">
                      {language === 'ar' ? 'قائمة الأدوات القانونية' : language === 'fr' ? 'Formes juridiques' : 'Legal Framework'}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {language === 'ar' ? 'مقارنة المقاول الذاتي و SARL' : language === 'fr' ? 'Auto-Entrepreneur vs SARL' : 'Auto-Entrepreneur vs SARL'}
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/70">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-[12px]">
                      {language === 'ar' ? 'نصائح النمو السريع' : language === 'fr' ? 'Croissance rapide' : 'Rapid Growth Tips'}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {language === 'ar' ? 'استراتيجيات جذب الزبناء' : language === 'fr' ? 'Acquisition de clients' : 'Acquire first customers'}
                    </p>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/70">
                  <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
                    <Layout className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-[12px]">
                      {language === 'ar' ? 'نموذج Lean Canvas' : language === 'fr' ? 'Modèle Lean Canvas' : 'Lean Canvas Framework'}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {language === 'ar' ? 'قالب عملي لتخطيط المشروع' : language === 'fr' ? 'Trame pratique de projet' : 'Actionable business canvas'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">{t.fullNameLabel}</label>
                <div className="relative">
                  <User className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Youssef El Alami"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {language === 'ar' ? 'اسم مشروعك أو فكرتك الناشئة (اختياري للتخصيص):' : 'Nom de votre projet startup (optionnel) :'}
                </label>
                <div className="relative">
                  <FileText className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder={language === 'ar' ? 'مثال: منصة التجارة الذكية B2B' : 'e.g. Smart SaaS Platform'}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">{t.emailLabel}</label>
                <div className="relative">
                  <Mail className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">{t.phoneLabel}</label>
                <div className="relative">
                  <Phone className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 600 000 000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full mt-2 py-3 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isGenerating ? (language === 'ar' ? 'جاري إنشاء الـ PDF...' : 'Generating PDF...') : (language === 'ar' ? 'تحميل كـ PDF' : language === 'fr' ? 'Télécharger en PDF' : 'Download as PDF')}</span>
              </button>
            </form>

            <p className="text-[11px] text-slate-500 text-center mt-4">
              {t.modalPrivacyNote}
            </p>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white font-['Cairo']">
              {t.modalSuccessTitle}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              {t.modalSuccessDesc} (<span className="text-orange-400 font-bold dir-ltr">{email}</span>)
            </p>

            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={handleDownload}
                disabled={isGenerating}
                className="w-full py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <Download className="w-4 h-4" />
                <span>{isGenerating ? (language === 'ar' ? 'جاري إنشاء الـ PDF...' : 'Generating PDF...') : (language === 'ar' ? 'تحميل كـ PDF' : language === 'fr' ? 'Télécharger en PDF' : 'Download as PDF')}</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                {t.modalClose}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

