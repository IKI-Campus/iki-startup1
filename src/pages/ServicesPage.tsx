import React, { useState } from 'react';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import { servicePackages } from '../data/mockData';
import { StartupCostCalculator } from '../components/StartupCostCalculator';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Sparkles,
  Video,
  User,
  Phone,
  Mail,
  ShieldCheck,
  CreditCard,
  Zap,
  ChevronLeft,
  ChevronRight,
  Send,
  MessageSquare,
  Building,
  Rocket,
  Palette,
  Code,
  LineChart
} from 'lucide-react';

interface ServicesPageProps {
  language: Language;
  setCurrentPage: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ language, setCurrentPage }) => {
  const t = translations[language];

  // Booking Calendar State
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-15');
  const [selectedTime, setSelectedTime] = useState<string>('11:00');
  const [serviceType, setServiceType] = useState<string>('creation');
  const [bookingStep, setBookingStep] = useState<number>(1);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectIdea, setProjectIdea] = useState('');

  const timeSlots = ['10:00', '11:00', '14:00', '15:30', '17:00', '19:00'];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep(3); // Success step
  };

  const detailedServices = [
    {
      title: {
        ar: 'التوجيه والإرشاد الريادي (Mentorship)',
        fr: 'Mentorat & Orientation Entrepreneuriale',
        en: 'Entrepreneurial Mentorship & Guidance'
      },
      icon: <Rocket className="w-6 h-6 text-orange-400" />,
      desc: {
        ar: 'جلسات فردية مع مستشاري أعمال لتنقيح الفكرة، اختيار نموذج العمل التجاري، وتفادي الأخطاء الشائعة في البدايات.',
        fr: 'Sessions individuelles avec des conseillers pour affiner votre idée, choisir le Business Model et éviter les erreurs.',
        en: '1-on-1 sessions with business advisors to refine your idea, choose a business model, and avoid common pitfalls.'
      },
      points: {
        ar: ['جلسات زوم تفاعلية 1-on-1', 'إعداد Lean Canvas مجاناً', 'تحليل نقاط القوة والمخاطر'],
        fr: ['Sessions Zoom interactives 1-on-1', 'Modèle Lean Canvas gratuit', 'Analyse SWOT & gestion des risques'],
        en: ['1-on-1 interactive Zoom sessions', 'Free Lean Canvas setup', 'SWOT & risk analysis']
      }
    },
    {
      title: {
        ar: 'تصميم الهوية البصرية (Visual Identity)',
        fr: 'Design d Identité Visuelle',
        en: 'Visual Identity & Branding'
      },
      icon: <Palette className="w-6 h-6 text-purple-400" />,
      desc: {
        ar: 'إبتكار شعار فريد، كتاب قواعد الهوية (Brand Guidelines)، الألوان والخطوط الرسومية التي تجعل براندك يبرز بالاحترافية.',
        fr: 'Création de logo unique, charte graphique (Brand Guidelines), couleurs et typographies pour faire briller votre marque.',
        en: 'Crafting unique logos, brand guidelines, color palettes, and typography to make your brand stand out.'
      },
      points: {
        ar: ['شعار متجه أصلي 100%', 'دليل الهوية الكامل', 'نماذج السوشيال ميديا والجرافيك'],
        fr: ['Logo vectoriel 100% original', 'Charte graphique complète', 'Templates réseaux sociaux & visuels'],
        en: ['100% vector original logo', 'Complete brand identity book', 'Social media graphic templates']
      }
    },
    {
      title: {
        ar: 'تطوير المنصات والمواقع (Web Development)',
        fr: 'Développement Web & Plateformes',
        en: 'Web & Platform Development'
      },
      icon: <Code className="w-6 h-6 text-emerald-400" />,
      desc: {
        ar: 'برمجة موقع أو تطبيق إلكتروني سريع، متوافق مع الجوال، مع دمج وسائل الدفع والنطاق الرسمي وخادوم فائق السرعة.',
        fr: 'Développement de site ou d application ultra-rapide, responsive, avec paiement en ligne et serveur sécurisé.',
        en: 'Building high-speed responsive websites or web apps with integrated payment gateways and secure hosting.'
      },
      points: {
        ar: ['تصميم عالي السرعة Responsive', 'ربط مع وسائل الدفع والتوصيل', 'حماية وشفرة SSL مجانية'],
        fr: ['Design Responsive ultra-rapide', 'Intégration paiement & livraison', 'Sécurité SSL gratuite'],
        en: ['Responsive high-speed design', 'Payment & logistics integration', 'Free SSL encryption']
      }
    },
    {
      title: {
        ar: 'التسويق وجذب العملاء (Growth Marketing)',
        fr: 'Marketing Digital & Acquisition',
        en: 'Growth Marketing & Acquisition'
      },
      icon: <LineChart className="w-6 h-6 text-amber-400" />,
      desc: {
        ar: 'بناء خطة تسويقية متكاملة، إدارة الإعلانات الممولة (Meta, Google, TikTok)، وجذب المبيعات الأولى لمشروعك.',
        fr: 'Élaboration d un plan marketing digital, gestion des campagnes (Meta, Google, TikTok) et acquisition des premiers clients.',
        en: 'Crafting growth marketing strategies, managing ad campaigns (Meta, Google, TikTok), and acquiring your first paying clients.'
      },
      points: {
        ar: ['استهداف العميل المثالي', 'إدارك وتصميم الإعلانات الممولة', 'تقارير أداء وتحليل المبيعات'],
        fr: ['Ciblage client idéal', 'Gestion des publicités sponsorisées', 'Rapports de performance & conversion'],
        en: ['Ideal customer targeting', 'Paid ads management & creative', 'Sales performance & analytics reports']
      }
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* HEADER HERO */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
          <Zap className="w-4 h-4" />
          <span>{t.servicesHeroBadge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white font-['Cairo'] leading-tight">
          {t.servicesHeroTitle}
        </h1>

        <p className="text-slate-300 text-base sm:text-lg">
          {t.servicesHeroSubtitle}
        </p>
      </div>

      {/* DETAILED SERVICES CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {detailedServices.map((s, idx) => (
          <div key={idx} className="glass-card rounded-3xl p-8 space-y-4 border border-slate-800 hover:border-orange-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
              {s.icon}
            </div>
            <h3 className="text-xl font-bold text-white font-['Cairo']">{s.title[language]}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{s.desc[language]}</p>
            <ul className="space-y-2 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
              {s.points[language].map((p, pIdx) => (
                <li key={pIdx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* STARTUP BUDGET ESTIMATOR */}
      <StartupCostCalculator
        language={language}
        onOpenBookingModal={() => {
          const el = document.getElementById('booking-widget');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* EMBEDDED INTEGRATED BOOKING CALENDLY STYLE WIDGET */}
      <section id="booking-widget" className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              {t.bookingTitle}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white font-['Cairo']">
              {t.bookingTitle}
            </h2>
            <p className="text-slate-400 text-sm">
              {t.bookingSubtitle}
            </p>
          </div>

          {/* Steps Indicator */}
          <div className="flex items-center justify-center gap-4 text-xs font-bold text-slate-400 border-b border-slate-800 pb-6">
            <div className={`flex items-center gap-2 ${bookingStep >= 1 ? 'text-orange-400' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${bookingStep >= 1 ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800'}`}>1</span>
              <span>{t.bookingStep1}</span>
            </div>
            <span className="text-slate-700">—</span>
            <div className={`flex items-center gap-2 ${bookingStep >= 2 ? 'text-orange-400' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${bookingStep >= 2 ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800'}`}>2</span>
              <span>{t.bookingStep2}</span>
            </div>
            <span className="text-slate-700">—</span>
            <div className={`flex items-center gap-2 ${bookingStep === 3 ? 'text-emerald-400' : ''}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${bookingStep === 3 ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800'}`}>3</span>
              <span>{t.bookingStep3}</span>
            </div>
          </div>

          {/* STEP 1: Date, Time & Service Selection */}
          {bookingStep === 1 && (
            <div className="space-y-8 animate-in fade-in">
              {/* Select Service Type */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-300">{t.selectServiceTypeLabel}</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setServiceType('ideation')}
                    className={`p-4 rounded-2xl border text-right transition cursor-pointer ${
                      serviceType === 'ideation'
                        ? 'bg-orange-500/20 border-orange-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="block text-xs text-orange-400 font-bold">
                      {language === 'ar' ? 'جلسة تقييم الفكرة' : language === 'fr' ? 'Session d Évaluation' : 'Idea Assessment'}
                    </span>
                    <span className="block text-base font-bold font-['Cairo'] text-white mt-1">
                      {language === 'ar' ? '30 دقيقة • مجانية' : language === 'fr' ? '30 min • Gratuit' : '30 min • Free'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setServiceType('creation')}
                    className={`p-4 rounded-2xl border text-right transition cursor-pointer ${
                      serviceType === 'creation'
                        ? 'bg-orange-500/20 border-orange-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="block text-xs text-orange-400 font-bold">
                      {language === 'ar' ? 'استشارة التأسيس الشاملة' : language === 'fr' ? 'Consultation Création' : 'Full Formation Mentorship'}
                    </span>
                    <span className="block text-base font-bold font-['Cairo'] text-white mt-1">
                      {language === 'ar' ? '60 دقيقة • مخصصة' : language === 'fr' ? '60 min • Sur-mesure' : '60 min • Tailored'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setServiceType('growth')}
                    className={`p-4 rounded-2xl border text-right transition cursor-pointer ${
                      serviceType === 'growth'
                        ? 'bg-orange-500/20 border-orange-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="block text-xs text-orange-400 font-bold">
                      {language === 'ar' ? 'خطة النمو والتسويق' : language === 'fr' ? 'Plan de Croissance' : 'Growth & Scaling Plan'}
                    </span>
                    <span className="block text-base font-bold font-['Cairo'] text-white mt-1">
                      {language === 'ar' ? '60 دقيقة • متقدمة' : language === 'fr' ? '60 min • Avancé' : '60 min • Advanced'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {/* Date Input */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-300">{t.selectDateLabel}</label>
                  <input
                    type="date"
                    value={selectedDate}
                    min="2026-08-14"
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white text-base focus:outline-none focus:border-orange-500"
                  />
                  <p className="text-[11px] text-slate-500">{t.sessionsAvailableNote}</p>
                </div>

                {/* Time Slots */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-300">{t.selectTimeLabel}</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 rounded-xl border text-xs font-mono font-bold transition cursor-pointer ${
                          selectedTime === time
                            ? 'bg-orange-500 text-slate-950 border-orange-400 shadow-md'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookingStep(2)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl hover:scale-[1.01] transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{t.continueDataBtn}</span>
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* STEP 2: Founder Details */}
          {bookingStep === 2 && (
            <form onSubmit={handleBookingSubmit} className="space-y-6 animate-in fade-in">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>{t.chosenSlotLabel} <strong className="text-orange-400 dir-ltr inline-block">{selectedDate}</strong> - <strong className="text-orange-400 dir-ltr inline-block">{selectedTime}</strong></span>
                <button type="button" onClick={() => setBookingStep(1)} className="text-orange-400 underline">{t.changeSlotBtn}</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.fullNameLabel}</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Youssef El Alami"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.emailLabel}</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.phoneLabel}</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 661 000 000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.projectScopeLabel}</label>
                  <input
                    type="text"
                    value={projectIdea}
                    onChange={(e) => setProjectIdea(e.target.value)}
                    placeholder="e.g. E-commerce, SaaS, Agency..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setBookingStep(1)}
                  className="w-1/3 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                >
                  {t.backBtn}
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl hover:scale-[1.01] transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>{t.confirmBookingBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Success Confirmation */}
          {bookingStep === 3 && (
            <div className="text-center py-10 space-y-6 bg-slate-950 rounded-3xl p-8 border border-emerald-500/30 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-3xl font-bold text-white font-['Cairo']">
                {t.bookingSuccessTitle}
              </h3>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 max-w-md mx-auto text-sm space-y-2 text-right">
                <div className="flex justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                  <span>{t.fullNameLabel}:</span>
                  <strong className="text-white">{fullName}</strong>
                </div>
                <div className="flex justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                  <span>{t.chosenSlotLabel}</span>
                  <strong className="text-orange-400 dir-ltr">{selectedDate} - {selectedTime}</strong>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{t.sessionLinkNote}</span>
                </div>
              </div>

              <p className="text-slate-300 text-sm max-w-md mx-auto">
                {t.bookingSuccessMsg} (<span className="text-orange-400 font-bold dir-ltr">{email}</span>)
              </p>

              <button
                onClick={() => setBookingStep(1)}
                className="px-8 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                {t.bookAnotherBtn}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
