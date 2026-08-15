import React, { useState } from 'react';
import { PageId, Language } from '../types';
import { translations } from '../data/translations';
import { servicePackages, testimonials, articles } from '../data/mockData';
import { StartupCostCalculator } from '../components/StartupCostCalculator';
import { EntrepreneurRoadmap } from '../components/EntrepreneurRoadmap';
import { DocumentCenter } from '../components/DocumentCenter';
import { ParallaxBackground } from '../components/ParallaxBackground';
import { SmartToolsSuite } from '../components/SmartToolsSuite';
import {
  Rocket,
  ShieldCheck,
  TrendingUp,
  Search,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Star,
  BookOpen,
  Calendar,
  Sparkles,
  Zap,
  Globe,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowUpRight,
  Layers,
  Lightbulb,
  Building2,
  Check
} from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
  onOpenGuideModal: () => void;
  onOpenBookingModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  language,
  onOpenGuideModal,
  onOpenBookingModal,
}) => {
  const t = translations[language];

  // Quick Name Checker State
  const [quickName, setQuickName] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<{
    searched: boolean;
    available: boolean;
    domain: string;
  } | null>(null);

  // Testimonial Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchResult({
        searched: true,
        available: quickName.length % 2 === 0, // dynamic dummy logic
        domain: quickName.trim().toLowerCase().replace(/\s+/g, '') + '.ma',
      });
    }, 600);
  };

  return (
    <div className="relative space-y-24 pb-16">
      {/* Dynamic Parallax Background Engine */}
      <ParallaxBackground />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden navy-gradient">
        {/* Glow Blobs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-indigo-500/10 rounded-full filter blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & Call to Action */}
            <div className="lg:col-span-7 space-y-8 text-right">
              {/* Top Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-orange-500/10">
                <Sparkles className="w-4 h-4 animate-spin text-amber-400" />
                <span>{t.heroTopBadge}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-['Cairo'] leading-[1.15] tracking-tight">
                {t.heroTitle}
              </h1>

              {/* Subtitle */}
              <p className="text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-2xl">
                {t.heroSubtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenBookingModal}
                  className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-slate-950 font-black text-base sm:text-lg shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-3"
                >
                  <Rocket className="w-5 h-5 text-slate-950 group-hover:-translate-y-0.5 transition-transform" />
                  <span>{t.heroStartBtn}</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentPage('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-8 py-4 rounded-2xl bg-slate-900/80 border border-slate-700 hover:border-slate-500 text-white font-bold text-base hover:bg-slate-800 transition flex items-center justify-center gap-2"
                >
                  <span>{t.heroExploreBtn}</span>
                  <ArrowLeft className="w-4 h-4 text-orange-400" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t.trust1}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t.trust2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t.trust3}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic 3D Tech Card Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Glass Floating Card */}
                <div className="glass-card rounded-3xl p-6 border border-slate-800/80 shadow-2xl relative z-10 overflow-hidden">
                  <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-purple-500" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                        <Rocket className="w-5 h-5 animate-rocket" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm font-['Cairo']">{t.cardAcceleratorTitle}</h4>
                        <span className="text-xs text-emerald-400 font-medium">{t.cardActiveNow}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300 font-mono">
                      v2.6 Live
                    </span>
                  </div>

                  {/* Steps Progress Visual */}
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">
                          ✓
                        </div>
                        <span className="text-xs font-semibold text-slate-200">{t.cardStep1}</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">{t.cardCompleted}</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-orange-500/40 flex items-center justify-between shadow-lg shadow-orange-500/5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold">
                          02
                        </div>
                        <span className="text-xs font-bold text-white">{t.cardStep2}</span>
                      </div>
                      <span className="text-[10px] text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded animate-pulse">
                        {t.cardInProg}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-center justify-between opacity-75">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold">
                          03
                        </div>
                        <span className="text-xs font-semibold text-slate-400">{t.cardStep3}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded">{t.cardUpcoming}</span>
                    </div>
                  </div>

                  {/* Floating Micro Widget */}
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <div className="flex -space-x-2 space-x-reverse">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                        alt="founder"
                        className="w-7 h-7 rounded-full border-2 border-slate-900 object-cover"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                        alt="founder"
                        className="w-7 h-7 rounded-full border-2 border-slate-900 object-cover"
                      />
                      <div className="w-7 h-7 rounded-full bg-orange-500 text-slate-950 font-bold text-[10px] flex items-center justify-center border-2 border-slate-900">
                        +100
                      </div>
                    </div>
                    <span className="text-slate-400 font-medium">+100 {t.cardFoundersText}</span>
                  </div>
                </div>

                {/* Back Decorative Card Layer */}
                <div className="absolute -bottom-4 -right-4 inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 rounded-3xl filter blur-xl pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-800">
            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-orange-400 font-['Cairo']">
                +100
              </div>
              <p className="text-slate-300 text-sm font-medium">{t.statProjects}</p>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-['Cairo']">
                98%
              </div>
              <p className="text-slate-300 text-sm font-medium">{t.statSatisfaction}</p>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-orange-400 font-['Cairo']">
                +1500
              </div>
              <p className="text-slate-300 text-sm font-medium">{t.statHours}</p>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-['Cairo']">
                100%
              </div>
              <p className="text-slate-300 text-sm font-medium">{t.statLegal}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE THREE PILLARS (الأركان الثلاثة) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>{t.pillarsBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
            {t.pillarTitle}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.pillarSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1: الريادة */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 space-y-6 relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Lightbulb className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-orange-400 tracking-wider">{t.phase1}</span>
              <h3 className="text-2xl font-bold text-white font-['Cairo']">{t.pillar1Title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.pillar1Desc}</p>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-400" />
                <span>{t.p1f1}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-400" />
                <span>{t.p1f2}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-400" />
                <span>{t.p1f3}</span>
              </li>
            </ul>
          </div>

          {/* Pillar 2: التأسيس */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 space-y-6 relative overflow-hidden group border-orange-500/30">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 tracking-wider">{t.phase2}</span>
              <h3 className="text-2xl font-bold text-white font-['Cairo']">{t.pillar2Title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.pillar2Desc}</p>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" />
                <span>{t.p2f1}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" />
                <span>{t.p2f2}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" />
                <span>{t.p2f3}</span>
              </li>
            </ul>
          </div>

          {/* Pillar 3: النمو */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 space-y-6 relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 tracking-wider">{t.phase3}</span>
              <h3 className="text-2xl font-bold text-white font-['Cairo']">{t.pillar3Title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.pillar3Desc}</p>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{t.p3f1}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{t.p3f2}</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{t.p3f3}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ENTREPRENEUR INTERACTIVE ROADMAP */}
      <EntrepreneurRoadmap language={language} onNavigate={setCurrentPage} />

      {/* 4. NAME CHECKER TOOL PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
              <Search className="w-3.5 h-3.5" />
              <span>{t.ncBadge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
              {t.ncTitle}
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.ncSubtitle}
            </p>

            {/* Quick Form Input */}
            <form onSubmit={handleQuickSearch} className="max-w-xl mx-auto">
              <div className="relative flex items-center bg-slate-950 border border-slate-700 focus-within:border-orange-500 rounded-2xl p-2 shadow-xl transition-all">
                <input
                  type="text"
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder={t.ncPlaceholder}
                  className="w-full bg-transparent px-4 py-3 text-white text-base placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-extrabold text-sm transition flex items-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {isSearching ? (
                    <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span>{t.ncBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Instant Result Box */}
            {searchResult && searchResult.searched && (
              <div className="mt-6 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 max-w-xl mx-auto text-right space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs text-slate-400 font-mono">{t.ncResultDomain} {searchResult.domain}</span>
                  {searchResult.available ? (
                    <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4" /> {t.ncAvailable}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-rose-400 text-xs font-bold bg-rose-500/10 px-2.5 py-1 rounded-full">
                      <XCircle className="w-4 h-4" /> {t.ncReserved}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <p className="text-xs text-slate-300">
                    {t.ncAskReserve}
                  </p>
                  <button
                    onClick={() => {
                      setCurrentPage('name-checker');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-xs hover:scale-105 transition"
                  >
                    {t.ncReserveBtn}
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={() => {
                  setCurrentPage('name-checker');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1 underline underline-offset-4"
              >
                <span>{t.ncGoFullTool}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE SMART TOOLS SUITE (READINESS QUIZ, TAX SIMULATOR, LEAN CANVAS, TRACKER, BOOKING, CALCULATOR) */}
      <SmartToolsSuite
        language={language}
        onOpenBookingModal={onOpenBookingModal}
        setCurrentPage={setCurrentPage}
      />

      {/* 5. PRICING & PACKAGES (باقات الخدمات) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>{t.pricingBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
            {t.pricingTitle}
          </h2>
          <p className="text-slate-400 text-base">
            {t.pricingSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {servicePackages.map((pkg) => {
            const isHighlight = pkg.highlighted;
            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isHighlight
                    ? 'bg-slate-900 border-2 border-orange-500 shadow-2xl shadow-orange-500/20 scale-105 z-10'
                    : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Popular Badge */}
                {isHighlight && (
                  <div className="absolute -top-4 right-1/2 translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs shadow-lg">
                    {pkg.badge?.[language] || 'الأكثر طلباً ⭐'}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white font-['Cairo']">
                      {pkg.name[language]}
                    </h3>
                    <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                      {pkg.description[language]}
                    </p>
                  </div>

                  <div className="py-3 px-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-semibold text-slate-400 block">
                        {language === 'ar' ? 'نطاق المواكبة' : language === 'fr' ? 'Cadre du programme' : 'Program Track'}
                      </span>
                      <span className="text-sm font-bold text-white font-['Cairo']">
                        {pkg.period[language]}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        isHighlight
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {language === 'ar' ? 'مواكبة مخصصة' : language === 'fr' ? 'Sur-mesure' : 'Custom Track'}
                    </span>
                  </div>

                  <ul className="space-y-3 text-xs text-slate-300">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlight ? 'text-orange-400' : 'text-emerald-400'
                          }`}
                        />
                        <span>{feat[language]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-slate-800/80">
                  <button
                    onClick={onOpenBookingModal}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition cursor-pointer flex items-center justify-center gap-2 ${
                      isHighlight
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02]'
                        : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.selectPackageBtn}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SUCCESS STORIES (قصص النجاح) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs font-bold">
            <Award className="w-3.5 h-3.5" />
            <span>{t.testBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
            {t.testTitle}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-orange-500/40 shadow-xl shrink-0 bg-slate-900">
                <img
                  src={testimonials[activeTestimonial].avatar}
                  alt={testimonials[activeTestimonial].name}
                  className="w-full h-full object-cover blur-md scale-125 select-none pointer-events-none transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-slate-900/80 border border-slate-700/80 text-[10px] text-slate-300 font-medium">
                  {testimonials[activeTestimonial].name}
                </div>
              </div>

              <div className="space-y-4 text-right">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-200 text-lg sm:text-xl font-medium italic leading-relaxed font-['Tajawal']">
                  "{testimonials[activeTestimonial].quote[language]}"
                </p>

                <div>
                  <h4 className="text-white font-bold text-lg font-['Cairo']">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-orange-400 text-xs font-semibold">
                    {testimonials[activeTestimonial].role[language]} • {testimonials[activeTestimonial].project}
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-800">
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 rounded-full transition-all ${
                      activeTestimonial === idx ? 'w-8 bg-orange-500' : 'w-2 bg-slate-800'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
                  }
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
                  }
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 OFFICIAL EDITABLE MOROCCAN BUSINESS DOCUMENTS (PDF & WORD) */}
      <DocumentCenter language={language} />

      {/* 7. RESOURCES & FREE GUIDE DOWNLOAD (المكتبة والموارد) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.blogBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
              {t.blogTitle}
            </h2>
          </div>

          <button
            onClick={() => {
              setCurrentPage('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-sm font-bold flex items-center gap-2 self-start md:self-auto"
          >
            <span>{t.viewAllArticles}</span>
            <ArrowLeft className="w-4 h-4 text-orange-400" />
          </button>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div
              key={art.id}
              onClick={() => {
                setCurrentPage('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title[language]}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-orange-400 text-[11px] font-bold px-3 py-1 rounded-full border border-slate-800">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[11px] text-slate-500">{art.readTime} • {art.date}</span>
                  <h3 className="text-lg font-bold text-white font-['Cairo'] line-clamp-2 leading-snug">
                    {art.title[language]}
                  </h3>
                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                    {art.summary[language]}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 text-orange-400 text-xs font-bold flex items-center gap-1.5">
                <span>{t.readArticle}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Lead Capture Banner for Free Guide */}
        <div className="rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 p-8 sm:p-10 text-slate-950 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-right max-w-xl">
            <span className="px-3 py-1 rounded-full bg-slate-950 text-orange-400 font-bold text-xs">
              {t.freeGuideBadge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">
              {t.freeGuideTitle}
            </h3>
            <p className="text-slate-900 text-sm font-medium">
              {t.freeGuideSubtitle}
            </p>
          </div>

          <button
            onClick={onOpenGuideModal}
            className="px-8 py-4 rounded-2xl bg-slate-950 text-white font-black text-base shadow-xl hover:bg-slate-900 transition shrink-0 cursor-pointer flex items-center gap-2"
          >
            <Download className="w-5 h-5 text-orange-400" />
            <span>{t.downloadFreeGuideBtn}</span>
          </button>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-10 sm:p-16 text-center space-y-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-indigo-500/10 pointer-events-none" />

          <h2 className="text-3xl sm:text-5xl font-black text-white font-['Cairo'] max-w-3xl mx-auto leading-tight">
            {t.finalCtaTitle}
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            {t.finalCtaSubtitle}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenBookingModal}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-base shadow-xl hover:scale-105 transition cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>{t.talkToConsultant}</span>
            </button>

            <a
              href="https://wa.me/212661862506"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-base hover:text-white transition flex items-center gap-2"
            >
              <span>{t.whatsappDirect}</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
