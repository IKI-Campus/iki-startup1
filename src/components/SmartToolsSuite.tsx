import React, { useState } from 'react';
import { Language, PageId } from '../types';
import { StartupReadinessQuiz } from './StartupReadinessQuiz';
import { MoroccoTaxSimulator } from './MoroccoTaxSimulator';
import { BusinessModelCanvasBuilder } from './BusinessModelCanvasBuilder';
import { CompanyCreationTracker } from './CompanyCreationTracker';
import { InstantConsultationBooking } from './InstantConsultationBooking';
import { StartupCostCalculator } from './StartupCostCalculator';
import { 
  Sparkles, 
  HelpCircle, 
  Calculator, 
  FileText, 
  Building2, 
  Calendar, 
  Layers, 
  Zap,
  ArrowRight,
  TrendingUp,
  Search
} from 'lucide-react';

interface SmartToolsSuiteProps {
  language: Language;
  onOpenBookingModal?: () => void;
  setCurrentPage?: (page: PageId) => void;
}

type ToolTab = 'quiz' | 'tax' | 'canvas' | 'tracker' | 'booking' | 'calculator';

export const SmartToolsSuite: React.FC<SmartToolsSuiteProps> = ({
  language,
  onOpenBookingModal,
  setCurrentPage,
}) => {
  const [activeTab, setActiveTab] = useState<ToolTab>('quiz');

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const tools = [
    {
      id: 'quiz' as ToolTab,
      label: isAr ? 'جاهزية المشروع' : isFr ? 'Score de Maturité' : 'Readiness Score',
      icon: Sparkles,
      color: 'from-orange-500 to-amber-500',
      badge: isAr ? 'تشخيص ذكي' : isFr ? 'Diagnostic' : 'Smart Quiz',
      desc: isAr ? 'اختبار فوري في 2 دقيقة' : isFr ? 'Test express en 2 min' : '2-minute fast quiz'
    },
    {
      id: 'tax' as ToolTab,
      label: isAr ? 'محاكي الضرائب' : isFr ? 'Simulateur Fiscal' : 'Tax Simulator',
      icon: Calculator,
      color: 'from-emerald-500 to-teal-500',
      badge: isAr ? 'SARL vs Auto' : isFr ? 'SARL vs Auto' : 'SARL vs Self',
      desc: isAr ? 'حساب IS و CNSS' : isFr ? 'Calcul IS & charges' : 'IS & Tax calculations'
    },
    {
      id: 'canvas' as ToolTab,
      label: isAr ? 'Lean Canvas' : isFr ? 'Business Canvas' : 'Business Canvas',
      icon: FileText,
      color: 'from-sky-500 to-blue-500',
      badge: isAr ? 'خطة العمل' : isFr ? 'Matrice 9 Blocs' : '9-Box Plan',
      desc: isAr ? 'توليد وطباعة PDF' : isFr ? 'Export PDF instantané' : 'Instant PDF Export'
    },
    {
      id: 'tracker' as ToolTab,
      label: isAr ? 'تتبع تأسيس الشركة' : isFr ? 'Suivi Dossier Création' : 'Formation Tracker',
      icon: Building2,
      color: 'from-cyan-500 to-teal-500',
      badge: isAr ? 'مباشر' : isFr ? 'En direct' : 'Live Portal',
      desc: isAr ? 'OMPIC، المحكمة، الضرائب' : isFr ? 'OMPIC, RC, DGI' : 'OMPIC, RC, DGI'
    },
    {
      id: 'booking' as ToolTab,
      label: isAr ? 'حجز استشارة' : isFr ? 'Prise de RDV' : 'Book Advisory',
      icon: Calendar,
      color: 'from-pink-500 to-rose-500',
      badge: isAr ? 'Google Meet' : isFr ? 'Google Meet' : 'Google Meet',
      desc: isAr ? 'لقاء فوري مع الخبراء' : isFr ? 'Session 1-to-1' : '1-on-1 Consultation'
    },
    {
      id: 'calculator' as ToolTab,
      label: isAr ? 'حاسبة التكاليف' : isFr ? 'Calculateur Coûts' : 'Cost Estimator',
      icon: Layers,
      color: 'from-purple-500 to-indigo-500',
      badge: isAr ? 'ميزانية كاملة' : isFr ? 'Budget Global' : 'Full Budget',
      desc: isAr ? 'تقدير رأس مال الانطلاق' : isFr ? 'Estimation lancement' : 'Startup launch budget'
    }
  ];

  return (
    <section id="smart-tools" className="relative py-12 scroll-mt-28">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
          <Zap className="w-3.5 h-3.5" />
          {isAr ? 'مختبر ريادة الأعمال والأدوات الذكية' : isFr ? 'Hub d\'Outils Intelligents pour Startups' : 'Interactive Startup Intelligence Hub'}
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
          {isAr ? 'كل ما يحتاجه المقاول في منصة واحدة' : isFr ? 'L\'Écosystème Digital Complet du Fondateur' : 'Everything Moroccan Founders Need to Launch'}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
          {isAr 
            ? 'مجموعة من الأدوات التفاعلية المبتكرة لحساب الضرائب، فحص جاهزية الفكرة، بناء مخطط العمل، وتتبع مراحل التأسيس رسمياً.' 
            : isFr 
            ? 'Des simulateurs financiers, diagnostics stratégiques et outils de suivi pour accélérer la création de votre entreprise.'
            : 'Interactive financial simulators, strategic diagnostics, and live tracking to accelerate your startup launch.'}
        </p>
      </div>

      {/* Tabs Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {tools.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;

            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-between text-center cursor-pointer group relative overflow-hidden ${
                  isActive
                    ? 'bg-slate-900 border-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.25)]'
                    : 'bg-slate-950/60 hover:bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Active Indicator Top Stripe */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
                )}

                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${
                  isActive
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md'
                    : 'bg-slate-800 text-slate-400 group-hover:text-white'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-0.5">
                  <h4 className={`text-xs sm:text-sm font-bold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300'
                  }`}>
                    {t.label}
                  </h4>
                  <span className="text-[10px] text-slate-500 block">
                    {t.desc}
                  </span>
                </div>

                <span className={`mt-2 px-2 py-0.5 rounded-md text-[9px] font-bold ${
                  isActive
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}>
                  {t.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE TOOL VIEWPORT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'quiz' && (
          <StartupReadinessQuiz
            language={language}
            onOpenBookingModal={onOpenBookingModal}
          />
        )}

        {activeTab === 'tax' && (
          <MoroccoTaxSimulator
            language={language}
            onOpenBookingModal={onOpenBookingModal}
          />
        )}

        {activeTab === 'canvas' && (
          <BusinessModelCanvasBuilder
            language={language}
          />
        )}

        {activeTab === 'tracker' && (
          <CompanyCreationTracker
            language={language}
            onOpenBookingModal={onOpenBookingModal}
          />
        )}

        {activeTab === 'booking' && (
          <InstantConsultationBooking
            language={language}
          />
        )}

        {activeTab === 'calculator' && (
          <StartupCostCalculator
            language={language}
            onOpenBookingModal={onOpenBookingModal}
          />
        )}
      </div>
    </section>
  );
};
