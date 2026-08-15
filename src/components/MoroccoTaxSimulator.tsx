import React, { useState } from 'react';
import { Language } from '../types';
import { 
  Calculator, 
  Building2, 
  UserCheck, 
  HelpCircle, 
  Check, 
  ShieldCheck, 
  AlertCircle,
  TrendingDown,
  Sparkles,
  ArrowRight,
  Receipt
} from 'lucide-react';

interface MoroccoTaxSimulatorProps {
  language: Language;
  onOpenBookingModal?: () => void;
}

type ActivityType = 'services' | 'commerce' | 'industry';

export const MoroccoTaxSimulator: React.FC<MoroccoTaxSimulatorProps> = ({
  language,
  onOpenBookingModal,
}) => {
  const [revenue, setRevenue] = useState<number>(250000); // 250,000 DH/year default
  const [profitMargin, setProfitMargin] = useState<number>(30); // 30% net margin
  const [activity, setActivity] = useState<ActivityType>('services');
  const [selectedLegalForm, setSelectedLegalForm] = useState<'sarl' | 'auto' | 'both'>('both');

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  // 1. Auto-Entrepreneur Calculations
  const autoMaxLimit = activity === 'commerce' || activity === 'industry' ? 500000 : 200000;
  const isAutoOverLimit = revenue > autoMaxLimit;

  // Tax rates (Loi de Finances Maroc)
  // Commerce/Industry: 0.5% on CA
  // Services: 1% on CA
  const autoTaxRate = activity === 'commerce' || activity === 'industry' ? 0.005 : 0.01;
  const autoAnnualTax = revenue * autoTaxRate;
  const autoAnnualCNSS = 1200; // ~100 DH/month AMO forfaitaire
  const autoTotalCost = autoAnnualTax + autoAnnualCNSS;

  // 2. SARL / SARL AU Calculations
  // Net taxable profit
  const netTaxableProfit = revenue * (profitMargin / 100);
  
  // IS (Impôt sur les Sociétés) progressif Maroc:
  // <= 300,000 DH : 10%
  // 300,001 - 1,000,000 DH : 20%
  // > 1,000,000 DH : 35%
  let sarlIS = 0;
  if (netTaxableProfit <= 300000) {
    sarlIS = netTaxableProfit * 0.10;
  } else if (netTaxableProfit <= 1000000) {
    sarlIS = 30000 + (netTaxableProfit - 300000) * 0.20;
  } else {
    sarlIS = 30000 + 140000 + (netTaxableProfit - 1000000) * 0.35;
  }

  // Cotisation Minimale (0.5% du CA)
  const sarlCotisationMinimale = revenue * 0.005;
  const sarlFinalTax = Math.max(sarlIS, sarlCotisationMinimale);

  // Accounting & Legal Secretary fees (estimate ~8,000 to 12,000 DH/year)
  const sarlAccountantFees = 9600; // 800 DH/month
  const sarlTotalCost = sarlFinalTax + sarlAccountantFees;

  // Verdict & Recommendation
  const getRecommendation = () => {
    if (isAutoOverLimit) {
      return {
        winner: 'sarl',
        title: isAr ? 'الخيار الإلزامي والمثالي: شركة SARL / SARL AU' : isFr ? 'Option Obligatoire & Recommandée : SARL / SARL AU' : 'Mandatory & Optimal: SARL / SARL AU',
        desc: isAr 
          ? `رقم معاملاتك المتوقع (${revenue.toLocaleString()} درهم) يتجاوز السقف القانوني للمقاول الذاتي (${autoMaxLimit.toLocaleString()} درهم). تأسيس شركة SARL يمنحك مصداقية قانونية، حماية للذمة المالية، وإمكانية الفوترة للشركات الكبرى.`
          : isFr
          ? `Votre CA prévisionnel (${revenue.toLocaleString()} DH) dépasse le plafond légal de l'Auto-Entrepreneur (${autoMaxLimit.toLocaleString()} DH). La SARL protège votre patrimoine et facilite la facturation B2B.`
          : `Your projected revenue (${revenue.toLocaleString()} DH) exceeds the Auto-Entrepreneur ceiling (${autoMaxLimit.toLocaleString()} DH). SARL protects your assets and enables B2B billing.`
      };
    } else if (revenue < 100000 && activity === 'services') {
      return {
        winner: 'auto',
        title: isAr ? 'الخيار الأنسب للبدء: المقاول الذاتي (Auto-Entrepreneur)' : isFr ? 'Option Idéale pour Démarrer : Auto-Entrepreneur' : 'Best to Start: Auto-Entrepreneur',
        desc: isAr
          ? 'في بداية المشروع وتجربة السوق برقم معاملات منخفض، يمنحك المقاول الذاتي بساطة في التسيير وبدون إلزامية مسك محاسبة معقدة أو مصاريف تأسيس مرتفعة.'
          : isFr
          ? 'Pour tester le marché avec peu de charges fixes, le statut Auto-Entrepreneur offre souplesse administrative et fiscalité ultra-réduite.'
          : 'To test the market with minimal fixed costs, Auto-Entrepreneur offers administrative simplicity and very low taxes.'
      };
    } else {
      return {
        winner: 'sarl',
        title: isAr ? 'الخيار الاستراتيجي الأفضل: شركة SARL' : isFr ? 'Option Stratégique Conseillée : SARL' : 'Best Strategic Option: SARL',
        desc: isAr
          ? 'شركة SARL تمكنك من خصم كافة المصاريف والتكاليف المهنية والاستفادة من استرجاع الضريبة على القيمة المضافة (TVA) وجلب شركاء ومستثمرين.'
          : isFr
          ? 'La SARL permet de déduire l\'ensemble de vos charges professionnelles, de récupérer la TVA et d\'accueillir des associés.'
          : 'SARL allows deduction of all business expenses, TVA recovery, and welcoming future equity partners.'
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/10 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-800/80 pb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5" />
            {isAr ? 'محاكي الضرائب المغربي 2026' : isFr ? 'Simulateur Fiscal Maroc 2026' : 'Morocco Tax & Legal Simulator'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? 'مقارنة الضرائب والتكاليف (SARL vs Auto-Entrepreneur)' : isFr ? 'Comparateur Fiscal & Social (SARL vs Auto-Entrepreneur)' : 'Tax & Costs Comparison (SARL vs Self-Employed)'}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {isAr 
              ? 'احسب بدقة التزاماتك الضريبية ومستحقات CNSS ومصاريف التسيير لاختيار الشكل القانوني الأنسب'
              : isFr 
              ? 'Estimez avec précision l\'IS, la cotisation minimale, l\'AMO et les frais de comptabilité'
              : 'Accurately estimate corporate tax, minimal contribution, AMO health insurance, and fees'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 relative z-10">
        {/* Revenue Slider */}
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {isAr ? 'رقم المعاملات السنوي المتوقع' : isFr ? 'Chiffre d\'Affaires Annuel Prévu' : 'Projected Annual Revenue'}
            </label>
            <span className="text-lg font-black text-orange-400">
              {revenue.toLocaleString()} <span className="text-xs font-normal text-slate-400">DH</span>
            </span>
          </div>

          <input
            type="range"
            min="30000"
            max="1500000"
            step="10000"
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />

          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>30,000 DH</span>
            <span>750,000 DH</span>
            <span>1,500,000+ DH</span>
          </div>
        </div>

        {/* Profit Margin Slider */}
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {isAr ? 'هامش الربح الصافي المتوقع' : isFr ? 'Marge Nette Estimée' : 'Estimated Net Margin'}
            </label>
            <span className="text-lg font-black text-sky-400">
              {profitMargin}%
            </span>
          </div>

          <input
            type="range"
            min="10"
            max="70"
            step="5"
            value={profitMargin}
            onChange={(e) => setProfitMargin(Number(e.target.value))}
            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />

          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>10% (تجارة وتوزيع)</span>
            <span>35% (معدل عام)</span>
            <span>70% (استشارات وبرمجة)</span>
          </div>
        </div>

        {/* Activity Sector Picker */}
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
            {isAr ? 'طبيعة النشاط المهني' : isFr ? 'Secteur d\'Activité' : 'Industry Sector'}
          </label>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'services', label: isAr ? 'خدمات رقمية' : isFr ? 'Services' : 'Services' },
              { id: 'commerce', label: isAr ? 'تجارة وإلكتروني' : isFr ? 'Commerce' : 'Commerce' },
              { id: 'industry', label: isAr ? 'صناعة وحرف' : isFr ? 'Artisanat' : 'Industry' },
            ].map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActivity(sec.id as ActivityType)}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  activity === sec.id
                    ? 'bg-orange-500/20 border-orange-500 text-orange-300 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 mt-1">
            {activity === 'services' 
              ? (isAr ? 'سقف المقاول الذاتي للخدمات: 200,000 درهم سنوياً' : 'Plafond Auto-Entrepreneur Services : 200,000 DH/an')
              : (isAr ? 'سقف المقاول الذاتي للتجارة: 500,000 درهم سنوياً' : 'Plafond Auto-Entrepreneur Commerce : 500,000 DH/an')}
          </p>
        </div>
      </div>

      {/* Direct Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 relative z-10">
        {/* Card 1: Auto-Entrepreneur */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isAutoOverLimit
            ? 'bg-slate-950/40 border-red-500/30 opacity-70'
            : 'bg-gradient-to-b from-slate-950 to-slate-900 border-slate-700/80 shadow-xl'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base sm:text-lg">
                  {isAr ? 'المقاول الذاتي (Auto-Entrepreneur)' : isFr ? 'Statut Auto-Entrepreneur' : 'Auto-Entrepreneur Status'}
                </h4>
                <span className="text-xs text-slate-400">
                  {isAr ? 'نظام مبسط للأفراد' : isFr ? 'Régime individuel allégé' : 'Simplified individual regime'}
                </span>
              </div>
            </div>

            {isAutoOverLimit ? (
              <span className="px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-[11px] font-bold">
                {isAr ? 'تجاوز السقف' : isFr ? 'Plafond Dépassé' : 'Limit Exceeded'}
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-bold">
                {isAr ? 'متاح ومؤهل' : isFr ? 'Éligible' : 'Eligible'}
              </span>
            )}
          </div>

          <div className="space-y-3 py-3 border-y border-slate-800 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'الضريبة على رقم المعاملات:' : isFr ? 'Impôt sur le CA :' : 'Tax on Revenue:'}</span>
              <span className="font-mono font-bold text-white">
                {isAutoOverLimit ? '---' : `${Math.round(autoAnnualTax).toLocaleString()} DH/an`}
                <span className="text-xs text-slate-400 font-normal ml-1">({autoTaxRate * 100}%)</span>
              </span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'التغطية الصحية الإجبارية (AMO):' : isFr ? 'Cotisation AMO Forfaitaire :' : 'Mandatory AMO Insurance:'}</span>
              <span className="font-mono font-bold text-white">
                {isAutoOverLimit ? '---' : `~${autoAnnualCNSS} DH/an`}
              </span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'أتعاب المحاسب القانوني:' : isFr ? 'Frais Comptable Obligatoire :' : 'Accountant Fees:'}</span>
              <span className="font-mono text-emerald-400 font-bold">
                {isAr ? '0 درهم (غير ملزم)' : isFr ? '0 DH (Non requis)' : '0 DH (Not required)'}
              </span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <span className="text-xs text-slate-400">{isAr ? 'الكلفة السنوية الإجمالية:' : isFr ? 'Coût Annuel Global :' : 'Total Annual Cost:'}</span>
            <span className="text-2xl font-black text-amber-400 font-mono">
              {isAutoOverLimit ? 'غير متاح' : `${Math.round(autoTotalCost).toLocaleString()} DH`}
            </span>
          </div>
        </div>

        {/* Card 2: SARL / SARL AU */}
        <div className="p-6 rounded-3xl bg-gradient-to-b from-slate-950 to-slate-900 border-2 border-orange-500/40 shadow-[0_0_30px_rgba(249,115,22,0.15)] relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base sm:text-lg">
                  {isAr ? 'شركة SARL / SARL AU' : isFr ? 'Société SARL / SARL AU' : 'SARL / Single-Member LLC'}
                </h4>
                <span className="text-xs text-slate-400">
                  {isAr ? 'شخصية معنوية وحماية للذمة' : isFr ? 'Personnalité morale & crédibilité' : 'Legal personality & credibility'}
                </span>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-[11px] font-bold">
              {isAr ? 'المفضلة للمقاولات' : isFr ? 'Recommandé Pro' : 'Recommended'}
            </span>
          </div>

          <div className="space-y-3 py-3 border-y border-slate-800 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'الضريبة على الشركات (IS):' : isFr ? 'Impôt sur les Sociétés (IS) :' : 'Corporate Tax (IS):'}</span>
              <span className="font-mono font-bold text-white">
                ~{Math.round(sarlFinalTax).toLocaleString()} DH/an
                <span className="text-xs text-slate-400 font-normal ml-1">({netTaxableProfit <= 300000 ? '10%' : '20%'})</span>
              </span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'الحد الأدنى للضريبة (Cotisation Min):' : isFr ? 'Cotisation Minimale (0.5%) :' : 'Minimal Contribution (0.5%):'}</span>
              <span className="font-mono text-slate-300">
                {Math.round(sarlCotisationMinimale).toLocaleString()} DH
              </span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>{isAr ? 'أتعاب المتابعة المحاسبية:' : isFr ? 'Tenue Comptable & Bilans :' : 'Annual Accounting Fees:'}</span>
              <span className="font-mono text-slate-300">
                ~{sarlAccountantFees.toLocaleString()} DH/an
              </span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <span className="text-xs text-slate-400">{isAr ? 'الكلفة السنوية التقديرية:' : isFr ? 'Coût Annuel Estimatif :' : 'Estimated Annual Cost:'}</span>
            <span className="text-2xl font-black text-orange-400 font-mono">
              ~{Math.round(sarlTotalCost).toLocaleString()} DH
            </span>
          </div>
        </div>
      </div>

      {/* Strategic Recommendation Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-700/80 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>{recommendation.title}</span>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {recommendation.desc}
          </p>
        </div>

        {onOpenBookingModal && (
          <button
            onClick={onOpenBookingModal}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            {isAr ? 'استشر خبيرنا القانوني مجاناً' : isFr ? 'Consulter un expert IKI' : 'Free Expert Legal Audit'}
          </button>
        )}
      </div>
    </div>
  );
};
