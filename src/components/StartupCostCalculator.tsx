import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calculator,
  Building2,
  Globe,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  PhoneCall,
  MessageSquare,
  FileSpreadsheet,
  Layers,
  HelpCircle,
  Zap,
  Tag,
  DollarSign
} from 'lucide-react';
import { Language } from '../types';

interface StartupCostCalculatorProps {
  language: Language;
  onOpenBookingModal?: () => void;
}

export const StartupCostCalculator: React.FC<StartupCostCalculatorProps> = ({
  language,
  onOpenBookingModal
}) => {
  const isArabic = language === 'ar';

  // State Options
  const [legalStructure, setLegalStructure] = useState<'auto' | 'sarl' | 'none'>('sarl');
  const [digitalPresence, setDigitalPresence] = useState<'none' | 'website' | 'ecommerce'>('website');
  const [marketingPlan, setMarketingPlan] = useState<'none' | 'starter' | 'growth'>('starter');
  
  // Optional add-ons
  const [addonDomain, setAddonDomain] = useState<boolean>(true);
  const [addonBranding, setAddonBranding] = useState<boolean>(true);
  const [addonOmpic, setAddonOmpic] = useState<boolean>(false);

  // Price calculations in MAD
  const calculation = useMemo(() => {
    let minCost = 0;
    let maxCost = 0;

    const breakdown: { name: string; min: number; max: number; category: string }[] = [];

    // 1. Legal structure
    if (legalStructure === 'auto') {
      minCost += 0;
      maxCost += 150;
      breakdown.push({
        name: isArabic ? 'صفة مقاول ذاتي (تسجيل مجاني + بطاقة)' : 'Statut Auto-Entrepreneur',
        min: 0,
        max: 150,
        category: 'legal'
      });
    } else if (legalStructure === 'sarl') {
      minCost += 2500;
      maxCost += 3500;
      breakdown.push({
        name: isArabic ? 'تأسيس شركة SARL (شهادة سلبية، سجل تجاري، نشر قانوني)' : 'Création Société SARL',
        min: 2500,
        max: 3500,
        category: 'legal'
      });
    } else {
      breakdown.push({
        name: isArabic ? 'بدون إطار قانوني حالياً (مرحلة تجريبية MVP)' : 'Phase MVP (Sans structure)',
        min: 0,
        max: 0,
        category: 'legal'
      });
    }

    // 2. Digital presence
    if (digitalPresence === 'website') {
      minCost += 1800;
      maxCost += 3200;
      breakdown.push({
        name: isArabic ? 'موقع تعريفي احترافي (Landing Page متجاوبة)' : 'Site Web Vitrine Professionnel',
        min: 1800,
        max: 3200,
        category: 'tech'
      });
    } else if (digitalPresence === 'ecommerce') {
      minCost += 3800;
      maxCost += 7500;
      breakdown.push({
        name: isArabic ? 'متجر إلكتروني متكامل أو منصة خدمات رقمية' : 'Plateforme E-Commerce / Web App',
        min: 3800,
        max: 7500,
        category: 'tech'
      });
    } else {
      breakdown.push({
        name: isArabic ? 'بدون موقع إلكتروني حالياً' : 'Sans présence web',
        min: 0,
        max: 0,
        category: 'tech'
      });
    }

    // 3. Marketing
    if (marketingPlan === 'starter') {
      minCost += 1000;
      maxCost += 2200;
      breakdown.push({
        name: isArabic ? 'حملة إطلاق تجريبية ممولة (Meta & Google Ads)' : 'Campagne d Acquisition Starter',
        min: 1000,
        max: 2200,
        category: 'marketing'
      });
    } else if (marketingPlan === 'growth') {
      minCost += 3000;
      maxCost += 5500;
      breakdown.push({
        name: isArabic ? 'استراتيجية تسويقية متكاملة وإدارة إعلانات شهرية' : 'Stratégie Marketing & Growth',
        min: 3000,
        max: 5500,
        category: 'marketing'
      });
    } else {
      breakdown.push({
        name: isArabic ? 'تسويق عضوي بدون إعلانات ممولة' : 'Marketing organique',
        min: 0,
        max: 0,
        category: 'marketing'
      });
    }

    // 4. Addons
    if (addonDomain) {
      minCost += 300;
      maxCost += 500;
      breakdown.push({
        name: isArabic ? 'اسم نطاق رسمي (.ma / .com) + استضافة سحابية سنة' : 'Nom de domaine .ma & Hébergement',
        min: 300,
        max: 500,
        category: 'tech'
      });
    }

    if (addonBranding) {
      minCost += 1000;
      maxCost += 1800;
      breakdown.push({
        name: isArabic ? 'تصميم الهوية البصرية والشعار الاحترافي' : 'Identité Visuelle & Logo Pro',
        min: 1000,
        max: 1800,
        category: 'branding'
      });
    }

    if (addonOmpic) {
      minCost += 1200;
      maxCost += 1800;
      breakdown.push({
        name: isArabic ? 'حماية العلامة التجارية لدى OMPIC لمدة 10 سنوات' : 'Dépôt de Marque OMPIC (10 ans)',
        min: 1200,
        max: 1800,
        category: 'legal'
      });
    }

    return { minCost, maxCost, breakdown };
  }, [legalStructure, digitalPresence, marketingPlan, addonDomain, addonBranding, addonOmpic, isArabic]);

  // WhatsApp Contact Message
  const whatsappUrl = `https://wa.me/212661862506?text=${encodeURIComponent(
    `مرحباً منصة IKI STARTUP، قمت باستخدام حاسبة تكلفة المشروع وتقديري هو ${calculation.minCost} - ${calculation.maxCost} درهم. أود مناقشة تفاصيل انطلاق مشروعي معك.`
  )}`;

  return (
    <section id="startup-calculator" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500/10 rounded-full filter blur-[90px] pointer-events-none" />

      <div className="relative rounded-3xl bg-slate-950/90 border-2 border-slate-800 hover:border-orange-500/40 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-xl transition-all duration-300">
        {/* Header Badge & Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold shadow-md shadow-orange-500/10">
            <Calculator className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{isArabic ? 'أداة تقدير الميزانية الذكية' : 'Calculateur de Coût Startup'}</span>
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo'] tracking-tight">
            {isArabic ? 'حاسبة تقدير تكلفة إطلاق المشروع بالمغرب' : 'Estimez le budget de lancement de votre projet'}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {isArabic
              ? 'حدد خياراتك بدقة لتحصل على ميزانية تقديرية شفافة وواقعية لبدء نشاطك التجاري أو مقاولتك الناشئة.'
              : 'Sélectionnez vos besoins pour obtenir une estimation précise et réaliste de votre budget initial.'}
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Input 1: Legal Structure */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white font-['Cairo']">
                      {isArabic ? 'الإطار القانوني للمشروع' : 'Forme Juridique'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isArabic ? 'اختر الصيغة القانونية المناسبة لحجم نشاطك' : 'Choisissez le statut adapté à votre projet'}
                    </p>
                  </div>
                </div>
                <Building2 className="w-5 h-5 text-orange-400/70" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {[
                  { id: 'auto', label: isArabic ? 'مقاول ذاتي' : 'Auto-Entrepreneur', badge: '0 - 150 DH' },
                  { id: 'sarl', label: isArabic ? 'شركة SARL / AU' : 'SARL / SARL AU', badge: '2500 - 3500 DH' },
                  { id: 'none', label: isArabic ? 'بدون (MVP تجريبي)' : 'Phase MVP', badge: '0 DH' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setLegalStructure(opt.id as any)}
                    className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                      legalStructure === opt.id
                        ? 'bg-orange-500/15 border-orange-500 text-white shadow-lg shadow-orange-500/10'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block mb-1">{opt.label}</span>
                    <span className="text-[10px] text-orange-400 font-mono font-semibold">{opt.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input 2: Digital Presence */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white font-['Cairo']">
                      {isArabic ? 'التواجد الرقمي والحلول البرمجية' : 'Présence Digitale & Web'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isArabic ? 'تصميم المنصة وتطوير واجهة التفاعل مع العملاء' : 'Développement web & e-commerce'}
                    </p>
                  </div>
                </div>
                <Globe className="w-5 h-5 text-indigo-400/70" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {[
                  { id: 'website', label: isArabic ? 'موقع تعريفي سريع' : 'Site Vitrine', badge: '1800 - 3200 DH' },
                  { id: 'ecommerce', label: isArabic ? 'متجر إلكتروني / تطبيق' : 'E-Commerce / App', badge: '3800 - 7500 DH' },
                  { id: 'none', label: isArabic ? 'لا أحتاج حالياً' : 'Pas de site', badge: '0 DH' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDigitalPresence(opt.id as any)}
                    className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                      digitalPresence === opt.id
                        ? 'bg-indigo-500/15 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block mb-1">{opt.label}</span>
                    <span className="text-[10px] text-indigo-400 font-mono font-semibold">{opt.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input 3: Marketing & Acquisition */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    03
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white font-['Cairo']">
                      {isArabic ? 'التسويق المبدئي وجلب المبيعات' : 'Marketing & Acquisition'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isArabic ? 'حملات ممولة لاكتساب أول 100 زبون ومبيعة' : 'Campagnes publicitaires et prospection'}
                    </p>
                  </div>
                </div>
                <TrendingUp className="w-5 h-5 text-emerald-400/70" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {[
                  { id: 'starter', label: isArabic ? 'حملة انطلاق تجريبية' : 'Pack Starter Ads', badge: '1000 - 2200 DH' },
                  { id: 'growth', label: isArabic ? 'خطة نمو متكاملة' : 'Pack Scale & Growth', badge: '3000 - 5500 DH' },
                  { id: 'none', label: isArabic ? 'بدون إعلانات ممولة' : 'Organique seul', badge: '0 DH' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setMarketingPlan(opt.id as any)}
                    className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                      marketingPlan === opt.id
                        ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block mb-1">{opt.label}</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-semibold">{opt.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Addons */}
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 space-y-2.5">
              <span className="text-xs font-bold text-slate-300 block font-['Cairo']">
                {isArabic ? '✨ خدمات تكميلية موصى بها للمشروع:' : 'Options complémentaires recommandées :'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 cursor-pointer hover:border-slate-700">
                  <input
                    type="checkbox"
                    checked={addonDomain}
                    onChange={(e) => setAddonDomain(e.target.checked)}
                    className="accent-orange-500 w-4 h-4 rounded"
                  />
                  <span>{isArabic ? 'نطاق .ma + استضافة' : 'Nom .ma & Hosting'}</span>
                </label>

                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 cursor-pointer hover:border-slate-700">
                  <input
                    type="checkbox"
                    checked={addonBranding}
                    onChange={(e) => setAddonBranding(e.target.checked)}
                    className="accent-orange-500 w-4 h-4 rounded"
                  />
                  <span>{isArabic ? 'هوية بصرية وشعار' : 'Logo & Branding'}</span>
                </label>

                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 cursor-pointer hover:border-slate-700">
                  <input
                    type="checkbox"
                    checked={addonOmpic}
                    onChange={(e) => setAddonOmpic(e.target.checked)}
                    className="accent-orange-500 w-4 h-4 rounded"
                  />
                  <span>{isArabic ? 'حماية OMPIC (10 سنين)' : 'Dépôt OMPIC'}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Dynamic Results Column (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-24 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-orange-500/50 p-6 sm:p-8 shadow-2xl shadow-orange-500/10 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-400 block font-mono">
                    {isArabic ? 'الميزانية التقديرية الشاملة' : 'ESTIMATION GLOBALE'}
                  </span>
                  <h3 className="text-xl font-bold text-white font-['Cairo']">
                    {isArabic ? 'تكلفة انطلاق مشروعك' : 'Budget de démarrage'}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                  <Zap className="w-5 h-5 animate-pulse" />
                </div>
              </div>

              {/* Big Price Range Banner */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/90 text-center space-y-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 pointer-events-none" />
                <span className="text-xs text-slate-400 font-medium">
                  {isArabic ? 'المبلغ التقديري المتوقع (درهم مغربي):' : 'Fourchette estimée en Dirhams (MAD):'}
                </span>
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 font-['Cairo']">
                  {calculation.minCost.toLocaleString()} - {calculation.maxCost.toLocaleString()} <span className="text-lg text-slate-300">DH</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold block pt-1">
                  ✓ {isArabic ? 'شامل لأهم متطلبات التأسيس والجاهزية' : 'Prêt pour le lancement opérationnel'}
                </span>
              </div>

              {/* Itemized Breakdown List */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-300 block font-['Cairo']">
                  {isArabic ? '📋 تفاصيل التكلفة التقديرية:' : 'Détail des postes budgétaires :'}
                </span>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1 text-xs">
                  {calculation.breakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between"
                    >
                      <span className="text-slate-300 font-medium truncate max-w-[200px]">{item.name}</span>
                      <span className="text-orange-400 font-bold font-mono shrink-0">
                        {item.min === item.max ? `${item.min} DH` : `${item.min} - ${item.max} DH`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-2.5 font-['Cairo']"
                >
                  <MessageSquare className="w-5 h-5 text-slate-950" />
                  <span>{isArabic ? 'ناقش ميزانيتك عبر واتساب مباشرة' : 'Discuter sur WhatsApp'}</span>
                </a>

                {onOpenBookingModal && (
                  <button
                    onClick={onOpenBookingModal}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
                    <span>{isArabic ? 'حجز جلسة استشارة استراتيجية مجانية' : 'Réserver un conseil gratuit'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
