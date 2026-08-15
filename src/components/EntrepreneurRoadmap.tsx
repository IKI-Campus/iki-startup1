import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Code2,
  TrendingUp,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Phone,
  MessageSquare,
  Globe,
  Palette,
  ShieldCheck,
  Zap,
  Users,
  Target,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Language, PageId } from '../types';

interface EntrepreneurRoadmapProps {
  language: Language;
  onNavigate?: (page: PageId) => void;
}

export const EntrepreneurRoadmap: React.FC<EntrepreneurRoadmapProps> = ({
  language,
  onNavigate
}) => {
  const isArabic = language === 'ar';
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      stepNumber: 1,
      title: isArabic
        ? 'الخطوة 01: صياغة الفكرة وفحص الاسم والعلامة التجارية'
        : 'Étape 01 : Validation de l Idée & Disponibilité du Nom',
      shortTitle: isArabic ? '01. فحص الاسم والفكرة' : '01. Nom & Idée',
      tag: isArabic ? 'المرحلة التمهيدية' : 'Phase Préparatoire',
      icon: Search,
      accentColor: 'from-blue-500 to-indigo-600',
      badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      description: isArabic
        ? 'قبل إطلاق أي مشروع، يجب التأكد من تفرد الاسم التجاري وتوفر النطاقات الرسمية وشبكات التواصل، وملاءمته لمعايير السجل التجاري والمكتب المغربي للملكية الصناعية (OMPIC).'
        : 'Vérifiez la disponibilité de votre nom de marque sur les extensions (.ma, .com), les réseaux sociaux et la conformité OMPIC.',
      deliverables: [
        isArabic ? 'فحص فوري للنطاقات الرسمية (.ma, .com, .store, .ai)' : 'Vérification domaines .ma et .com',
        isArabic ? 'التحقق من توفر معرفات وسائل التواصل الاجتماعي' : 'Disponibilité des pseudos réseaux sociaux',
        isArabic ? 'تقييم توافق الاسم مع سجلات العلامات التجارية OMPIC' : 'Analyse de conformité registre OMPIC',
        isArabic ? 'استشارة مبدئية لبلورة نموذج العمل ودراسة الجدوى' : 'Cadrage initial du modèle économique'
      ],
      actionType: 'navigate',
      targetPage: 'name-checker' as PageId,
      actionBtnText: isArabic ? 'افحص اسم مشروعك الآن مجاناً 🔍' : 'Vérifier mon nom maintenant',
      responsiblePerson: {
        name: isArabic ? 'أستاذ سمير' : 'M. Samir',
        role: isArabic ? 'المدير التنفيذي (الرؤية والاستراتيجية)' : 'Directeur Exécutif & Stratégie',
        phone: '0661862506',
        avatar: '/images/samir_ceo_photo_1786788305165.jpg',
        whatsapp: 'https://wa.me/212661862506?text=' + encodeURIComponent('مرحباً أستاذ سمير، أود استشارة بخصوص بلورة فكرة وفحص اسم مشروعي.')
      }
    },
    {
      stepNumber: 2,
      title: isArabic
        ? 'الخطوة 02: حجز الاسم وتصميم الهوية والموقع الإلكتروني'
        : 'Étape 02 : Identité Visuelle & Développement Web',
      shortTitle: isArabic ? '02. الهوية والموقع' : '02. Branding & Web',
      tag: isArabic ? 'مرحلة البناء التقني' : 'Phase de Construction',
      icon: Code2,
      accentColor: 'from-orange-500 to-amber-500',
      badgeColor: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      description: isArabic
        ? 'تحويل الفكرة إلى واجهة رقمية احترافية ذات مظهر جذاب تعكس ثقة واحترافية مقاولتك، مع موقع أو متجر إلكتروني سريع ومتوافق مع كافة الأجهزة.'
        : 'Création d une identité de marque percutante et développement d un site web ou e-commerce moderne et performant.',
      deliverables: [
        isArabic ? 'حجز وحماية اسم النطاق الرسمي والاستضافة السحابية' : 'Réservation nom de domaine & hébergement cloud',
        isArabic ? 'تصميم هوية بصرية كاملة (Logo, Guidelines, Palettes)' : 'Charte graphique et logo haute définition',
        isArabic ? 'تطوير موقع تعريفي متجاوب أو متجر إلكتروني متكامل' : 'Développement site vitrine ou boutique e-commerce',
        isArabic ? 'تهيئة بوابات الدفع والربط مع شركات الشحن والتوصيل' : 'Intégration paiement en ligne et livraison'
      ],
      actionType: 'contact',
      actionBtnText: isArabic ? 'تواصل مع المهدي (تطوير المواقع) 💻' : 'Contacter El Mahdi (Dév Web)',
      responsiblePerson: {
        name: isArabic ? 'المهدي' : 'El Mahdi',
        role: isArabic ? 'مسؤول تطوير المواقع والحلول التقنية' : 'Lead Développeur Web & Tech',
        phone: '0700635666',
        avatar: '/images/avatar_mahdi_cartoon_1786704165095.jpg',
        whatsapp: 'https://wa.me/212700635666?text=' + encodeURIComponent('مرحباً المهدي، أرغب في تطوير موقع إلكتروني وهوية بصرية لمشروعي عبر IKI STARTUP.')
      }
    },
    {
      stepNumber: 3,
      title: isArabic
        ? 'الخطوة 03: إطلاق المنصة وحملات جلب المبيعات والعملاء'
        : 'Étape 03 : Lancement & Stratégie d Acquisition Client',
      shortTitle: isArabic ? '03. التسويق والمبيعات' : '03. Growth & Ads',
      tag: isArabic ? 'مرحلة النمو والتوسع' : 'Phase de Croissance',
      icon: TrendingUp,
      accentColor: 'from-emerald-500 to-teal-500',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      description: isArabic
        ? 'إطلاق الحملات الإعلانية الممولة (Meta Ads, Google Ads, TikTok)، وبناء مسارات التحويل الذكية لاكتساب أول العملاء وتحقيق تدفقات مالية مستدامة.'
        : 'Mise en place de campagnes sponsorisées ciblées (Meta, Google, TikTok) pour générer vos premières ventes et prospects qualifiés.',
      deliverables: [
        isArabic ? 'إعداد استراتيجية التسويق الرقمي وتحديد الجمهور المستهدف' : 'Stratégie de ciblage et persona marketing',
        isArabic ? 'إنشاء وتدشين الحملات الإعلانية الممولة مع اختبارات A/B' : 'Lancement et optimisation campagnes publicitaires',
        isArabic ? 'تهيئة قنوات البيع والتحويل عبر واتساب وصفحات الهبوط' : 'Entonnoirs de conversion et acquisition leads',
        isArabic ? 'تقارير أداء دورية وتحسين مستمر لعائد الإنفاق الإعلاني (ROAS)' : 'Suivi du retour sur investissement (ROAS)'
      ],
      actionType: 'contact',
      actionBtnText: isArabic ? 'تواصل مع سعد (خبير التسويق) 📈' : 'Contacter Saad (Marketing & Ads)',
      responsiblePerson: {
        name: isArabic ? 'سعد' : 'Saad',
        role: isArabic ? 'خبير التسويق الرقمي وجلب العملاء' : 'Expert Acquisition & Marketing Digital',
        phone: '0780461374',
        avatar: '/images/avatar_saad_cartoon_1786704176319.jpg',
        whatsapp: 'https://wa.me/212780461374?text=' + encodeURIComponent('مرحباً سعد، أود استشارة حول حملات التسويق واكتساب الزبائن لمشروعي عبر IKI STARTUP.')
      }
    }
  ];

  const currentStepData = steps[activeStep - 1];

  return (
    <section id="entrepreneur-roadmap" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs sm:text-sm font-bold">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{isArabic ? 'خريطة طريق المقاول التفاعلية' : 'Roadmap Entrepreneur'}</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo'] tracking-tight">
          {isArabic ? 'مسار انطلاق مشروعك خطوة بخطوة' : 'Les 3 étapes clés pour lancer votre startup'}
        </h2>

        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          {isArabic
            ? 'انقر على أي مرحلة لاستكشاف المهام والمخرجات والتواصل المباشر مع المسؤول المختص في فريقنا.'
            : 'Explorez chaque étape et connectez-vous directement avec le responsable dédié.'}
        </p>
      </div>

      {/* Step Navigation Tabs Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {steps.map((step) => {
          const isActive = activeStep === step.stepNumber;
          const Icon = step.icon;

          return (
            <button
              key={step.stepNumber}
              onClick={() => setActiveStep(step.stepNumber)}
              className={`relative p-4 rounded-2xl border text-right transition-all duration-300 flex items-center justify-between cursor-pointer ${
                isActive
                  ? 'bg-slate-900 border-orange-500 shadow-xl shadow-orange-500/15 scale-[1.02] z-10'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isActive
                      ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-black shadow-md'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold block text-orange-400">
                    {step.tag}
                  </span>
                  <h3 className="text-sm font-bold text-white font-['Cairo']">
                    {step.shortTitle}
                  </h3>
                </div>
              </div>

              {isActive && (
                <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-ping" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Step Detailed Showcase Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-2 border-slate-800 hover:border-orange-500/40 p-6 sm:p-10 shadow-2xl overflow-hidden relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${currentStepData.badgeColor}`}>
                  {currentStepData.tag}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {isArabic ? `المرحلة ${currentStepData.stepNumber} من 3` : `Étape ${currentStepData.stepNumber}/3`}
                </span>
              </div>

              <h3 className="text-xl sm:text-3xl font-extrabold text-white font-['Cairo'] leading-snug">
                {currentStepData.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {currentStepData.description}
              </p>

              {/* Deliverables Grid */}
              <div className="space-y-2.5 pt-2">
                <span className="text-xs font-bold text-orange-400 block font-mono uppercase tracking-wider">
                  {isArabic ? '🎯 أهم المخرجات والنتائج في هذه المرحلة:' : 'Livrables clés de cette étape :'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentStepData.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
                {currentStepData.actionType === 'navigate' && onNavigate ? (
                  <button
                    onClick={() => {
                      onNavigate(currentStepData.targetPage!);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-orange-500/20 hover:scale-[1.02] transition cursor-pointer flex items-center gap-2 font-['Cairo']"
                  >
                    <span>{currentStepData.actionBtnText}</span>
                    <ArrowLeft className="w-4 h-4 text-slate-950" />
                  </button>
                ) : (
                  <a
                    href={currentStepData.responsiblePerson.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-orange-500/20 hover:scale-[1.02] transition cursor-pointer flex items-center gap-2 font-['Cairo']"
                  >
                    <MessageSquare className="w-4 h-4 text-slate-950" />
                    <span>{currentStepData.actionBtnText}</span>
                  </a>
                )}

                <a
                  href={`tel:${currentStepData.responsiblePerson.phone}`}
                  className="px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-orange-400" />
                  <span className="font-mono">{currentStepData.responsiblePerson.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Card: Responsible Lead Person (4 Cols) */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-center">
                <div className="relative w-20 h-20 mx-auto">
                  <img
                    src={currentStepData.responsiblePerson.avatar}
                    alt={currentStepData.responsiblePerson.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-orange-500 shadow-xl shadow-orange-500/20 ring-4 ring-orange-500/10"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-md"></span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">
                    {isArabic ? 'المسؤول المباشر عن المرحلة' : 'Responsable d Étape'}
                  </span>
                  <h4 className="text-lg font-bold text-white font-['Cairo']">
                    {currentStepData.responsiblePerson.name}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {currentStepData.responsiblePerson.role}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-emerald-400 font-bold flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{isArabic ? 'متواجد الآن للمواكبة والاستشارة' : 'Disponible pour accompagnement'}</span>
                </div>

                <a
                  href={currentStepData.responsiblePerson.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-md shadow-emerald-600/20"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'مراسلة عبر واتساب' : 'Message WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
