import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Video, 
  Phone, 
  Mail, 
  CheckCircle, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface InstantConsultationBookingProps {
  language: Language;
}

interface Advisor {
  id: string;
  name: { ar: string; fr: string; en: string };
  role: { ar: string; fr: string; en: string };
  avatar: string;
  availableDays: string[];
}

const advisors: Advisor[] = [
  {
    id: 'mahdi',
    name: { ar: 'الأستاذ المهدي (Mahdi)', fr: 'Me Mahdi B.', en: 'Mahdi B.' },
    role: { ar: 'مستشار قانوني ورئيس قسم التوثيق وتأسيس الشركات', fr: 'Expert Juriste & Création d\'Entreprises', en: 'Senior Legal & Corporate Formation Expert' },
    avatar: '/images/avatar_mahdi_cartoon_1786704165095.jpg',
    availableDays: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
  },
  {
    id: 'saad',
    name: { ar: 'الأستاذ سعد (Saad)', fr: 'Saad K.', en: 'Saad K.' },
    role: { ar: 'خبير استراتيجيات النمو، دراسات السوق والتسويق الرقمي', fr: 'Stratégie de Croissance & Acquisition Digitale', en: 'Growth Strategy & Marketing Director' },
    avatar: '/images/avatar_saad_cartoon_1786704176319.jpg',
    availableDays: ['الإثنين', 'الأربعاء', 'الجمعة', 'السبت']
  },
  {
    id: 'samir',
    name: { ar: 'الأستاذ سمير (Samir)', fr: 'Samir L.', en: 'Samir L.' },
    role: { ar: 'مستشار الجبايات والمحاسبة والتحسين الضريبي بالمغرب', fr: 'Expert Fiscalité, Audit & Comptabilité Maroc', en: 'Tax Advisor & Corporate Accounting Auditor' },
    avatar: '/images/samir_ceo_photo_1786788305165.jpg',
    availableDays: ['الثلاثاء', 'الخميس', 'الجمعة']
  }
];

const timeSlots = [
  '10:00 - 10:30',
  '11:30 - 12:00',
  '14:30 - 15:00',
  '16:00 - 16:30',
  '17:30 - 18:00'
];

export const InstantConsultationBooking: React.FC<InstantConsultationBookingProps> = ({
  language,
}) => {
  const [selectedService, setSelectedService] = useState<'free_15' | 'deep_audit' | 'startup_strategy'>('free_15');
  const [selectedAdvisorId, setSelectedAdvisorId] = useState<string>('mahdi');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-17');
  const [selectedSlot, setSelectedSlot] = useState<string>('11:30 - 12:00');
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectIdea: ''
  });

  const [isBooked, setIsBooked] = useState<boolean>(false);

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const services = [
    {
      id: 'free_15',
      title: { ar: 'جلسة استكشافية مجانية (15 دقيقة)', fr: 'Session Découverte Gratuite (15 min)', en: 'Free Discovery Call (15 min)' },
      price: { ar: '0 درهم (مجاناً)', fr: '0 DH (Offerte)', en: '0 DH (Free)' },
      desc: { ar: 'مناقشة فكرة مشروعك وتحديد الشكل القانوني والباقة الأنسب.', fr: 'Cadrage express de votre idée et de la forme juridique adaptée.', en: 'Rapid scoping of your idea and ideal legal setup.' }
    },
    {
      id: 'deep_audit',
      title: { ar: 'تدقيق قانوني وضريبي معمق (45 دقيقة)', fr: 'Audit Juridique & Fiscal Approfondi (45 min)', en: 'Deep Legal & Tax Audit (45 min)' },
      price: { ar: '490 درهم', fr: '490 DH', en: '490 DH' },
      desc: { ar: 'دراسة العقود والشركاء والتحسين الضريبي للشركات القائمة.', fr: 'Revue des statuts, pacte d\'associés et optimisation fiscale.', en: 'Review of statutes, partner agreements, and tax planning.' }
    },
    {
      id: 'startup_strategy',
      title: { ar: 'استراتيجية الإطلاق وجلب التمويل (60 دقيقة)', fr: 'Stratégie de Lancement & Pitch Deck (60 min)', en: 'Launch Strategy & Pitch Deck (60 min)' },
      price: { ar: '850 درهم', fr: '850 DH', en: '850 DH' },
      desc: { ar: 'بناء خطة العمل وإعداد ملفات التمويل (انطلاقة، فرصة، مستثمرون).', fr: 'Préparation du business plan et des dossiers de financement.', en: 'Business plan structuring and funding preparation.' }
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    setIsBooked(true);
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F97316', '#22C55E', '#38BDF8'],
      });
    } catch {
      // Safe fallback
    }
  };

  const selectedAdvisor = advisors.find((a) => a.id === selectedAdvisorId) || advisors[0];
  const chosenService = services.find((s) => s.id === selectedService) || services[0];

  return (
    <div id="booking-widget" className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange-500/10 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-800/80 pb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <CalendarIcon className="w-3.5 h-3.5" />
            {isAr ? 'حجز موعد فوري مع الخبراء' : isFr ? 'Prise de Rendez-vous Instantanée' : 'Instant Advisory Appointment'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? 'اختر موعد استشارتك عبر Google Meet أو الهاتف' : isFr ? 'Planifiez votre Consultation en Ligne' : 'Book Your 1-on-1 Consultation'}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {isAr 
              ? 'تحدث مباشرة مع خبرائنا في التأسيس والقانون والضرائب لبدء مشروعك بثقة وبدون أخطاء' 
              : isFr 
              ? 'Échangez en direct avec nos juristes et fiscalistes experts pour lancer votre entreprise sereinement'
              : 'Direct 1-on-1 advisory with top legal and fiscal specialists in Morocco'}
          </p>
        </div>
      </div>

      {!isBooked ? (
        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          {/* 1. Choose Consultation Type */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3">
              {isAr ? '1. اختر نوع الاستشارة المطلوبة:' : isFr ? '1. Sélectionnez le type de consultation :' : '1. Select Consultation Type:'}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {services.map((srv) => (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => setSelectedService(srv.id as any)}
                  className={`p-4 rounded-2xl text-left rtl:text-right border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedService === srv.id
                      ? 'bg-orange-500/20 border-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.25)]'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-sm text-white">{srv.title[language] || srv.title.ar}</h4>
                      <span className="font-mono font-black text-xs text-orange-400">{srv.price[language] || srv.price.ar}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">
                      {srv.desc[language] || srv.desc.ar}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Choose Expert Advisor */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3">
              {isAr ? '2. اختر المستشار المتخصص:' : isFr ? '2. Choisissez votre conseiller :' : '2. Select Your Advisor:'}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {advisors.map((adv) => (
                <button
                  type="button"
                  key={adv.id}
                  onClick={() => setSelectedAdvisorId(adv.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 text-left rtl:text-right ${
                    selectedAdvisorId === adv.id
                      ? 'bg-orange-500/20 border-orange-500 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="relative w-12 h-12 shrink-0">
                    <img
                      src={adv.avatar}
                      alt={adv.name[language] || adv.name.ar}
                      className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/60 shadow-md shadow-orange-500/10 ring-2 ring-slate-900 aspect-square"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-sm" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white">{adv.name[language] || adv.name.ar}</h5>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                      {adv.role[language] || adv.role.ar}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Choose Date & Time Slot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {isAr ? '3. تاريخ الاستشارة:' : isFr ? '3. Date de la session :' : '3. Appointment Date:'}
              </label>
              <input
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {isAr ? '4. التوقيت المناسب:' : isFr ? '4. Créneau horaire :' : '4. Time Slot:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                      selectedSlot === slot
                        ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Client Info Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                {isAr ? 'الاسم الكامل *' : isFr ? 'Nom & Prénom *' : 'Full Name *'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'محمد الإدريسي' : 'Mehdi Alaoui'}
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
                className="w-full bg-slate-950/80 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                {isAr ? 'رقم الهاتف والواتساب *' : isFr ? 'Numéro WhatsApp *' : 'WhatsApp Number *'}
              </label>
              <input
                type="tel"
                placeholder="+212 6 XX XX XX XX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full bg-slate-950/80 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-300 block mb-1">
                {isAr ? 'فكرة المشروع أو الاستفسار الرئيسي (اختياري)' : isFr ? 'Brève description de votre projet (Optionnel)' : 'Project brief (Optional)'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'تأسيس متجر إلكتروني، حجز علامة تجارية، استشارة ضريبية...' : 'Création SARL e-commerce, fiscalité...'}
                value={formData.projectIdea}
                onChange={(e) => setFormData({ ...formData, projectIdea: e.target.value })}
                className="w-full bg-slate-950/80 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-base shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all cursor-pointer transform hover:scale-[1.01]"
          >
            {isAr ? 'تأكيد حجز الاستشارة فوراً 🚀' : isFr ? 'Confirmer la Réservation Immédiate 🚀' : 'Confirm Instant Booking 🚀'}
          </button>
        </form>
      ) : (
        /* BOOKED CONFIRMATION CARD */
        <div className="space-y-6 relative z-10 text-center py-6 animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/50 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.4)]">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold font-mono">
              CONFIRMATION: #IKIBOOK-{Math.floor(1000 + Math.random() * 9000)}
            </span>
            <h4 className="text-2xl sm:text-3xl font-black text-white">
              {isAr ? 'تم تأكيد موعدك بنجاح!' : isFr ? 'Rendez-vous Confirmé avec Succès !' : 'Appointment Confirmed!'}
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isAr 
                ? `مرحباً بك أستاذ ${formData.fullName}، تم حجز جلستك مع ${selectedAdvisor.name.ar} يوم ${selectedDate} على الساعة ${selectedSlot}.`
                : `Merci ${formData.fullName}, votre session avec ${selectedAdvisor.name.fr} est planifiée pour le ${selectedDate} à ${selectedSlot}.`}
            </p>
          </div>

          {/* Details Box */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 max-w-md mx-auto text-left rtl:text-right text-xs space-y-2 text-slate-300">
            <div className="flex items-center gap-2 text-white font-bold pb-2 border-b border-slate-800">
              <Video className="w-4 h-4 text-orange-400" />
              <span>{isAr ? 'رابط اللقاء عبر Google Meet:' : isFr ? 'Lien Google Meet :' : 'Google Meet link:'}</span>
              <a href="https://meet.google.com/iki-startup-session" target="_blank" rel="noreferrer" className="text-orange-400 underline font-mono ml-auto rtl:mr-auto">
                meet.google.com/iki-startup
              </a>
            </div>
            <div className="flex justify-between">
              <span>{isAr ? 'المستشار:' : 'Expert:'}</span>
              <span className="text-white font-semibold">{selectedAdvisor.name[language] || selectedAdvisor.name.ar}</span>
            </div>
            <div className="flex justify-between">
              <span>{isAr ? 'الخدمة:' : 'Service:'}</span>
              <span className="text-emerald-400 font-semibold">{chosenService.title[language] || chosenService.title.ar}</span>
            </div>
            <div className="flex justify-between">
              <span>{isAr ? 'رقم الهاتف المسجل:' : 'Téléphone:'}</span>
              <span className="text-white font-mono">{formData.phone}</span>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            {isAr ? 'تم إرسال تذكير ورابط الجلسة عبر تطبيق WhatsApp إلى هاتفك.' : 'Un rappel avec le lien d\'accès a été envoyé sur votre WhatsApp.'}
          </p>

          <button
            onClick={() => setIsBooked(false)}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all cursor-pointer"
          >
            {isAr ? 'حجز موعد آخر' : isFr ? 'Prendre un autre RDV' : 'Book Another Session'}
          </button>
        </div>
      )}
    </div>
  );
};
