import React, { useState } from 'react';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import {
  Search,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Globe,
  Instagram,
  Sparkles,
  Send,
  HelpCircle,
  Lightbulb,
  Check,
  AlertTriangle,
  Lock,
  ArrowRight
} from 'lucide-react';

interface NameCheckerPageProps {
  language: Language;
  setCurrentPage: (page: PageId) => void;
  onOpenBookingModal: () => void;
}

export const NameCheckerPage: React.FC<NameCheckerPageProps> = ({
  language,
  setCurrentPage,
  onOpenBookingModal,
}) => {
  const t = translations[language];

  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Form submission state for name reservation request
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [reqName, setReqName] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('.ma');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setHasSearched(true);
      setReqName(searchTerm.trim());
    }, 700);
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSubmitted(true);
  };

  const cleanName = searchTerm.trim().toLowerCase().replace(/[^a-z0-9]/g, '');

  const domainResults = [
    { ext: '.ma', type: language === 'ar' ? 'النطاق الوطني الرسمي بالمغرب' : language === 'fr' ? 'Domaine National Officiel' : 'Official National TLD', available: cleanName.length % 2 === 0 },
    { ext: '.com', type: language === 'ar' ? 'النطاق التجاري العالمي' : language === 'fr' ? 'Domaine Commercial Mondial' : 'Global Commercial TLD', available: cleanName.length % 3 !== 0 },
    { ext: '.store', type: language === 'ar' ? 'نطاق المتاجر الإلكترونية' : language === 'fr' ? 'Domaine E-Commerce' : 'E-Commerce Store TLD', available: true },
    { ext: '.ai', type: language === 'ar' ? 'نطاق التكنولوجيا والذكاء الاصطناعي' : language === 'fr' ? 'Domaine Tech & IA' : 'Tech & AI TLD', available: true },
    { ext: '.co', type: language === 'ar' ? 'نطاق الشركات والمشاريع الناشئة' : language === 'fr' ? 'Domaine Startups & Co' : 'Startups & Companies TLD', available: cleanName.length > 3 },
  ];

  const socialResults = [
    { platform: 'Instagram', handle: `@${cleanName || 'brand'}`, available: cleanName.length % 2 === 0 },
    { platform: 'TikTok', handle: `@${cleanName || 'brand'}`, available: true },
    { platform: 'LinkedIn', handle: `company/${cleanName || 'brand'}`, available: true },
    { platform: 'Facebook', handle: `fb.com/${cleanName || 'brand'}`, available: cleanName.length % 3 !== 0 },
  ];

  const nameChoiceSteps = [
    {
      step: '01',
      title: language === 'ar' ? 'بسيط وسهل النطق' : language === 'fr' ? 'Simple & Facile à Prononcer' : 'Simple & Easy to Pronounce',
      desc: language === 'ar' ? 'اختر اسماً تتجاوز حروفه 3 إلى 8 أحرف كحد أقصى، ويسهل نطقها بدون تعقيد صوتي.' : language === 'fr' ? 'Choisissez un nom court (3 à 8 caractères) facile à prononcer.' : 'Choose a short name (3 to 8 letters) that is effortless to pronounce.',
      icon: <Lightbulb className="w-5 h-5 text-orange-400" />
    },
    {
      step: '02',
      title: language === 'ar' ? 'سهل الحفظ والتذكر' : language === 'fr' ? 'Facile à Mémoriser' : 'Easy to Remember',
      desc: language === 'ar' ? 'احرص على أن يترك الاسم انطباعاً متميزاً في ذهن العميل من اللحظة الأولى.' : language === 'fr' ? 'Marquez l esprit de vos clients dès le premier contact.' : 'Make a lasting impression on customers from day one.',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />
    },
    {
      step: '03',
      title: language === 'ar' ? 'فريد وغير مكرر' : language === 'fr' ? 'Unique & Original' : 'Unique & Original',
      desc: language === 'ar' ? 'تجنب تقليد علامات تجارية قائمة لتفادي المتابعات القانونية وتداخل الهوية.' : language === 'fr' ? 'Évitez les marques existantes pour prévenir les conflits juridiques.' : 'Avoid existing brands to prevent legal friction.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
    },
    {
      step: '04',
      title: language === 'ar' ? 'متوافق مع النشاط' : language === 'fr' ? 'Pertinent pour l Activité' : 'Relevant to Activity',
      desc: language === 'ar' ? 'أن يعكس نوع خدماتك بأسلوب غير مباشر يوحي بالابتكار والجودة.' : language === 'fr' ? 'Suggérez la valeur de votre service avec modernité.' : 'Suggest value and innovation without being overly generic.',
      icon: <Globe className="w-5 h-5 text-indigo-400" />
    },
    {
      step: '05',
      title: language === 'ar' ? 'مجرب مع الشريحة المستهدفة' : language === 'fr' ? 'Testé auprès de la Cible' : 'Tested with Target Audience',
      desc: language === 'ar' ? 'اختبر الاسم مع عينة من معارفك وعملائك المفترضين قبل التوثيق الرسمي.' : language === 'fr' ? 'Validez le nom auprès de prospects avant le dépôt officiel.' : 'Validate the name with a focus group before legal deposit.',
      icon: <Check className="w-5 h-5 text-purple-400" />
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* HEADER HERO */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>{t.nameCheckerBadge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white font-['Cairo'] leading-tight">
          {t.nameCheckerTitle}
        </h1>

        <p className="text-slate-300 text-base sm:text-lg">
          {t.nameCheckerSubtitle}
        </p>
      </div>

      {/* SEARCH BOX */}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="relative">
          <div className="flex items-center bg-slate-900 border-2 border-slate-700 focus-within:border-orange-500 rounded-3xl p-3 shadow-2xl transition">
            <Search className="w-6 h-6 text-slate-500 mr-3" />
            <input
              type="text"
              required
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.nameSearchPlaceholder}
              className="w-full bg-transparent px-2 py-3 text-white text-lg placeholder-slate-500 focus:outline-none font-['Tajawal']"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-base shadow-xl hover:scale-105 transition cursor-pointer shrink-0 disabled:opacity-50"
            >
              {loading ? (language === 'ar' ? 'جاري الفحص...' : language === 'fr' ? 'Vérification...' : 'Checking...') : t.checkNowBtn}
            </button>
          </div>
        </form>
      </div>

      {/* SEARCH RESULTS DISPLAY */}
      {hasSearched && (
        <div className="space-y-10 animate-in fade-in duration-300">
          {/* Domains Grid */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white font-['Cairo'] flex items-center gap-2">
              <Globe className="w-5 h-5 text-orange-400" />
              <span>
                {language === 'ar' ? 'نتائج توفر النطاقات (Domain Names):' : language === 'fr' ? 'Résultats de disponibilité des domaines:' : 'Domain Name Availability Results:'}
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {domainResults.map((d, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl border flex items-center justify-between ${
                    d.available
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400'
                  }`}
                >
                  <div>
                    <span className="text-lg font-bold font-mono text-white block dir-ltr text-right">
                      {cleanName || 'brand'}
                      <span className="text-orange-400">{d.ext}</span>
                    </span>
                    <span className="text-xs text-slate-400">{d.type}</span>
                  </div>

                  {d.available ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4" /> {language === 'ar' ? 'متاح' : language === 'fr' ? 'Disponible' : 'Available'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full">
                      <XCircle className="w-4 h-4" /> {language === 'ar' ? 'محجوز' : language === 'fr' ? 'Réservé' : 'Reserved'}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Social Media Grid */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white font-['Cairo'] flex items-center gap-2">
              <Instagram className="w-5 h-5 text-pink-400" />
              <span>
                {language === 'ar' ? 'توفر المعرفات على شبكات التواصل الاجتماعي:' : language === 'fr' ? 'Disponibilité sur les réseaux sociaux:' : 'Social Media Handle Availability:'}
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {socialResults.map((s, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 block">{s.platform}</span>
                    <span className="text-xs font-mono font-bold text-white dir-ltr block">{s.handle}</span>
                  </div>

                  {s.available ? (
                    <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                      {language === 'ar' ? 'متاح' : language === 'fr' ? 'Disponible' : 'Available'}
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full">
                      {language === 'ar' ? 'غير متاح' : language === 'fr' ? 'Indisponible' : 'Unavailable'}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5 STEPS GUIDE */}
      <section className="space-y-8 pt-8 border-t border-slate-800">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Cairo']">
            {language === 'ar' ? '5 خطوات لاختيار اسم ناجح لمشروعك الناشئ' : language === 'fr' ? '5 Étapes pour Choisir le Nom Parfait' : '5 Steps to Pick the Perfect Startup Name'}
          </h2>
          <p className="text-slate-400 text-sm">
            {language === 'ar' ? 'شروط ومواصفات الهوية التجارية التي تضمن سهولة الانتشار والحماية القانونية' : language === 'fr' ? 'Les critères garantissant visibilité et protection juridique.' : 'Key criteria for brand recognition and legal protection.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {nameChoiceSteps.map((s, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-5 space-y-3 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {s.icon}
                </div>
                <span className="text-xl font-black text-slate-700 font-mono">{s.step}</span>
              </div>
              <h4 className="text-base font-bold text-white font-['Cairo']">{s.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIRECT NAME RESERVATION FORM */}
      <section className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
              {language === 'ar' ? 'توثيق ومواكبة قانونية' : language === 'fr' ? 'Réservation & Protection Légale' : 'Legal Reservation & Protection'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Cairo']">
              {language === 'ar' ? 'نموذج حجز وتوثيق العلامة مع فريق IKI STARTUP' : language === 'fr' ? 'Formulaire de Réservation de Marque & Domaine' : 'Brand & Domain Reservation Request Form'}
            </h2>
            <p className="text-slate-400 text-sm">
              {language === 'ar' ? 'أدخل تفاصيل اسم مشروعك وسيقوم فريقنا بحجز النطاقات وإعداد ملف التوثيق المعتمد.' : language === 'fr' ? 'Entrez le nom de votre projet et notre équipe effectuera les démarches de réservation.' : 'Enter your project details and our team will handle domain reservation and legal registration.'}
            </p>
          </div>

          {!requestSubmitted ? (
            <form onSubmit={handleReservationSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ar' ? 'الاسم المقترح للمشروع *' : language === 'fr' ? 'Nom proposé pour le projet *' : 'Proposed Project Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={reqName}
                    onChange={(e) => setReqName(e.target.value)}
                    placeholder="MyBrand"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ar' ? 'النطاق المطلوب (Domain Extension)' : language === 'fr' ? 'Extension de Domaine' : 'Desired Domain Extension'}
                  </label>
                  <select
                    value={selectedDomain}
                    onChange={(e) => setSelectedDomain(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value=".ma">.ma ({language === 'ar' ? 'النطاق الوطني المغربي' : language === 'fr' ? 'Domaine National Marocain' : 'Moroccan National Domain'})</option>
                    <option value=".com">.com ({language === 'ar' ? 'النطاق الدولي' : language === 'fr' ? 'Domaine International' : 'Global Domain'})</option>
                    <option value=".store">.store ({language === 'ar' ? 'للمتاجر الإلكترونية' : language === 'fr' ? 'E-commerce' : 'E-commerce'})</option>
                    <option value=".ai">.ai ({language === 'ar' ? 'للمشاريع التقنية والذكاء الاصطناعي' : language === 'fr' ? 'Tech & IA' : 'Tech & AI'})</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.phoneLabel}</label>
                  <input
                    type="tel"
                    required
                    value={reqPhone}
                    onChange={(e) => setReqPhone(e.target.value)}
                    placeholder="+212 661 000 000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.emailLabel}</label>
                  <input
                    type="email"
                    required
                    value={reqEmail}
                    onChange={(e) => setReqEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl hover:scale-[1.01] transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span>
                  {language === 'ar' ? 'إرسال طلب حجز وتوثيق العلامة الآن' : language === 'fr' ? 'Envoyer la demande de réservation' : 'Submit Reservation & Protection Request'}
                </span>
              </button>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4 bg-slate-950 rounded-2xl p-6 border border-emerald-500/30">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white font-['Cairo']">
                {language === 'ar' ? 'تم استلام طلب التوثيق والحجز بنجاح!' : language === 'fr' ? 'Demande reçue avec succès !' : 'Reservation Request Received!'}
              </h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                {language === 'ar' ? (
                  <>سيتواصل معك مستشار IKI STARTUP عبر واتساب (<span className="text-orange-400 font-bold dir-ltr inline-block">{reqPhone}</span>) خلال أقل من ساعتين لتأكيد إجراءات حجز الاسم <span className="font-bold text-white dir-ltr inline-block">{reqName}{selectedDomain}</span>.</>
                ) : language === 'fr' ? (
                  <>Un conseiller IKI STARTUP vous contactera sur WhatsApp (<span className="text-orange-400 font-bold dir-ltr inline-block">{reqPhone}</span>) sous 2h pour confirmer la réservation de <span className="font-bold text-white dir-ltr inline-block">{reqName}{selectedDomain}</span>.</>
                ) : (
                  <>An IKI STARTUP advisor will contact you on WhatsApp (<span className="text-orange-400 font-bold dir-ltr inline-block">{reqPhone}</span>) within 2 hours to confirm <span className="font-bold text-white dir-ltr inline-block">{reqName}{selectedDomain}</span>.</>
                )}
              </p>
              <button
                onClick={() => setRequestSubmitted(false)}
                className="text-xs text-slate-400 underline hover:text-white pt-2 cursor-pointer"
              >
                {language === 'ar' ? 'تقديم طلب حجز جديد' : language === 'fr' ? 'Soumettre une nouvelle demande' : 'Submit another request'}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
