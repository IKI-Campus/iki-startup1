import React, { useState } from 'react';
import { Language, PageId, Article } from '../types';
import { translations } from '../data/translations';
import { articles, resourceTemplates } from '../data/mockData';
import { triggerResourceDownload } from '../services/downloadService';
import { DocumentCenter } from '../components/DocumentCenter';
import {
  Search,
  BookOpen,
  Download,
  FileText,
  Clock,
  ArrowLeft,
  X,
  Sparkles,
  Share2,
  CheckCircle2,
  FileSpreadsheet,
  Presentation,
  Contrast,
  Eye,
  Type,
  Maximize2
} from 'lucide-react';

interface BlogPageProps {
  language: Language;
  onOpenGuideModal: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ language, onOpenGuideModal }) => {
  const t = translations[language];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [readerFontSize, setReaderFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  const categories = ['الكل', 'تسويق', 'تأسيس', 'تجارة إلكترونية', 'نصائح قانونية'];

  const filteredArticles = articles.filter((art) => {
    const matchesCategory = selectedCategory === 'الكل' || art.category === selectedCategory;
    const matchesSearch = art.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.summary[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getFormatBadgeColor = (type: string) => {
    if (highContrast) {
      return 'bg-black text-amber-300 border-2 border-amber-400 font-black';
    }
    if (type === 'EXCEL') return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    if (type === 'PPTX') return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    return 'bg-sky-500/20 text-sky-400 border-sky-500/30';
  };

  const getButtonText = (type: string) => {
    if (language === 'ar') {
      if (type === 'EXCEL') return 'تحميل الجدول (Excel .xlsx)';
      if (type === 'PPTX') return 'تحميل العرض (PPTX)';
      return 'تحميل الدليل (PDF)';
    } else if (language === 'fr') {
      if (type === 'EXCEL') return 'Télécharger Tableur (.xlsx)';
      if (type === 'PPTX') return 'Télécharger Présentation (.pptx)';
      return 'Télécharger Document (.pdf)';
    } else {
      if (type === 'EXCEL') return 'Download Spreadsheet (.xlsx)';
      if (type === 'PPTX') return 'Download Pitch Deck (.pptx)';
      return 'Download Guide (.pdf)';
    }
  };

  return (
    <div className={`pt-28 pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      highContrast ? 'bg-black text-white selection:bg-amber-400 selection:text-black' : ''
    }`}>
      {/* HEADER HERO */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-3">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${
            highContrast
              ? 'bg-amber-400 text-black border-2 border-amber-300 font-black'
              : 'bg-orange-500/10 border border-orange-500/20 text-orange-400'
          }`}>
            <BookOpen className="w-4 h-4" />
            <span>{t.blogBadge}</span>
          </div>

          {/* HIGH CONTRAST DARK MODE TOGGLE */}
          <button
            type="button"
            onClick={() => setHighContrast(!highContrast)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              highContrast
                ? 'bg-amber-400 text-black border-2 border-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white hover:border-orange-500/60'
            }`}
            title={language === 'ar' ? 'تبديل الوضع المظلم الفائق (High Contrast)' : 'Toggle High Contrast Dark Mode'}
          >
            <Contrast className="w-3.5 h-3.5" />
            <span>
              {language === 'ar'
                ? highContrast ? 'الوضع الفائق نشط' : 'الوضع المظلم الفائق'
                : language === 'fr'
                ? highContrast ? 'Contraste Élevé Actif' : 'Mode Sombre Élevé'
                : highContrast ? 'High Contrast ON' : 'High Contrast Mode'}
            </span>
          </button>
        </div>

        <h1 className={`text-3xl sm:text-5xl font-black font-['Cairo'] leading-tight ${
          highContrast ? 'text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]' : 'text-white'
        }`}>
          {t.blogTitle}
        </h1>

        <p className={`text-base sm:text-lg ${
          highContrast ? 'text-slate-200 font-medium' : 'text-slate-300'
        }`}>
          {language === 'ar' ? 'مقالات عملية، دراسات حالة، وقوالب قابلة للتحميل لمساعدتك على إنجاح مشروعك الناشئ.' : language === 'fr' ? 'Articles pratiques, études de cas et modèles téléchargeables pour réussir votre startup.' : 'Practical articles, case studies, and downloadable templates to launch your startup.'}
        </p>
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className={`absolute right-3.5 top-3.5 w-4 h-4 ${highContrast ? 'text-amber-400' : 'text-slate-500'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'ar' ? 'ابحث في المقالات والمواضيع...' : language === 'fr' ? 'Rechercher dans les articles...' : 'Search articles and topics...'}
              className={`w-full rounded-2xl py-2.5 pr-10 pl-4 text-sm transition focus:outline-none ${
                highContrast
                  ? 'bg-black border-2 border-slate-700 text-white placeholder-slate-400 focus:border-amber-400'
                  : 'bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:border-orange-500'
              }`}
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat
                    ? highContrast
                      ? 'bg-amber-400 text-black border-2 border-amber-300 font-black shadow-lg'
                      : 'bg-orange-500 text-slate-950 shadow-md'
                    : highContrast
                    ? 'bg-black border-2 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ARTICLES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              className={`rounded-3xl overflow-hidden flex flex-col justify-between group transition-all duration-300 ${
                highContrast
                  ? 'bg-black border-2 border-slate-800 hover:border-amber-400 shadow-[0_4px_25px_rgba(0,0,0,0.8)]'
                  : 'glass-card glass-card-hover'
              }`}
            >
              <div onClick={() => setActiveArticle(art)} className="cursor-pointer">
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={art.image}
                    alt={art.title[language]}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className={`absolute top-3 right-3 backdrop-blur-md text-[11px] font-bold px-3 py-1 rounded-full border ${
                    highContrast
                      ? 'bg-black text-amber-400 border-amber-400/80 font-black'
                      : 'bg-slate-950/80 text-orange-400 border-slate-800'
                  }`}>
                    {art.category}
                  </span>
                  <span className={`absolute bottom-3 left-3 backdrop-blur-md text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md border ${
                    highContrast
                      ? 'bg-black text-white border-white/80'
                      : 'bg-slate-950/80 text-sky-400 border-slate-800'
                  }`}>
                    PDF Article
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <span className={`text-[11px] font-medium ${highContrast ? 'text-slate-400' : 'text-slate-500'}`}>
                    {art.readTime} • {art.date}
                  </span>
                  <h3 className={`text-lg font-bold font-['Cairo'] line-clamp-2 leading-snug ${
                    highContrast ? 'text-white group-hover:text-amber-300' : 'text-white'
                  }`}>
                    {art.title[language]}
                  </h3>
                  <p className={`text-xs line-clamp-2 leading-relaxed ${
                    highContrast ? 'text-slate-300' : 'text-slate-400'
                  }`}>
                    {art.summary[language]}
                  </p>
                </div>
              </div>

              <div className={`p-6 pt-0 mt-2 flex items-center justify-between border-t ${
                highContrast ? 'border-slate-800' : 'border-slate-800/80'
              }`}>
                <button
                  onClick={() => setActiveArticle(art)}
                  className={`text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                    highContrast ? 'text-amber-400 hover:text-amber-300' : 'text-orange-400 hover:text-orange-300'
                  }`}
                >
                  <span>{t.readArticle}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerResourceDownload(art, language);
                  }}
                  title={language === 'ar' ? 'تحميل هذا المقال كـ PDF' : 'Download Article PDF'}
                  className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                    highContrast
                      ? 'bg-black border-2 border-slate-700 hover:border-amber-400 text-amber-300'
                      : 'bg-slate-900 border border-slate-800 hover:border-orange-500/50 text-sky-400 hover:text-sky-300'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="text-[11px]">PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 OFFICIAL EDITABLE MOROCCAN BUSINESS DOCUMENTS (PDF & WORD) */}
      <DocumentCenter language={language} />

      {/* FREE DOWNLOADABLE TEMPLATES SECTION */}
      <section className={`space-y-8 pt-8 border-t ${highContrast ? 'border-slate-800' : 'border-slate-800'}`}>
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            highContrast
              ? 'bg-amber-400 text-black border-amber-300 font-black'
              : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
          }`}>
            {language === 'ar' ? 'نماذج وقوالب جاهزة للتحميل المباشر' : language === 'fr' ? 'Modèles & Templates Gratuit' : 'Free Resource Templates'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Cairo']">
            {language === 'ar' ? 'قوالب جاهزة لبدء مشروعك (Dynamic Downloads)' : language === 'fr' ? 'Modèles gratuits pour votre projet' : 'Free Templates for Your Startup'}
          </h2>
          <p className={`text-sm ${highContrast ? 'text-slate-300' : 'text-slate-400'}`}>
            {language === 'ar' ? 'حمل الملف الخاص بكل بطاقة مباشرة بحسب صيغته المحددة (Excel, PPTX, PDF)' : language === 'fr' ? 'Téléchargez directement les modèles Lean Canvas et prévisions financières.' : 'Download Lean Canvas templates and financial projection sheets.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resourceTemplates.map((res) => (
            <div
              key={res.id}
              className={`rounded-3xl p-6 space-y-4 flex flex-col justify-between transition-all ${
                highContrast
                  ? 'bg-black border-2 border-slate-800 shadow-xl'
                  : 'glass-card border border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold border ${getFormatBadgeColor(res.fileType)}`}>
                    {res.fileType}
                  </span>
                  <span className={`text-[11px] ${highContrast ? 'text-slate-400 font-bold' : 'text-slate-500'}`}>
                    {res.size}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white font-['Cairo']">{res.title[language]}</h4>
                <p className={`text-xs leading-relaxed ${highContrast ? 'text-slate-300' : 'text-slate-400'}`}>
                  {res.description[language]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => triggerResourceDownload(res, language)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  highContrast
                    ? 'bg-amber-400 hover:bg-amber-300 text-black border-2 border-amber-300 font-black'
                    : 'bg-slate-900 border border-slate-800 hover:border-orange-500/80 text-orange-400 hover:text-orange-300'
                }`}
              >
                {res.fileType === 'EXCEL' && <FileSpreadsheet className={`w-4 h-4 ${highContrast ? 'text-black' : 'text-emerald-400'}`} />}
                {res.fileType === 'PPTX' && <Presentation className={`w-4 h-4 ${highContrast ? 'text-black' : 'text-orange-400'}`} />}
                {res.fileType === 'PDF' && <Download className={`w-4 h-4 ${highContrast ? 'text-black' : 'text-sky-400'}`} />}
                <span>{getButtonText(res.fileType)}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ARTICLE READER MODAL (WITH HIGH-CONTRAST & FONT CONTROLS) */}
      {activeArticle && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className={`relative w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto space-y-6 transition-all ${
            highContrast
              ? 'bg-black border-2 border-amber-400 text-white shadow-[0_0_50px_rgba(251,191,36,0.2)]'
              : 'bg-slate-900 border border-slate-800 text-white'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  highContrast
                    ? 'bg-amber-400 text-black border-amber-300 font-black'
                    : 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                }`}>
                  {activeArticle.category}
                </span>
                <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
                  highContrast
                    ? 'bg-black text-amber-300 border-amber-400 font-black'
                    : 'text-sky-400 bg-sky-500/10 border-sky-500/20'
                }`}>
                  PDF Available
                </span>
              </div>

              {/* Reader font size control & Contrast toggle */}
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('normal')}
                    className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      readerFontSize === 'normal' ? 'bg-orange-500 text-black font-black' : 'text-slate-400 hover:text-white'
                    }`}
                    title="حجم خط عادي"
                  >
                    A
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('large')}
                    className={`px-2 py-1 rounded-lg text-sm font-bold cursor-pointer ${
                      readerFontSize === 'large' ? 'bg-orange-500 text-black font-black' : 'text-slate-400 hover:text-white'
                    }`}
                    title="حجم خط كبير"
                  >
                    A+
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderFontSize('xlarge')}
                    className={`px-2 py-1 rounded-lg text-base font-black cursor-pointer ${
                      readerFontSize === 'xlarge' ? 'bg-orange-500 text-black font-black' : 'text-slate-400 hover:text-white'
                    }`}
                    title="حجم خط كبير جداً"
                  >
                    A++
                  </button>
                </div>

                <button
                  onClick={() => setHighContrast(!highContrast)}
                  className={`p-2 rounded-xl border transition cursor-pointer ${
                    highContrast
                      ? 'bg-amber-400 text-black border-amber-300'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                  title="تبديل الوضع الفائق للقراءة"
                >
                  <Contrast className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setActiveArticle(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer border border-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Cairo'] leading-tight">
              {activeArticle.title[language]}
            </h2>

            <img
              src={activeArticle.image}
              alt={activeArticle.title[language]}
              className="w-full h-64 object-cover rounded-2xl border border-slate-800"
            />

            <div className={`p-5 rounded-2xl leading-relaxed whitespace-pre-line font-['Tajawal'] ${
              highContrast
                ? 'bg-black border-2 border-slate-800 text-slate-100 font-medium'
                : 'bg-slate-950/60 text-slate-200'
            } ${
              readerFontSize === 'xlarge'
                ? 'text-lg sm:text-xl leading-loose'
                : readerFontSize === 'large'
                ? 'text-base sm:text-lg leading-relaxed'
                : 'text-sm sm:text-base leading-relaxed'
            }`}>
              {activeArticle.content[language]}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
              <button
                onClick={() => triggerResourceDownload(activeArticle, language)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg cursor-pointer transition ${
                  highContrast
                    ? 'bg-amber-400 hover:bg-amber-300 text-black border-2 border-amber-300 font-black'
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 hover:scale-105'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>{language === 'ar' ? 'تحميل هذا المقال كـ PDF' : 'Download Article (PDF)'}</span>
              </button>

              <button
                onClick={() => setActiveArticle(null)}
                className="text-xs text-slate-400 hover:text-white px-4 py-2 rounded-lg bg-slate-800 cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


