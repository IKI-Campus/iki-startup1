import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { 
  FileText, 
  Sparkles, 
  Printer, 
  RotateCcw, 
  CheckCircle, 
  Lightbulb, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Wrench, 
  Target, 
  HeartHandshake, 
  Truck
} from 'lucide-react';

interface BusinessModelCanvasBuilderProps {
  language: Language;
}

interface CanvasPreset {
  id: string;
  name: { ar: string; fr: string; en: string };
  data: Record<string, { ar: string; fr: string; en: string }>;
}

const presets: CanvasPreset[] = [
  {
    id: 'ecommerce',
    name: {
      ar: 'متجر تجارة إلكترونية ودفع عند الاستلام (E-Commerce Maroc)',
      fr: 'Boutique E-commerce & COD (Maroc)',
      en: 'E-commerce & Cash on Delivery (Morocco)'
    },
    data: {
      partners: {
        ar: 'شركات التوصيل المحلية (Amana, Cathedis, Ozone)، مصنعو ومستوردو المنتجات في الدار البيضاء، بوابات الدفع CMI/PayZone.',
        fr: 'Sociétés de livraison locales (Amana, Cathedis), fournisseurs grossistes Casablanca, passerelle CMI.',
        en: 'Local delivery carriers (Amana, Cathedis), wholesale suppliers in Casablanca, CMI payment gateway.'
      },
      activities: {
        ar: 'إدارة متجر Shopify/WooCommerce، إنتاج محتوى إعلاني فيديو (UGC)، متابعة تأكيد الطلبيات هاتفياً (Call Center).',
        fr: 'Gestion boutique en ligne, création pubs vidéo (UGC), confirmation téléphonique des commandes.',
        en: 'Shopify/Woo store management, video UGC ads creation, phone order confirmation.'
      },
      resources: {
        ar: 'مخزن بضائع، حسابات إعلانية Meta/TikTok، فريق خدمة عملاء، هوية بصرية متميزة من IKI.',
        fr: 'Stock produits, comptes pubs Meta/TikTok, équipe service client, branding IKI.',
        en: 'Product inventory, Meta/TikTok ad accounts, customer care team, IKI brand kit.'
      },
      valueProp: {
        ar: 'منتجات أصلية بجودة عالية، توصيل سريع خلال 24-48 ساعة لجميع مدن المغرب، مع إمكانية المعاينة والدفع عند الاستلام.',
        fr: 'Produits certifiés de qualité, livraison 24-48h partout au Maroc avec paiement à la livraison sécurisé.',
        en: 'High quality certified products, 24-48h delivery across Morocco with safe Cash on Delivery.'
      },
      relations: {
        ar: 'دعم سريع عبر واتساب، رسائل SMS لتتبع الشحنة، سياسة استبدال سلسة خلال 7 أيام.',
        fr: 'Support WhatsApp réactif, SMS de suivi colis, politique d\'échange sous 7 jours.',
        en: 'Fast WhatsApp support, tracking SMS notifications, hassle-free 7-day exchange.'
      },
      channels: {
        ar: 'إعلانات إنستغرام وتيك توك، المتجر الإلكتروني، متجر إنستغرام، التسويق عبر المؤثرين.',
        fr: 'Campagnes Instagram & TikTok Ads, site web responsive, marketing d\'influenceurs.',
        en: 'Instagram & TikTok Ads, mobile-first website, influencer marketing.'
      },
      segments: {
        ar: 'الشباب والنساء والمهنيون في المدن الكبرى (الدار البيضاء، الرباط، مراكش، طنجة) الذين يبحثون عن حلول سريعة وموثوقة.',
        fr: 'Hommes et femmes 20-45 ans urbains (Casablanca, Rabat, Marrakech) cherchant praticité et fiabilité.',
        en: 'Urban consumers aged 20-45 looking for convenience, premium goods, and safe local ordering.'
      },
      costs: {
        ar: 'كلفة شراء البضاعة، ميزانية الإعلانات الممولة (Media Buying)، رسوم التوصيل، عمولات التخزين والتغليف.',
        fr: 'Achat de stock, budget pub Meta/TikTok, frais d\'expédition livraison, emballages personnalisés.',
        en: 'Product COGS, Meta/TikTok ad spend, shipping fees, custom packaging.'
      },
      revenues: {
        ar: 'المبيعات المباشرة للمنتجات، باقات عروض إضافية (Upselling & Cross-selling)، اشتراكات دورية للمنتجات المستهلكة.',
        fr: 'Vente directe des produits, offres groupées (Upselling), programmes fidélité.',
        en: 'Direct product sales, bundled upsells, recurring purchase loyalty programs.'
      }
    }
  },
  {
    id: 'saas',
    name: {
      ar: 'منصة رقمية ناشئة / SaaS (Tech Startup)',
      fr: 'Plateforme Digitale / SaaS (Tech Startup)',
      en: 'SaaS / Digital Platform Startup'
    },
    data: {
      partners: {
        ar: 'مزودو السحابة (AWS/Google Cloud)، مكاتب التأسيس IKI STARTUP، مسرعات الأعمال (Technopark, 212Founders).',
        fr: 'Fournisseurs Cloud (AWS/GCP), IKI STARTUP, incubateurs & accélérateurs (Technopark, 212Founders).',
        en: 'Cloud providers (AWS/GCP), IKI STARTUP, Moroccan startup hubs (Technopark, 212Founders).'
      },
      activities: {
        ar: 'تطوير البرمجيات والتحديث المستمر، تحسين محركات البحث (SEO)، تسويق المحتوى ودعم الزبائن.',
        fr: 'Développement logiciel continu, SEO, content marketing B2B, customer success.',
        en: 'Continuous software engineering, B2B SEO, content marketing, customer success.'
      },
      resources: {
        ar: 'فريق مطورين، براءة اختراع وكود مصدري محمي، واجهة مستخدم UX متطورة.',
        fr: 'Équipe tech dévouée, code propriétaire sécurisé, UX/UI moderne.',
        en: 'Dedicated engineering squad, proprietary codebase, modern UI/UX.'
      },
      valueProp: {
        ar: 'أتمتة العمليات اليومية للشركات الصغرى والمتوسطة بالمغرب، توفير 70% من الوقت والتكلفة مع واجهة عربية وفرنسية.',
        fr: 'Automatisation des processus pour PME marocaines : gain de 70% de temps avec interface bilingue.',
        en: 'Process automation for Moroccan SMEs: save 70% time & overhead with a bilingual platform.'
      },
      relations: {
        ar: 'مرافقة تشغيلية (Onboarding)، تدريب مجاني عبر زووم، مجتمع مستخدمين مغلق.',
        fr: 'Accompagnement onboarding personnalisé, webinaires de formation, communauté privée.',
        en: 'Personalized onboarding, live webinars, private user community.'
      },
      channels: {
        ar: 'شبكة لينكد إن (LinkedIn B2B)، توصيات العملاء، إعلانات Google Search، الشراكات المؤسساتية.',
        fr: 'LinkedIn B2B outreach, bouche-à-oreille, Google Ads, partenariats corporate.',
        en: 'LinkedIn B2B outreach, referral loop, Google Ads, institutional partnerships.'
      },
      segments: {
        ar: 'الشركات الناشئة، مكاتب الاستشارة، والشركات التجارية الراغبة في التحول الرقمي.',
        fr: 'Startups, cabinets de conseil, commerces et PME en transition digitale.',
        en: 'Startups, consulting practices, and SMEs undergoing digital transformation.'
      },
      costs: {
        ar: 'رواتب المطورين، كلفة الخوادم والبنية التحتية، الحملات التسويقية، الرخص القانونية.',
        fr: 'Salaires ingénieurs, serveurs Cloud, acquisition marketing, licences & frais légaux.',
        en: 'Engineering payroll, cloud infrastructure, marketing acquisition, legal compliance.'
      },
      revenues: {
        ar: 'اشتراكات شهرية وسنوية (MRR/ARR)، خدمات التخصيص والتدريب المتقدم للشركات الكبرى.',
        fr: 'Abonnements mensuels/annuels (SaaS MRR), services d\'intégration sur mesure.',
        en: 'Monthly/Annual SaaS subscriptions (MRR), custom enterprise integrations.'
      }
    }
  }
];

export const BusinessModelCanvasBuilder: React.FC<BusinessModelCanvasBuilderProps> = ({
  language,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('ecommerce');
  const [canvasData, setCanvasData] = useState<Record<string, string>>(() => {
    const p = presets[0];
    const initial: Record<string, string> = {};
    Object.keys(p.data).forEach((key) => {
      initial[key] = p.data[key][language] || p.data[key].ar;
    });
    return initial;
  });

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const p = presets.find((item) => item.id === presetId);
    if (p) {
      const updated: Record<string, string> = {};
      Object.keys(p.data).forEach((key) => {
        updated[key] = p.data[key][language] || p.data[key].ar;
      });
      setCanvasData(updated);
    }
  };

  const handleFieldChange = (fieldKey: string, value: string) => {
    setCanvasData((prev) => ({ ...prev, [fieldKey]: value }));
  };

  const handlePrint = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.5 },
      });
    } catch {
      // Safe fallback
    }
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-800/80 pb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isAr ? 'أداة التخطيط الاستراتيجي' : isFr ? 'Outil Stratégique Lean Canvas' : 'Lean Business Canvas Builder'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? 'مخطط نموذج العمل التجاري (Business Model Canvas)' : isFr ? 'Matrice Business Model Canvas Interactive' : 'Interactive Business Model Canvas'}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {isAr 
              ? 'صمّم أركان مشروعك الـ 9 في صفحة واحدة واستخرجها جاهزة للتقديم أمام المستثمرين والبنوك' 
              : isFr 
              ? 'Structurez les 9 blocs de votre startup sur une seule page, prête à être imprimée ou exportée'
              : 'Structure your 9 startup blocks on a single page, ready to present to partners and banks'}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(249,115,22,0.35)] transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {isAr ? 'طباعة وتصدير PDF' : isFr ? 'Imprimer / Exporter PDF' : 'Print / Export PDF'}
          </button>
        </div>
      </div>

      {/* Preset Quick Fill Selectors */}
      <div className="mb-6 flex flex-wrap items-center gap-3 relative z-10">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {isAr ? 'نماذج ملء جاهزة:' : isFr ? 'Modèles prédéfinis :' : 'Quick Presets:'}
        </span>
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => handleSelectPreset(p.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
              selectedPresetId === p.id
                ? 'bg-orange-500/20 border-orange-500 text-orange-400 shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {p.name[language] || p.name.ar}
          </button>
        ))}
      </div>

      {/* 9-BOX CANVAS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 relative z-10 text-slate-100">
        {/* 1. Key Partners */}
        <div className="md:col-span-1 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex flex-col">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4" />
            <span>{isAr ? '1. الشركاء الرئيسيون' : isFr ? '1. Partenaires Clés' : '1. Key Partners'}</span>
          </div>
          <textarea
            value={canvasData.partners || ''}
            onChange={(e) => handleFieldChange('partners', e.target.value)}
            rows={7}
            className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
            placeholder={isAr ? 'من هم شركاؤك والموردون الأساسيون؟' : 'Partenaires & fournisseurs stratégiques...'}
          />
        </div>

        {/* 2. Key Activities & Resources (Column 2) */}
        <div className="md:col-span-1 space-y-3.5 flex flex-col">
          {/* 2a. Key Activities */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex-1 flex flex-col">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-xs uppercase tracking-wider">
              <Wrench className="w-4 h-4" />
              <span>{isAr ? '2. الأنشطة الرئيسية' : isFr ? '2. Activités Clés' : '2. Key Activities'}</span>
            </div>
            <textarea
              value={canvasData.activities || ''}
              onChange={(e) => handleFieldChange('activities', e.target.value)}
              rows={3}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
              placeholder={isAr ? 'أهم المهام التشغيلية اليومية...' : 'Actions vitales pour le business...'}
            />
          </div>

          {/* 2b. Key Resources */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex-1 flex flex-col">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>{isAr ? '6. الموارد الرئيسية' : isFr ? '6. Ressources Clés' : '6. Key Resources'}</span>
            </div>
            <textarea
              value={canvasData.resources || ''}
              onChange={(e) => handleFieldChange('resources', e.target.value)}
              rows={3}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
              placeholder={isAr ? 'الأصول المادية والبشرية والتقنية...' : 'Actifs matériels, humains et tech...'}
            />
          </div>
        </div>

        {/* 3. Value Proposition (Center Highlight) */}
        <div className="md:col-span-1 p-4 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900 border-2 border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.2)] space-y-2 flex flex-col">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? '3. القيمة المقترحة' : isFr ? '3. Proposition de Valeur' : '3. Value Proposition'}</span>
          </div>
          <textarea
            value={canvasData.valueProp || ''}
            onChange={(e) => handleFieldChange('valueProp', e.target.value)}
            rows={7}
            className="w-full bg-slate-900/80 border border-orange-500/30 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-orange-400 transition-colors resize-none flex-1 font-sans leading-relaxed"
            placeholder={isAr ? 'ما الذي يجعلك فريداً وأفضل من غيرك؟' : 'Ce qui vous rend unique et indispensable...'}
          />
        </div>

        {/* 4. Customer Relationships & Channels (Column 4) */}
        <div className="md:col-span-1 space-y-3.5 flex flex-col">
          {/* 4a. Customer Relationships */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex-1 flex flex-col">
            <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>{isAr ? '4. علاقات العملاء' : isFr ? '4. Relation Client' : '4. Customer Relations'}</span>
            </div>
            <textarea
              value={canvasData.relations || ''}
              onChange={(e) => handleFieldChange('relations', e.target.value)}
              rows={3}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
              placeholder={isAr ? 'كيف تحافظ على الزبون وولائه؟' : 'Comment fidéliser vos utilisateurs...'}
            />
          </div>

          {/* 4b. Channels */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex-1 flex flex-col">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              <span>{isAr ? '7. قنوات الوصول' : isFr ? '7. Canaux de Distribution' : '7. Channels'}</span>
            </div>
            <textarea
              value={canvasData.channels || ''}
              onChange={(e) => handleFieldChange('channels', e.target.value)}
              rows={3}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
              placeholder={isAr ? 'أين يجدك الزبائن؟ وكيف تسلم الخدمة؟' : 'Canaux d\'acquisition et de vente...'}
            />
          </div>
        </div>

        {/* 5. Customer Segments */}
        <div className="md:col-span-1 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 flex flex-col">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <Target className="w-4 h-4" />
            <span>{isAr ? '5. شرائح العملاء' : isFr ? '5. Segments Clients' : '5. Customer Segments'}</span>
          </div>
          <textarea
            value={canvasData.segments || ''}
            onChange={(e) => handleFieldChange('segments', e.target.value)}
            rows={7}
            className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none flex-1 font-sans leading-relaxed"
            placeholder={isAr ? 'من هو زبونك المستهدف بدقة؟' : 'Profil précis de votre client idéal...'}
          />
        </div>

        {/* BOTTOM ROW: Cost Structure (Left/Half) & Revenue Streams (Right/Half) */}
        <div className="md:col-span-2.5 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
            <DollarSign className="w-4 h-4" />
            <span>{isAr ? '8. هيكل التكاليف (Cost Structure)' : isFr ? '8. Structure des Coûts' : '8. Cost Structure'}</span>
          </div>
          <textarea
            value={canvasData.costs || ''}
            onChange={(e) => handleFieldChange('costs', e.target.value)}
            rows={3}
            className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none font-sans leading-relaxed"
            placeholder={isAr ? 'أهم التكاليف الثابتة والمتغيرة...' : 'Dépenses fixes et variables...'}
          />
        </div>

        <div className="md:col-span-2.5 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" />
            <span>{isAr ? '9. مصادر الإيرادات (Revenue Streams)' : isFr ? '9. Flux de Revenus' : '9. Revenue Streams'}</span>
          </div>
          <textarea
            value={canvasData.revenues || ''}
            onChange={(e) => handleFieldChange('revenues', e.target.value)}
            rows={3}
            className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500 transition-colors resize-none font-sans leading-relaxed"
            placeholder={isAr ? 'كيف ستربح المال ومن أين تأتي التدفقات؟' : 'Modèles de monétisation et prix...'}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 relative z-10">
        <span>
          {isAr 
            ? '💡 نصيحة: يمكنك تعديل أي خانة مباشرة، ثم النقر على "طباعة وتصدير PDF" لحفظ نسختك المخصصة.' 
            : isFr 
            ? '💡 Astuce : Vous pouvez éditer chaque cellule en direct puis exporter votre canvas en PDF.'
            : '💡 Tip: You can edit each block in real time and export your finished canvas to PDF.'}
        </span>
      </div>
    </div>
  );
};
