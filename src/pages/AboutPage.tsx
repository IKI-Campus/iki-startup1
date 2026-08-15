import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import {
  Rocket,
  ShieldCheck,
  Target,
  Sparkles,
  Zap,
  Users,
  Award,
  CheckCircle2,
  Heart,
  TrendingUp,
  Globe
} from 'lucide-react';

import avatarMahdi from '../assets/images/avatar_mahdi_cartoon_1786704165095.jpg';
import avatarSaad from '../assets/images/avatar_saad_cartoon_1786704176319.jpg';
import avatarSamir from '../assets/images/samir_ceo_photo_1786788305165.jpg';

interface AboutPageProps {
  language: Language;
  setCurrentPage: (page: PageId) => void;
  onOpenBookingModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  language,
  setCurrentPage,
  onOpenBookingModal,
}) => {
  const t = translations[language];

  const coreValues = [
    {
      title: t.value1Title,
      desc: t.value1Desc,
      icon: <ShieldCheck className="w-6 h-6 text-orange-400" />
    },
    {
      title: t.value2Title,
      desc: t.value2Desc,
      icon: <Sparkles className="w-6 h-6 text-amber-400" />
    },
    {
      title: t.value3Title,
      desc: t.value3Desc,
      icon: <Zap className="w-6 h-6 text-emerald-400" />
    },
    {
      title: language === 'ar' ? 'الالتزام بالنتائج' : language === 'fr' ? 'Engagement & Résultats' : 'Commitment to Results',
      desc: language === 'ar' ? 'هدفنا ليس فقط إطلاق المشروع، بل ضمان تحقيقه لمبيعات حقيقية واستمرارية في السوق.' : language === 'fr' ? 'Notre objectif est d assurer des ventes réelles et une durabilité sur le marché.' : 'Our goal is ensuring real sales traction and long-term sustainability.',
      icon: <TrendingUp className="w-6 h-6 text-purple-400" />
    }
  ];

  const teamMembers = [
    {
      name: language === 'ar' ? 'المهدي' : language === 'fr' ? 'El Mahdi' : 'El Mahdi',
      role: language === 'ar' ? 'ضمن فريق IKI-STARTUP' : language === 'fr' ? 'Membre de l\'équipe IKI-STARTUP' : 'IKI-STARTUP Team Member',
      title: language === 'ar' ? 'مستشار التقنيات والأتمتة السحابية' : language === 'fr' ? 'Conseiller Tech & Automatisation' : 'Tech & Cloud Automation Advisor',
      specialty: language === 'ar' ? 'تطوير البنية التحتية البرمجية، الربط السحابي، وأتمتة مسارات تأسيس الشركات الناشئة.' : language === 'fr' ? 'Développement d infrastructure logicielle et automatisation des startups.' : 'Software infrastructure development and startup workflows automation.',
      avatar: avatarMahdi,
      tagColor: 'bg-orange-500/10 border-orange-500/30 text-orange-400'
    },
    {
      name: language === 'ar' ? 'سعد' : language === 'fr' ? 'Saad' : 'Saad',
      role: language === 'ar' ? 'ضمن فريق IKI-STARTUP' : language === 'fr' ? 'Membre de l\'équipe IKI-STARTUP' : 'IKI-STARTUP Team Member',
      title: language === 'ar' ? 'مستشار نمو الأعمال والتسويق الرقمي' : language === 'fr' ? 'Conseiller Growth & Stratégie' : 'Growth & Business Strategy Advisor',
      specialty: language === 'ar' ? 'دراسة الأسواق، استراتيجيات جذب أول 100 زبون، وتطوير نماذج العائد المالي والاستثماري.' : language === 'fr' ? 'Étude de marché, acquisition clients et modélisation financière.' : 'Market research, customer acquisition, and unit economics modeling.',
      avatar: avatarSaad,
      tagColor: 'bg-amber-500/10 border-amber-500/30 text-amber-400'
    },
    {
      name: language === 'ar' ? 'سمير' : language === 'fr' ? 'Samir' : 'Samir',
      role: language === 'ar' ? 'المدير التنفيذي لمنصة IKIPAS' : language === 'fr' ? 'Directeur Exécutif - IKIPAS' : 'Executive Director - IKIPAS',
      title: language === 'ar' ? 'المدير التنفيذي لمنصة IKIPAS' : language === 'fr' ? 'Directeur Exécutif Plateforme IKIPAS' : 'Executive Director IKIPAS Platform',
      specialty: language === 'ar' ? 'قيادة الرؤية الاستراتيجية وتوسيع الشراكات وتطوير منظومة IKIPAS المتكاملة للمقاولين والشركات.' : language === 'fr' ? 'Pilotage stratégique, développement de partenariats et écosystème IKIPAS.' : 'Strategic vision, ecosystem partnerships, and scaling the IKIPAS platform.',
      avatar: avatarSamir,
      tagColor: 'bg-sky-500/10 border-sky-500/30 text-sky-400'
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* HERO SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
          <Rocket className="w-4 h-4" />
          <span>{t.aboutBadge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white font-['Cairo'] leading-tight">
          {t.aboutTitle}
        </h1>

        <p className="text-slate-300 text-base sm:text-lg">
          {t.aboutSubtitle}
        </p>
      </div>

      {/* VISION & MISSION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card rounded-3xl p-8 space-y-4 border border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white font-['Cairo']">{t.ourVisionTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {t.ourVisionDesc}
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 space-y-4 border border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white font-['Cairo']">{t.ourMissionTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {t.ourMissionDesc}
          </p>
        </div>
      </div>

      {/* CORE VALUES */}
      <section className="space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white font-['Cairo']">
            {t.ourValuesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((v, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-6 space-y-4 border border-slate-800 hover:border-orange-500/30 transition">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                {v.icon}
              </div>
              <h4 className="text-lg font-bold text-white font-['Cairo']">{v.title}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white font-['Cairo']">
            {language === 'ar' ? 'فريق العمل والقيادة' : language === 'fr' ? 'Notre Équipe & Direction' : 'Leadership & Team'}
          </h2>
          <p className="text-slate-400 text-sm">
            {language === 'ar'
              ? 'كفاءات متخصصة ترافقك في كل خطوة من الفكرة إلى إطلاق ونمو شركتك الناشئة'
              : language === 'fr'
              ? 'Des experts dévoués pour vous accompagner de l idée jusqu au succès de votre startup'
              : 'Dedicated experts guiding you from early ideation to scaling your startup'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="group glass-card rounded-3xl p-6 text-center space-y-4 border border-slate-800 hover:border-orange-500/40 transition-all duration-300 transform hover:-translate-y-1.5"
            >
              <div className="relative inline-block mx-auto">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-28 h-28 rounded-full object-cover mx-auto border-2 border-orange-500/50 shadow-2xl shadow-orange-500/10 ring-4 ring-slate-900 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-orange-500/50 group-hover:border-orange-400 group-hover:scale-105"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap bg-slate-900 border border-slate-700 shadow-md group-hover:border-orange-500/40 transition-all duration-300">
                  <span className={member.tagColor.split(' ').pop()}>{member.name}</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <h4 className="text-xl font-bold text-white font-['Cairo'] group-hover:text-orange-400 transition-colors duration-300">{member.name}</h4>
                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold border border-dashed text-slate-300 bg-slate-900/80">
                  {member.role}
                </div>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{member.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="rounded-3xl bg-slate-900 border border-slate-800 p-10 text-center space-y-6">
        <h2 className="text-3xl font-bold text-white font-['Cairo']">
          {t.finalCtaTitle}
        </h2>
        <button
          onClick={onOpenBookingModal}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl hover:scale-105 transition"
        >
          {t.talkToConsultant}
        </button>
      </section>
    </div>
  );
};
