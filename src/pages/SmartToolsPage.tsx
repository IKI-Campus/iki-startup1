import React from 'react';
import { Language, PageId } from '../types';
import { SmartToolsSuite } from '../components/SmartToolsSuite';
import { 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  Calculator, 
  FileText, 
  Building2, 
  Calendar, 
  Layers,
  ArrowRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

interface SmartToolsPageProps {
  language: Language;
  setCurrentPage: (page: PageId) => void;
  onOpenBookingModal?: () => void;
}

export const SmartToolsPage: React.FC<SmartToolsPageProps> = ({
  language,
  setCurrentPage,
  onOpenBookingModal,
}) => {
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const highlights = [
    {
      icon: Sparkles,
      title: isAr ? 'تشخيص الجاهزية' : isFr ? 'Score de Maturité' : 'Readiness Diagnostic',
      desc: isAr ? 'فحص نضج فكرة مشروعك ونقاط القوة والضعف في دقيقتين' : isFr ? 'Évaluez la maturité de votre projet en 2 minutes' : 'Evaluate your idea maturity and gaps in 2 minutes',
    },
    {
      icon: Calculator,
      title: isAr ? 'محاكاة الضرائب' : isFr ? 'Simulation Fiscale' : 'Tax Simulator',
      desc: isAr ? 'مقارنة دقيقة بين SARL والمقاول الذاتي وحساب IS و CNSS' : isFr ? 'Comparatif SARL vs Auto-entrepreneur avec IS & cotisations' : 'Accurate SARL vs Self-employed comparison with IS & CNSS',
    },
    {
      icon: FileText,
      title: isAr ? 'مخطط Lean Canvas' : isFr ? 'Business Model Canvas' : 'Lean Model Canvas',
      desc: isAr ? 'بناء خطة عمل متكاملة من 9 أركان مع تصدير وطباعة PDF فوري' : isFr ? 'Générez et exportez votre modèle économique en PDF' : 'Build a 9-box business plan with instant PDF download',
    },
    {
      icon: Building2,
      title: isAr ? 'تتبع ملف التأسيس' : isFr ? 'Suivi de Création' : 'Live Formation Tracker',
      desc: isAr ? 'متابعة مسار السجل التجاري والمحكمة والشهادة السلبية مباشرة' : isFr ? 'Suivi en direct de votre dossier OMPIC, RC et DGI' : 'Track your OMPIC, Commercial Court & Tax filing in real time',
    },
    {
      icon: Calendar,
      title: isAr ? 'حجز موعد استشاري' : isFr ? 'Rendez-vous Conseil' : 'Expert Advisory Session',
      desc: isAr ? 'جلسة فردية مع مستشار قانوني أو ضريبي أو تسويقي عبر Google Meet' : isFr ? 'Session 1-à-1 avec nos juristes et experts via Google Meet' : '1-on-1 direct session with senior legal & growth advisors',
    },
    {
      icon: Layers,
      title: isAr ? 'حاسبة رأس المال' : isFr ? 'Calculateur de Budget' : 'Cost & Capital Estimator',
      desc: isAr ? 'تقدير تكاليف التأسيس والمقر والتسويق ورأس المال التشغيلي' : isFr ? 'Estimez le capital initial requis pour lancer sereinement' : 'Estimate setup, office, marketing & launch runway budget',
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 text-slate-100 relative">
      {/* Background Accent Gradients */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-orange-500/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Page Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/15 via-amber-500/15 to-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Zap className="w-4 h-4 text-orange-400 animate-pulse" />
            <span>{isAr ? 'منظومة الأدوات والمحاكيات الرقمية للمقاولين' : isFr ? 'Suite d\'Outils & Simulateurs Intelligents' : 'Interactive Startup Intelligence & Diagnostic Hub'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            {isAr ? (
              <>
                أدوات ذكية تقود مشروعك من <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">الفكرة إلى النجاح</span>
              </>
            ) : isFr ? (
              <>
                Des outils intelligents pour accélérer votre <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">Création d'Entreprise</span>
              </>
            ) : (
              <>
                Smart Tools to Launch Your Startup with <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">Clarity & Confidence</span>
              </>
            )}
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {isAr
              ? 'مجموعة متكاملة ومجانية من المحاكيات الجبائية، أدوات تشخيص نضج الفكرة، مولدات نماذج الأعمال، وتتبع مراحل التأسيس الميدانية بالمغرب.'
              : isFr
              ? 'Un ensemble complet de simulateurs fiscaux, diagnostics de maturité, générateurs de modèles économiques et suivi de création au Maroc.'
              : 'A complete suite of fiscal simulators, readiness diagnostics, business canvas generators, and live formation trackers in Morocco.'}
          </p>

          {/* Quick Value Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center flex flex-col items-center justify-center space-y-1.5 hover:border-orange-500/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{h.title}</h4>
                </div>
              );
            })}
          </div>
        </div>

        {/* Embedded Interactive Tools Suite */}
        <SmartToolsSuite
          language={language}
          onOpenBookingModal={onOpenBookingModal}
          setCurrentPage={setCurrentPage}
        />

        {/* Bottom Fast Assistance Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-8 sm:p-10 shadow-2xl relative overflow-hidden text-center sm:text-left rtl:sm:text-right flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {isAr ? 'هل تحتاج إلى مواكبة شخصية مخصصة لمشروعك؟' : isFr ? 'Besoin d\'un accompagnement sur-mesure ?' : 'Need dedicated hands-on startup mentorship?'}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isAr
                ? 'فريق خبرائنا القانونيين والماليين والتقنيين رهن إشارتك لمراجعة مخطط عملك وبدء إجراءات التأسيس فوراً.'
                : isFr
                ? 'Nos experts juridiques, fiscaux et digitaux sont à votre disposition pour concrétiser votre projet.'
                : 'Our legal, financial, and growth specialists are ready to review your plan and handle full formation.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => {
                if (onOpenBookingModal) {
                  onOpenBookingModal();
                } else {
                  setCurrentPage('services');
                }
              }}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-sm shadow-lg shadow-orange-500/25 transition-all cursor-pointer transform hover:scale-[1.02]"
            >
              {isAr ? 'حجز جلسة استشارية مجانية' : isFr ? 'Réserver une Session Gratuite' : 'Book Free Discovery Call'}
            </button>
            <button
              onClick={() => setCurrentPage('services')}
              className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all cursor-pointer"
            >
              {isAr ? 'استعراض باقات التأسيس' : isFr ? 'Découvrir nos Packs' : 'View Formation Packages'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
