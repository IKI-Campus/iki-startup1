import { ServicePackage, Testimonial, Article, ResourceTemplate } from '../types';
import articleEcommerceImg from '../assets/images/regenerated_image_1786729457783.jpg';

export const servicePackages: ServicePackage[] = [
  {
    id: 'ideation',
    name: {
      ar: 'باقة الفكرة والريادة',
      fr: 'Offre Idéation & Validation',
      en: 'Ideation & Validation Package'
    },
    price: '2,490 DH',
    period: {
      ar: 'مشرع / دفعة واحدة',
      fr: 'Par Projet / Unique',
      en: 'Per Project / One-time'
    },
    description: {
      ar: 'مثالية للراغبين في صياغة الفكرة وتحويلها إلى نموذج عمل واضح وتحديد شريحة العملاء المستهدفة.',
      fr: 'Idéale pour valider votre concept et structurer un Business Model Canvas solide.',
      en: 'Ideal for validating your concept and structuring a solid Business Model Canvas.'
    },
    features: [
      { ar: '3 جلسات استشارية فردية (1-on-1)', fr: '3 Sessions de mentorat individuel', en: '3 One-on-one consultation sessions' },
      { ar: 'إعداد نموذج العمل التجاري Lean Canvas', fr: 'Élaboration du Lean Business Model', en: 'Lean Canvas Business Model design' },
      { ar: 'تحليل المنافسين ودراسة السوق الأولية', fr: 'Étude de marché initiale & concurrence', en: 'Initial market study & competitor analysis' },
      { ar: 'خطة عمل أولية (Action Plan 90 يوم)', fr: 'Feuille de route sur 90 jours', en: '90-Day Startup Action Plan' },
      { ar: 'تقرير فحص توفر الاسم والعلامة التجارية', fr: 'Rapport de vérification de nom & marque', en: 'Brand Name & Trademark check report' }
    ]
  },
  {
    id: 'creation',
    highlighted: true,
    badge: {
      ar: 'الأكثر طلباً ⭐',
      fr: 'Le Plus Populaire ⭐',
      en: 'Most Popular ⭐'
    },
    name: {
      ar: 'باقة التأسيس الشاملة',
      fr: 'Offre Création Complète',
      en: 'Full Launch & Creation Package'
    },
    price: '6,990 DH',
    period: {
      ar: 'مشروع متكامل',
      fr: 'Projet Clé en main',
      en: 'Complete Turnkey Project'
    },
    description: {
      ar: 'الباقة المتكاملة لإطلاق مشروك رسمياً: الهوية البصرية + الموقع الإلكتروني + الدعم القانوني والتنظيمي.',
      fr: 'Pack complet pour lancer votre startup: Identité visuelle, site web et démarches légales.',
      en: 'All-in-one pack to launch your startup: Visual identity, web platform, and setup guidance.'
    },
    features: [
      { ar: 'كل مميزات باقة الفكرة', fr: 'Tout le contenu de l offre Idéation', en: 'Everything in the Ideation package' },
      { ar: 'تصميم الهوية البصرية الكاملة (شعار، ألوان، خطوط)', fr: 'Identité Visuelle Complète (Logo, charte)', en: 'Complete Visual Identity (Logo, color palette)' },
      { ar: 'تطوير موقع إلكتروني احترافي سريع ومستجيب', fr: 'Développement Site Web Professionnel', en: 'Professional Responsive Web Platform' },
      { ar: 'حجز النطاق (.ma أو .com) وإعداد البريد الرسمي', fr: 'Nom de domaine & Emails professionnels', en: 'Domain reservation (.ma/.com) & Pro Emails' },
      { ar: 'المساعدة في إعداد ملف التأسيس وحجز الاسم', fr: 'Accompagnement administratif & nom', en: 'Administrative & Trademark booking support' },
      { ar: '8 جلسات استشارية ومتابعة لمدة 60 يوم', fr: '8 sessions & suivi de 60 jours', en: '8 consultation sessions + 60-day support' }
    ]
  },
  {
    id: 'growth',
    name: {
      ar: 'باقة النمو والتوسع',
      fr: 'Offre Croissance & Scaling',
      en: 'Growth & Scaling Package'
    },
    price: '11,500 DH',
    period: {
      ar: 'مواكبة 3 أشهر',
      fr: 'Accompagnement 3 mois',
      en: '3-Month Mentorship'
    },
    description: {
      ar: 'مخصصة للمشاريع القائمة والراغبة في زيادة المبيعات، التسويق المتقدم، وجلب المستثمرين.',
      fr: 'Pour les startups lancées souhaitant accélérer leurs ventes et préparer des levées de fonds.',
      en: 'Designed for launched startups aiming to accelerate sales, scale marketing, and raise funds.'
    },
    features: [
      { ar: 'استراتيجية تسويق رقمي وإعلانات ممولة', fr: 'Stratégie Marketing Digital & Ads', en: 'Digital Marketing & Paid Ads strategy' },
      { ar: 'إعداد عرض المستثمرين (Investor Pitch Deck)', fr: 'Création du Pitch Deck Investisseur', en: 'Investor Pitch Deck preparation' },
      { ar: 'تحسين محركات البحث SEO وبناء الحملات', fr: 'Optimisation SEO & Campagnes', en: 'SEO optimization & Lead campaigns' },
      { ar: 'مواكبة أسبوعية مخصصة مع خبير مشاريع', fr: 'Suivi hebdomadaire avec un expert', en: 'Weekly dedicated expert mentorship' },
      { ar: 'ربط مع شبكة المستثمرين والشركاء', fr: 'Mise en relation réseau investisseurs', en: 'Access to investor & mentor network' }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'ياسين',
    role: {
      ar: 'مؤسس منصة لوجستيك ناشئة',
      fr: 'Fondateur d une Startup Logistique',
      en: 'Founder of a Logistics Startup'
    },
    project: 'AgileShip.ma',
    quote: {
      ar: 'بفضل مواكبة فريق IKI STARTUP تحولت فكرتي من مجرد مسودة على الورق إلى منصة حقيقية تخدم أكثر من 20 زبوناً في شهرها الأول.',
      fr: 'Grâce à l accompagnement d IKI STARTUP, mon idée est devenue une plateforme active servant plus de 20 clients dès le premier mois.',
      en: 'Thanks to IKI STARTUP mentorship, my paper draft turned into an active platform serving over 20 clients in its first month.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 't2',
    name: 'سارة',
    role: {
      ar: 'مؤسسة تطبيق التجارة الإلكترونية',
      fr: 'Fondatrice d une App E-Commerce',
      en: 'Founder of E-Commerce App'
    },
    project: 'BioArtisan',
    quote: {
      ar: 'أداة فحص الاسم والسرعة في تجهيز الهوية والموقع اختصرت عليّ شهوراً من التخبط. السرعة والاحترافية كانت مبهرة!',
      fr: 'L outil de vérification de nom et la rapidité de création de la charte visuelle m ont fait gagner des mois. Impressionnant!',
      en: 'The name checker tool and rapid brand launch saved me months of hesitation. Truly impressive speed and quality!'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 't3',
    name: 'عمر',
    role: {
      ar: 'مؤسس منصة تعليمية',
      fr: 'Fondateur EdTech',
      en: 'EdTech Founder'
    },
    project: 'EduAcademy',
    quote: {
      ar: 'جلسات التوجيه ونموذج العمل التجاري غيرت طريقة تفكيري بالكامل وصنعت فارقاً حقيقياً في ثقة المستثمرين بالمشروع.',
      fr: 'Les sessions de mentorat et le Business Model ont totalement changé ma perspective et crédibilisé mon projet auprès des investisseurs.',
      en: 'The mentorship sessions and Business Model refined my mindset and gave investors genuine confidence in our project.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
  }
];

export const articles: Article[] = [
  {
    id: 'art-1',
    title: {
      ar: 'من الفكرة إلى نموذج عمل مربح: دليل تأسيس الشركات الناشئة بالمغرب',
      fr: 'De l’Idée au Modèle Rentable : Guide de Création de Startup au Maroc',
      en: 'From Idea to Profitable Model: Startup Creation Guide in Morocco'
    },
    category: 'تأسيس',
    readTime: '7 دقائق',
    date: '12 أغسطس 2026',
    summary: {
      ar: 'خارطة طريق متكاملة للمقاولين في المغرب: اختيار الشكل القانوني (SARL vs Auto-Entrepreneur)، استخراج الشهادة السلبية، وإعداد نموذج Lean Canvas متماسك.',
      fr: 'Feuille de route complète : statut juridique, certificat négatif OMPIC et élaboration du Business Model Canvas.',
      en: 'Complete roadmap for founders: legal entity selection, OMPIC trademark check, and robust Lean Canvas design.'
    },
    content: {
      ar: `تحويل الفكرة إلى مشروع تجاري رابح في المغرب يتطلب اتباع خطوات منهجية مدروسة لتفادي إهدار الوقت والمال:

1. اختبار الفكرة وملاءمتها للسوق المحلي (Problem-Solution Fit):
قبل إنفاق أي درهم على البرمجة أو التأسيس القانوني، قم بمقابلة ما لا يقل عن 20 عميلاً محتملاً واستمع لمشاكلهم الحقيقية في المغرب.

2. اختيار الشكل القانوني المناسب:
• المقاول الذاتي (Auto-Entrepreneur): ممتاز للمشاريع الفردية والاستشارات الأولية بفضل الإعفاءات وسهولة التسجيل، بسقف معاملات يصل لـ 200,000 درهم للخدمات و 500,000 درهم للتجارة.
• شركة SARL أو SARL-AU: الخيار الإلزامي للمنصات الرقمية والمشاريع الطامحة لجلب مستثمرين، حيث تفصل الذمة المالية وتمنح مصداقية مصرفية وتجارية كبرى.

3. استخراج الشهادة السلبية وحجز الاسم (Certificat Négatif):
يتم تقديم الطلب عبر منصة DirectEntreprise أو المركز الجهوي للاستثمار (CRI) والمكتب المغربي للملكية الصناعية والتجارية (OMPIC).

4. إعداد نموذج العمل التجاري السريع (Lean Canvas):
ركز على 9 عناصر أساسية: المشكلة، شريحة الزبناء، القيمة الفريدة، الحل المقترح، القنوات التوزيعية، مصادر الإيرادات، هيكل التكاليف، المؤشرات الرئيسية، والميزة التنافسية غير القابلة للتقليد.

5. بناء النسخة الأولية التجريبية (MVP):
أطلق نموذجاً مبسطاً وسريعاً لاختبار مدى استعداد الزبائن للدفع قبل التوسع في التطوير التقني الشامل.`,
      fr: `Transformer une idée en une entreprise rentable au Maroc nécessite une démarche méthodique rigoureuse...`,
      en: `Transforming an idea into a profitable business in Morocco requires a structured, step-by-step approach...`
    },
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    fileType: 'PDF',
    downloadUrl: '/downloads/Guide_Creation_Startup_Maroc_2026.pdf',
    fileName: 'Guide_Creation_Startup_Maroc_2026.pdf'
  },
  {
    id: 'art-2',
    title: {
      ar: 'كيف تختار اسماً ناجحاً وتضمن حماية علامتك التجارية قانونياً',
      fr: 'Comment Choisir un Nom Percutant et Protéger sa Marque Légalement',
      en: 'How to Choose a Winning Name and Protect Your Brand Legally'
    },
    category: 'نصائح قانونية',
    readTime: '6 دقائق',
    date: '08 أغسطس 2026',
    summary: {
      ar: 'خطوات عملية للتحقق من توفر الاسم التجاري، فحص النطاقات (.ma/.com)، وحماية العلامة في المكتب المغربي للملكية الصناعية والتجارية OMPIC.',
      fr: 'Étapes clés pour vérifier la disponibilité du nom, réserver les domaines (.ma/.com) et enregistrer votre marque à l’OMPIC.',
      en: 'Key steps to check trademark availability, reserve domains (.ma/.com), and register your brand at OMPIC.'
    },
    content: {
      ar: `اختيار اسم المشروع الناشئ ليس مجرد ذوق جمالي، بل هو أصل تجاري واستثماري وقانوني ثمين:

1. معايير الاسم التجاري الناجح:
• البساطة وسهولة النطق في الدارجة المغربية واللغات المستهدفة.
• التميز وعدم تقليد علامات مشهورة أو أسماء عامة ومجردة.
• القابلية للتوسع في مجالات وخدمات جديدة دون تقييد مستقبلي.

2. فحص النطاقات وحسابات التواصل الاجتماعي:
استخدم أداة IKI STARTUP Name Checker لفحص توفر النطاق الوطني المغربي (.ma) والنطاق العالمي (.com) وحسابات Instagram و TikTok الرسمية فوراً لتفادي ابتزاز حجز النطاقات.

3. خطوات الحماية والتسجيل لدى OMPIC:
• فحص السوابق (Recherche d’antériorité): التأكد من عدم وجود علامات مشابهة صوتياً أو بصرياً في نفس فئات نيس (Classification de Nice).
• إيداع العلامة (Dépôt de marque): تقديم ملف التسجيل الرسمي لـ 3 فئات برسوم رسمية تبلغ حوالي 1,500 درهم مغربي.
• النشر والشهادة النهائية: حماية حصرية تمتد لـ 10 سنوات قابلة للتجديد تمنحك الحق القانوني في مقاضاة أي منتحل لاسمك التجاري بالمغرب.`,
      fr: `Le choix du nom de marque est un actif stratégique majeur pour toute entreprise en expansion...`,
      en: `Brand naming is a major intellectual and commercial asset for every scaling startup...`
    },
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80',
    fileType: 'PDF',
    downloadUrl: '/downloads/Guide_Protection_Marque_OMPIC_2026.pdf',
    fileName: 'Guide_Protection_Marque_OMPIC_2026.pdf'
  },
  {
    id: 'art-3',
    title: {
      ar: 'استراتيجيات التسويق الرقمي المتقدمة لجلب أول 100 عميل محتمل (Leads)',
      fr: 'Stratégies de Marketing Digital pour Acquérir vos 100 Premiers Clients',
      en: 'Advanced Digital Marketing Strategies to Acquire Your First 100 Leads'
    },
    category: 'تسويق',
    readTime: '8 دقائق',
    date: '01 أغسطس 2026',
    summary: {
      ar: 'دليل تسويق الأداء بالمغرب: إعداد حملات Meta & TikTok الإعلانية، أتمتة مسارات الواتساب، والتحويل السريع للزوار إلى عملاء فعليين.',
      fr: 'Guide du Growth & Performance Marketing au Maroc : Campagnes Meta & TikTok Ads, tunnels de vente et conversion WhatsApp.',
      en: 'Performance marketing guide in Morocco: Meta & TikTok Ads setup, sales funnels, and WhatsApp conversion automation.'
    },
    content: {
      ar: `جلب أول 100 عميل دافع هو البرهان الحقيقي على جاهزية مشروعك للانطلاق والنمو:

1. الحملات الإعلانية الموجهة (Paid Performance Marketing):
• Meta Ads (Instagram & Facebook): أفضل منصة في المغرب لجلب العملاء المستهدفين عبر إعلانات الفيديو القصيرة بصيغة Reels مع زر مراسلة WhatsApp مباشر (Click-to-WhatsApp).
• TikTok Ads: ممتازة للتجارة الإلكترونية والمنتجات الاستهلاكية الموجهة للشباب، بمعدل تكلفة ظهور (CPM) وتكلفة نقرة (CPC) منافسة جداً.

2. مسار التحويل السريع عبر الواتساب (WhatsApp Funnel):
في السوق المغربي، يفضل أكثر من 85% من العملاء التواصل المباشر عبر الواتساب بدلاً من ملء استمارات طويلة. استخدم ردوداً آلية فورية لتقديم العروض وتأكيد الطلبات.

3. التسويق بالمحتوى القائم على حل المشكلات (Value-First Content):
شارك نصائح يومية ودراسات حالة حقيقية تثبت خبرتك وكفاءة الحل الذي تقدمه، مما يخفض تكلفة الاستحواذ على العميل (CAC) إلى النصف.

4. عروض الإطلاق المغرية (Irresistible Launch Offer):
قدم ضمان استرداد الأموال أو استشارة مجانية لأول 50 عميلاً لتشجيعهم على اتخاذ قرار الشراء فوراً دون تردد.`,
      fr: `Acquérir vos 100 premiers clients payants au Maroc exige une combinaison intelligente de publicité payante et d’automatisation relationnelle...`,
      en: `Acquiring your first 100 paying customers in Morocco requires a smart blend of paid ads and automated relationship management...`
    },
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    fileType: 'PDF',
    downloadUrl: '/downloads/Marketing_Acquisition_100_Clients_2026.pdf',
    fileName: 'Marketing_Acquisition_100_Clients_2026.pdf'
  },
  {
    id: 'art-4',
    title: {
      ar: 'دليل التمويل والدعم للمشاريع الناشئة بالمغرب (برامج الدعم والفرص المتاحة)',
      fr: 'Guide des Financements et Subventions pour Startups au Maroc',
      en: 'Funding and Support Guide for Startups in Morocco'
    },
    category: 'تأسيس',
    readTime: '9 دقائق',
    date: '28 يوليو 2026',
    summary: {
      ar: 'استعراض شامل لبرامج تمويل المقاولات بالمغرب: تمويلكم (Innov Idea & Innov Start)، برنامج فرصة، قروض انطلاقة، وشبكات المستثمرين الملائكة.',
      fr: 'Revue complète des subventions et prêts d’honneur : Tamwilcom, Innov Idea, Programme Forsa, Intelaka et Business Angels.',
      en: 'Comprehensive overview of Moroccan startup grants and funding: Tamwilcom, Innov Idea, Forsa, Intelaka, and Angel networks.'
    },
    content: {
      ar: `يضم منظومة ريادة الأعمال بالمغرب حالياً باقة متنوعة من آليات التمويل والدعم المصممة لمرافقة الشركات الناشئة:

1. برامج "تمويلكم" للابتكار (Tamwilcom - Fonds Innov Invest):
• Innov Idea: منحة دعم غير مستردة تصل إلى 100,000 درهم للمقاولين في مرحلة الفكرة وإعداد النموذج الأولي (Prototypage).
• Innov Start: قرض شرف بدون فوائد أو ضمانات شخصية يصل إلى 200,000 درهم للمشاريع في مرحلة ما قبل الإطلاق الرسمي.
• Innov Risk: استثمار في رأس المال بالمشاركة مع صناديق الاستثمار المعتمدة للمشاريع الرقمية الواعدة.

2. برامج الدعم الحكومية والمبادرات الوطنية:
• برنامج انطلاقة (Intelaka): قروض بنكية بنسب فائدة تفضيلية (1.75% للعالم القروي و 2% للمدن) بدون ضمانات شخصية.
• برنامج فرصة (Forsa): قروض شرفية ميسرة للمشاريع المبتكرة تصل إلى 100,000 درهم مع منحة مباشرة بقيمة 10,000 درهم.
• برنامج Maroc PME: دعم وتمويل يصل إلى 80% من تكاليف الاستشارات والتطوير التقني والرقمنة.

3. شبكات المستثمرين الملائكة ورؤوس الأموال الجريئة (Angels & VC):
• شبكة Moroccan CISE و Angels4Africa.
• صناديق استثمار مغربية وإفريقية مثل Outlierz Ventures و Azur Innovation Fund للاستثمار في الشركات التي تحقق نمواً شهرياً متسارعاً.`,
      fr: `L'écosystème marocain offre désormais un large éventail de solutions de financement adaptées à chaque stade de maturité...`,
      en: `The Moroccan ecosystem offers a rich range of funding mechanisms tailored to every startup lifecycle stage...`
    },
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80',
    fileType: 'PDF',
    downloadUrl: '/downloads/Guide_Financement_Startups_Maroc_2026.pdf',
    fileName: 'Guide_Financement_Startups_Maroc_2026.pdf'
  },
  {
    id: 'art-5',
    title: {
      ar: 'كيف تبني متجراً إلكترونياً مجدياً ومتوافقاً مع وسائل الدفع المحلية المغربية',
      fr: 'Comment Créer une Boutique E-Commerce Performante avec Paiement Local',
      en: 'How to Build a High-Performing E-Commerce Store with Local Moroccan Payments'
    },
    category: 'تجارة إلكترونية',
    readTime: '8 دقائق',
    date: '20 يوليو 2026',
    summary: {
      ar: 'دليل عملي لإطلاق متجر رقمي رابح: الاختيار بين Shopify و WooCommerce، ربط بوابات CMI و Payzone، وإدارة الدفع عند الاستلام COD والشحن السريع.',
      fr: 'Guide pratique E-Commerce au Maroc : Choix CMS, intégration CMI / Payzone, gestion du Cash on Delivery (COD) et logistique.',
      en: 'Actionable E-Commerce guide for Morocco: CMS selection, CMI gateway integration, Cash on Delivery (COD) setup, and courier logistics.'
    },
    content: {
      ar: `سوق التجارة الإلكترونية في المغرب يشهد نمواً سنوياً يتجاوز 25%، ولتحقيق أقصى ربحية يجب مراعاة الخصوصيات التقنية والتجارية المحلية:

1. اختيار المنصة التقنية الأنسب:
• Shopify: أسرع حل للإطلاق مع استقرار فائق في الاستضافة، ودعم ممتاز لتطبيقات تحسين معدل التحويل (Conversion Rate Optimization).
• WooCommerce / WordPress: تحكم كامل في الأكواد والتخصيصات مع تكاليف استضافة سنوية منخفضة ومرونة في إدارة الحقول المغربية المخصصة (المدينة، الحي).
• تطبيقات الويب المخصصة (Custom Web App): الخيار الأمثل للمنصات الكبرى والتطبيقات التي تتطلب منطق عمل برمجي معقد وسرعة فائقة.

2. ربط بوابات الدفع الإلكتروني بالمغرب:
• مركز النقديات CMI (Centre Monétique Interbancaire): البوابة الرئيسية لقبول بطاقات الدفع البنكية المغربية والدولية مباشرة في الحساب البنكي لشركتك.
• بوابات الدفع البديلة: Payzone و AmanPay و FastPay التي توفر واجهات برمجة تطبيقات سريعة الربط وتدعم المحافظ الرقمية.

3. إدارة الدفع عند الاستلام (Cash on Delivery - COD):
يشكل الدفع عند الاستلام أكثر من 70% من إجمالي المبيعات بالمغرب. لضمان نسبة تسليم تفوق 85%:
• تفعيل الاتصال الهاتفي وتأكيد الطلبات عبر الواتساب فور ورودها.
• التعاقد مع شركات شحن موثوقة توفر التتبع اللحظي والتحويل المالي السريع لمستحقاتك (Amana, Cathedis, Sendit).`,
      fr: `Le marché du commerce électronique au Maroc connaît un essor fulgurant...`,
      en: `The e-commerce market in Morocco is experiencing double-digit growth...`
    },
    image: articleEcommerceImg,
    fileType: 'PDF',
    downloadUrl: '/downloads/Guide_Ecommerce_Paiement_Maroc_2026.pdf',
    fileName: 'Guide_Ecommerce_Paiement_Maroc_2026.pdf'
  }
];

export const resourceTemplates: ResourceTemplate[] = [
  {
    id: 'res-1',
    title: {
      ar: 'قالب نموذج العمل التجاري Lean Canvas الرسمية',
      fr: 'Modèle Offciel Lean Business Canvas',
      en: 'Official Lean Business Canvas Template'
    },
    type: 'PDF',
    fileType: 'PDF',
    downloadUrl: '/downloads/Lean_Canvas_Model_IKI_2026.pdf',
    fileName: 'Lean_Canvas_Model_IKI_2026.pdf',
    description: {
      ar: 'نسخة معتمدة للطباعة والتعبئة تشمل المربعات التسعة لتشخيص المشكلة والحل وهيكل التكاليف والأرباح.',
      fr: 'Gabarit prêt à l emploi pour définir votre offre et modèle de revenus.',
      en: 'Ready-to-use template to define your problem, solution, and revenue streams.'
    },
    downloadsCount: 1420,
    size: '2.4 MB'
  },
  {
    id: 'res-2',
    title: {
      ar: 'نموذج إعداد Pitch Deck المستثمرين (PPTX)',
      fr: 'Modèle Pitch Deck Investisseurs (PPTX)',
      en: 'Investor Pitch Deck Template (PPTX)'
    },
    type: 'PPTX',
    fileType: 'PPTX',
    downloadUrl: '/downloads/Investor_Pitch_Deck_IKI_2026.pptx',
    fileName: 'Investor_Pitch_Deck_IKI_2026.pptx',
    description: {
      ar: '12 شريحة احترافية مصممة بلغة العروض التقديمية لعرض مشروعك أمام حاضنات الأعمال والمستثمرين.',
      fr: '12 diapositives professionnelles pour présenter votre projet aux investisseurs.',
      en: '12 professional slides crafted for pitching your startup to investors.'
    },
    downloadsCount: 980,
    size: '8.1 MB'
  },
  {
    id: 'res-3',
    title: {
      ar: 'جدول توقعات التدفقات المالية التأسيسية (Excel)',
      fr: 'Tableau de Trésorerie & Prévisionnel (Excel)',
      en: 'Cashflow & Startup Financial Forecast (Excel)'
    },
    type: 'EXCEL',
    fileType: 'EXCEL',
    downloadUrl: '/downloads/Cashflow_Financial_Forecast_2026.xlsx',
    fileName: 'Cashflow_Financial_Forecast_2026.xlsx',
    description: {
      ar: 'جدول حسابي تفاعلي بصيغة Excel لحساب تكاليف التأسيس والتوقع المالي لـ 12 شهراً تلقائياً.',
      fr: 'Tableau automatisé pour calculer vos coûts de lancement et prévisions sur 12 mois.',
      en: 'Automated spreadsheet for calculating setup costs and 12-month projections.'
    },
    downloadsCount: 2150,
    size: '1.2 MB'
  },
  {
    id: 'res-4',
    title: {
      ar: 'دليل اختيار الشكل القانوني وحساب الضرائب (PDF)',
      fr: 'Guide des Formes Juridiques et Fiscalité (PDF)',
      en: 'Legal Status & Tax Comparison Guide (PDF)'
    },
    type: 'PDF',
    fileType: 'PDF',
    downloadUrl: '/downloads/Morocco_Legal_Status_Guide_2026.pdf',
    fileName: 'Morocco_Legal_Status_Guide_2026.pdf',
    description: {
      ar: 'مقارنة شاملة ودقيقة بين المقاول الذاتي وشركة SARL/SARL AU مع شرح الضرائب والتسهيلات القانونية.',
      fr: 'Comparatif détaillé entre Auto-Entrepreneur et SARL avec règles fiscales.',
      en: 'Detailed comparison between Auto-Entrepreneur and SARL with tax guidelines.'
    },
    downloadsCount: 1840,
    size: '3.1 MB'
  },
  {
    id: 'res-5',
    title: {
      ar: 'حاسبة اقتصاد الوحدة والتسعير Unit Economics (Excel)',
      fr: 'Calculateur Unit Economics & Prix (Excel)',
      en: 'Unit Economics & Pricing Calculator (Excel)'
    },
    type: 'EXCEL',
    fileType: 'EXCEL',
    downloadUrl: '/downloads/Unit_Economics_Pricing_Calculator_2026.xlsx',
    fileName: 'Unit_Economics_Pricing_Calculator_2026.xlsx',
    description: {
      ar: 'جدول حسابي لتحديد سعر المنتج أو الخدمة وحساب تكلفة الاستحواذ CAC وهامش الربح الصافي.',
      fr: 'Calculateur automatisé pour estimer le CAC, le LTV et les marges bénéficiaires.',
      en: 'Automated spreadsheet to calculate CAC, LTV, and net profit margins.'
    },
    downloadsCount: 1120,
    size: '1.8 MB'
  }
];
