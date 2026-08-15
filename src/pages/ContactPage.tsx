import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
  Zap,
  ArrowUpRight,
  ShieldCheck,
  Copy,
  Check
} from 'lucide-react';

import avatarMahdi from '../assets/images/avatar_mahdi_cartoon_1786704165095.jpg';
import avatarSaad from '../assets/images/avatar_saad_cartoon_1786704176319.jpg';
import avatarSamir from '../assets/images/samir_ceo_photo_1786788305165.jpg';

interface ContactPageProps {
  language: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ language }) => {
  const t = translations[language];

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('تأسيس مشروع جديد');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ikipas@outlook.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const contactPersons = [
    {
      id: 'samir',
      name: language === 'ar' ? 'أستاذ سمير' : language === 'fr' ? 'Prof. Samir' : 'Prof. Samir',
      role: language === 'ar' ? 'المدير التنفيذي لمنصة IKIPAS' : language === 'fr' ? 'Directeur Exécutif - IKIPAS' : 'Executive Director - IKIPAS',
      roleBadge: language === 'ar' ? 'الرؤية وتطوير الأعمال' : language === 'fr' ? 'Vision & Business Dev' : 'Vision & Business Dev',
      description: language === 'ar'
        ? 'المشرف العام على الرؤية الاستراتيجية للمنصة وتطوير الأعمال والحلول الريادية.'
        : language === 'fr'
        ? 'Superviseur général de la vision stratégique, du développement commercial et des solutions d entrepreneuriat.'
        : 'General supervisor of strategic vision, business development, and entrepreneurial solutions.',
      phoneDisplay: '+212 661 862 506',
      phoneRaw: '+212661862506',
      whatsappUrl: 'https://wa.me/212661862506?text=' + encodeURIComponent('مرحباً أستاذ سمير، أود استشارة استراتيجية بخصوص مشروع على منصة IKIPAS.'),
      responseRate: 56,
      isHighSpeed: false,
      badgeColor: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
      avatar: avatarSamir,
      glowHover: 'group-hover:shadow-sky-500/40 group-hover:border-sky-400'
    },
    {
      id: 'mahdi',
      name: language === 'ar' ? 'المهدي' : language === 'fr' ? 'El Mahdi' : 'El Mahdi',
      role: language === 'ar' ? 'المسؤول عن تطوير المواقع الإلكترونية' : language === 'fr' ? 'Responsable Développement Web' : 'Lead Web & Tech Developer',
      roleBadge: language === 'ar' ? 'تطوير المنصات والحلول التقنية' : language === 'fr' ? 'Tech & Dev Web' : 'Tech & Web Platform Dev',
      description: language === 'ar'
        ? 'خبير برمجة وتطوير الواجهات الذكية والحلول التقنية المخصصة.'
        : language === 'fr'
        ? 'Expert en programmation, développement d interfaces intelligentes et solutions logicielles sur-mesure.'
        : 'Expert in programming, intelligent user interfaces, and bespoke tech platforms.',
      phoneDisplay: '07 00 63 56 66',
      phoneRaw: '+212700635666',
      whatsappUrl: 'https://wa.me/212700635666?text=' + encodeURIComponent('مرحباً المهدي، أود الاستفسار حول تطوير موقع أو منصة تقنية لمشروعي.'),
      responseRate: 96,
      isHighSpeed: true,
      badgeColor: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400',
      avatar: avatarMahdi,
      glowHover: 'group-hover:shadow-emerald-500/40 group-hover:border-emerald-400'
    },
    {
      id: 'saad',
      name: language === 'ar' ? 'سعد' : language === 'fr' ? 'Saad' : 'Saad',
      role: language === 'ar' ? 'خبير التسويق وجلب العملاء' : language === 'fr' ? 'Expert Marketing & Acquisition' : 'Growth & Acquisition Specialist',
      roleBadge: language === 'ar' ? 'الحملات الإعلانية ونمو المبيعات' : language === 'fr' ? 'Growth & Ads' : 'Growth & Customer Acquisition',
      description: language === 'ar'
        ? 'مسؤول الحملات الإعلانية وتنمية المبيعات وجذب الشركاء والعملاء.'
        : language === 'fr'
        ? 'Responsable des campagnes publicitaires, de la croissance des ventes et de l acquisition clients.'
        : 'In charge of advertising campaigns, sales growth, partner engagement, and customer acquisition.',
      phoneDisplay: '07 80 46 13 74',
      phoneRaw: '+212780461374',
      whatsappUrl: 'https://wa.me/212780461374?text=' + encodeURIComponent('مرحباً سعد، أود استشارة حول الحملات التسويقية وجلب أول الزبائن لمشروعي.'),
      responseRate: 96,
      isHighSpeed: true,
      badgeColor: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400',
      avatar: avatarSaad,
      glowHover: 'group-hover:shadow-emerald-500/40 group-hover:border-emerald-400'
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* HEADER HERO */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
          <MessageSquare className="w-4 h-4" />
          <span>{t.contactBadge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white font-['Cairo'] leading-tight">
          {t.contactTitle}
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {t.contactSubtitle}
        </p>
      </div>

      {/* 3 CONTACT CARDS GRID */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white font-['Cairo'] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span>
              {language === 'ar' ? 'المستشارون وفريق القيادة المباشر' : language === 'fr' ? 'Conseillers & Direction Directe' : 'Direct Advisors & Leadership'}
            </span>
          </h2>
          <span className="text-xs text-slate-400">
            {language === 'ar' ? 'تواصل فوري عبر واتساب أو الهاتف' : language === 'fr' ? 'Contact instantané WhatsApp / Appel' : 'Instant WhatsApp & Call Support'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {contactPersons.map((person) => (
            <div
              key={person.id}
              className="group glass-card rounded-3xl p-6 sm:p-7 border border-slate-800 hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between relative overflow-hidden shadow-xl"
            >
              {/* Top ambient glow on hover */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Header Row: Avatar + Response Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div className="relative">
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className={`w-20 h-20 rounded-2xl object-cover border-2 border-slate-700 shadow-xl transition-all duration-300 ${person.glowHover} group-hover:scale-105`}
                    />
                    <div className="absolute -bottom-2 -right-1">
                      {person.isHighSpeed ? (
                        <span className="flex h-4 w-4 relative" title="رد فائق السرعة">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-slate-900" title="متاح للاستشارة"></span>
                      )}
                    </div>
                  </div>

                  {/* Response Rate Metric Badge */}
                  <div className="text-left space-y-1">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border shadow-sm ${
                        person.isHighSpeed
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-emerald-500/10'
                          : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                      }`}
                    >
                      {person.isHighSpeed && <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />}
                      <span>
                        {language === 'ar'
                          ? `نسبة الرد: ${person.responseRate}%`
                          : language === 'fr'
                          ? `Taux de rép: ${person.responseRate}%`
                          : `Reply rate: ${person.responseRate}%`}
                      </span>
                    </div>

                    {person.isHighSpeed && (
                      <div className="text-[10px] text-emerald-400 font-semibold text-right flex items-center justify-end gap-1">
                        <span>{language === 'ar' ? '⚡ استجابة فائقة السرعة' : language === 'fr' ? '⚡ Réponse ultra-rapide' : '⚡ Ultra-fast reply'}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Person Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-xl font-bold text-white font-['Cairo'] group-hover:text-orange-400 transition-colors">
                      {person.name}
                    </h3>
                  </div>

                  <p className="text-xs font-semibold text-orange-400/90 leading-tight">
                    {person.role}
                  </p>

                  <p className="text-slate-300 text-xs leading-relaxed pt-1">
                    {person.description}
                  </p>
                </div>

                {/* Direct Phone Number Bar */}
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {language === 'ar' ? 'الهاتف المباشر:' : language === 'fr' ? 'Tél direct:' : 'Direct Phone:'}
                  </span>
                  <span className="text-xs font-bold text-white dir-ltr font-mono">
                    {person.phoneDisplay}
                  </span>
                </div>
              </div>

              {/* ACTION BUTTONS (WhatsApp & Direct Call) */}
              <div className="pt-6 grid grid-cols-2 gap-2.5 relative z-10">
                <a
                  href={person.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/20 group/btn"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-200 group-hover/btn:scale-110 transition-transform" />
                  <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>

                <a
                  href={`tel:${person.phoneRaw}`}
                  className="py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 hover:border-orange-500/50 transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Phone className="w-4 h-4 text-orange-400" />
                  <span>{language === 'ar' ? 'اتصال' : language === 'fr' ? 'Appeler' : 'Call'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GENERAL OFFICIAL CHANNELS FOOTER BANNER */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 border border-orange-500/30 bg-gradient-to-br from-slate-900/90 via-slate-950 to-orange-950/20 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
          {/* Left: General Info Header */}
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'ar' ? 'القنوات الرسمية العامة للمنصة' : language === 'fr' ? 'Canaux Officiels de la Plateforme' : 'Official Platform Channels'}</span>
            </div>
            <h3 className="text-2xl font-black text-white font-['Cairo']">
              IKIPAS / IKI STARTUP
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {language === 'ar'
                ? 'فريق الدعم المؤسسي والإداري متاح للرد على استفسارات الشراكات والمواكبة المقاولاتية الشاملة.'
                : language === 'fr'
                ? 'Notre support institutionnel et administratif est disponible pour vos partenariats et projets.'
                : 'Our corporate support team is available for partnerships and startup incubation inquiries.'}
            </p>
          </div>

          {/* Right: Quick Action Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full lg:w-auto">
            {/* Email Card with Copy Button */}
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">
                    {language === 'ar' ? 'البريد الرسمي' : language === 'fr' ? 'Email Officiel' : 'Official Email'}
                  </span>
                  <a href="mailto:ikipas@outlook.com" className="text-xs font-bold text-white hover:text-orange-400 transition dir-ltr">
                    ikipas@outlook.com
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Instagram Card */}
            <a
              href="https://instagram.com/iki_startup"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-pink-500/50 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">
                    {language === 'ar' ? 'إنستغرام' : 'Instagram'}
                  </span>
                  <span className="text-xs font-bold text-white group-hover:text-pink-400 transition dir-ltr">
                    @iki_startup
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Main Phone Card */}
            <a
              href="tel:+212661862506"
              className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500/50 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">
                    {language === 'ar' ? 'الهاتف الرئيسي' : language === 'fr' ? 'Téléphone Principal' : 'Main Phone'}
                  </span>
                  <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition dir-ltr font-mono">
                    +212 661 862 506
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* DETAILED INQUIRY FORM & LOCATION MAP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-slate-800 space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white font-['Cairo']">
              {language === 'ar' ? 'أو اترك رسالة مفصلة حول فكرة مشروعك' : language === 'fr' ? 'Ou envoyez un message détaillé sur votre projet' : 'Or Send a Detailed Message About Your Project'}
            </h2>
            <p className="text-xs text-slate-400">
              {language === 'ar' ? 'سيتواصل معك المستشار المختص عبر الهاتف أو الواتساب فور استلام تفاصيل الفكرة' : language === 'fr' ? 'Le conseiller approprié vous recontactera rapidement' : 'The appropriate advisor will get back to you promptly'}
            </p>
          </div>

          {!formSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.fullNameLabel}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Youssef"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.emailLabel}</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ikipas@outlook.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right transition"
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
                    placeholder="+212 661 862 506"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 dir-ltr text-right transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.messageSubjectLabel}</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                  >
                    <option value="استشارة استراتيجية (أستاذ سمير)">{language === 'ar' ? 'استشارة استراتيجية وتأسيس (أستاذ سمير)' : 'Strategic Consultation (Prof. Samir)'}</option>
                    <option value="تطوير موقع / منصة (المهدي)">{language === 'ar' ? 'تطوير موقع أو منصة تقنية (المهدي)' : 'Web/Platform Development (El Mahdi)'}</option>
                    <option value="تسويق ونمو المبيعات (سعد)">{language === 'ar' ? 'تسويق وإعلانات واكتساب زبائن (سعد)' : 'Marketing & Growth (Saad)'}</option>
                    <option value="حجز الاسم والعلامة">{language === 'ar' ? 'حجز الاسم والعلامة التجارية OMPIC' : 'Name & Trademark Reservation'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t.messageContentLabel}</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={language === 'ar' ? 'اشرح لنا فكرة مشروعك، مجاله، والمرحلة التي وصلت إليها حالياً...' : 'Describe your project idea and current stage...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl hover:scale-[1.01] transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span>{t.sendMessageBtn}</span>
              </button>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4 bg-slate-950 rounded-2xl p-6 border border-emerald-500/30">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white font-['Cairo']">
                {t.messageSentSuccess}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ar' ? 'تم توجيه رسالتك إلى المستشار المناسب وسيتواصل معك في أقرب وقت.' : 'Your message has been routed to the appropriate advisor.'}
              </p>
            </div>
          )}
        </div>

        {/* Working Hours & Map Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white font-['Cairo'] flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-400" />
              <span>{language === 'ar' ? 'ساعات المرافقة والمقر' : language === 'fr' ? 'Horaires & Siège' : 'Office & Working Hours'}</span>
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">
                    {language === 'ar' ? 'أوقات العمل والتواصل' : language === 'fr' ? 'Heures de Contact' : 'Support Hours'}
                  </span>
                  <span className="font-bold text-white">
                    {language === 'ar' ? 'الاثنين - السبت: 09:00 - 19:00' : language === 'fr' ? 'Lundi - Samedi: 09:00 - 19:00' : 'Monday - Saturday: 09:00 - 19:00'}
                  </span>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">
                    {language === 'ar' ? 'المقر الرئيسي للمنصة' : language === 'fr' ? 'Siège Principal' : 'Headquarters'}
                  </span>
                  <span className="font-bold text-white">
                    {language === 'ar' ? 'الدار البيضاء / الرباط – المملكة المغربية' : language === 'fr' ? 'Casablanca / Rabat – Maroc' : 'Casablanca / Rabat – Morocco'}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Interactive Map Box */}
          <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 h-60 relative shadow-xl">
            <iframe
              title="Google Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106376.72621743632!2d-7.669394628830155!3d33.57241081512181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca!5e0!3m2!1sen!2sma!4v1680000000000!5m2!1sen!2sma"
              className="w-full h-full filter opacity-80 invert contrast-125"
              loading="lazy"
            />
            <div className="absolute bottom-3 right-3 bg-slate-950/90 border border-slate-800 px-3 py-1.5 rounded-xl text-xs text-white font-bold backdrop-blur-md flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{language === 'ar' ? '📍 منصة رقمية مواكبة للمقاولات' : '📍 Digital Incubation Hub'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
