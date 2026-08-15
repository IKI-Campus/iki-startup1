import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { 
  CheckCircle2, 
  HelpCircle, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  Award, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle,
  Download,
  Calendar
} from 'lucide-react';

interface StartupReadinessQuizProps {
  language: Language;
  onOpenBookingModal?: () => void;
}

interface Question {
  id: number;
  category: 'idea' | 'market' | 'legal' | 'finance' | 'tech';
  question: { ar: string; fr: string; en: string };
  options: {
    label: { ar: string; fr: string; en: string };
    points: number;
    tip: { ar: string; fr: string; en: string };
  }[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    category: 'idea',
    question: {
      ar: 'ما مدى وضوح المشكلة والقيمة المضافة التي يقدمها مشروعك؟',
      fr: 'À quel point le problème et la proposition de valeur de votre projet sont-ils clairs ?',
      en: 'How clear is the problem and unique value proposition of your project?'
    },
    options: [
      {
        label: {
          ar: 'مجرد فكرة عامة لم يتم اختبارها مع أي مستخدم أو زبون بعد',
          fr: 'Juste une idée générale pas encore testée auprès des clients',
          en: 'Just a general idea not yet tested with any prospective users'
        },
        points: 5,
        tip: {
          ar: 'نوصي بصياغة Lean Canvas والبدء بمقابلات استكشافية لفهم احتياج الزبائن.',
          fr: 'Rédigez un Lean Canvas et réalisez des entretiens de découverte client.',
          en: 'Draft a Lean Canvas and conduct discovery interviews with target users.'
        }
      },
      {
        label: {
          ar: 'تم تحديد المشكلة والحل ومناقشتها مع عينة من الفئة المستهدفة',
          fr: 'Problème et solution définis et validés auprès d\'un échantillon cible',
          en: 'Problem and solution defined and validated with a sample audience'
        },
        points: 15,
        tip: {
          ar: 'ممتاز! الخطوة التالية هي بناء نموذج أولي مبسط (MVP).',
          fr: 'Excellent ! Prochaine étape : bâtir un prototype fonctionnel (MVP).',
          en: 'Great! Next step is building a minimum viable prototype (MVP).'
        }
      },
      {
        label: {
          ar: 'لدينا نموذج أولي (MVP) وزبائن حقيقيون اختبروا الخدمة أو المنتج',
          fr: 'Nous avons un prototype (MVP) et des premiers clients testeurs réels',
          en: 'We have a prototype (MVP) and real users testing our product/service'
        },
        points: 20,
        tip: {
          ar: 'رائع جداً! أنت جاهز تماماً لمرحلة التأسيس القانوني والتوسع.',
          fr: 'Impressionnant ! Vous êtes fin prêt pour la création officielle et la scalabilité.',
          en: 'Impressive! You are fully primed for official formation and scaling.'
        }
      }
    ]
  },
  {
    id: 2,
    category: 'market',
    question: {
      ar: 'هل قمت بدراسة المنافسين وتحديد ميزتك التنافسية؟',
      fr: 'Avez-vous analysé vos concurrents et identifié votre avantage concurrentiel ?',
      en: 'Have you analyzed competitors and established your competitive advantage?'
    },
    options: [
      {
        label: {
          ar: 'لا أعتقد أن هناك منافسين مباشرين، الفكرة فريدة كلياً',
          fr: 'Je pense qu\'il n\'y a aucun concurrent direct, l\'idée est inédite',
          en: 'I believe there are no direct competitors, the idea is unique'
        },
        points: 5,
        tip: {
          ar: 'انتبه: غياب المنافسين قد يعني غياب السوق. ابحث عن البدائل التي يستعملها الزبائن حالياً.',
          fr: 'Attention : l\'absence de concurrents peut refléter l\'absence de marché.',
          en: 'Caution: lack of competition might mean lack of demand. Look at current alternatives.'
        }
      },
      {
        label: {
          ar: 'حددت أهم 3 منافسين محليين وعالميين ودرست نقاط قوتهم وضعفهم',
          fr: 'J\'ai cartographié les 3 principaux concurrents et leurs forces/faiblesses',
          en: 'Identified top 3 local & international competitors and analyzed their pros/cons'
        },
        points: 20,
        tip: {
          ar: 'دراسة نموذجية! يمكنك الآن تحديد استراتيجية التسعير والتموضع في السوق.',
          fr: 'Analyse exemplaire ! Vous pouvez verrouiller votre positionnement prix.',
          en: 'Exemplary analysis! You can now refine positioning and pricing.'
        }
      }
    ]
  },
  {
    id: 3,
    category: 'legal',
    question: {
      ar: 'ما هو موقفك الحالي من التأسيس القانوني وحماية العلامة بالمغرب؟',
      fr: 'Quel est votre statut juridique et protection de marque au Maroc ?',
      en: 'What is your current legal and trademark protection status in Morocco?'
    },
    options: [
      {
        label: {
          ar: 'لم أحجز الاسم أو السجل التجاري ولا أعرف الفرق بين SARL و Auto-Entrepreneur',
          fr: 'Pas encore de nom réservé ni de statut (hésitation SARL vs Auto-Entrepreneur)',
          en: 'Haven\'t reserved the trade name nor decided between SARL and Auto-Entrepreneur'
        },
        points: 5,
        tip: {
          ar: 'منصة IKI ترافقك لحجز الشهادة السلبية (OMPIC) وتأسيس الشركة في 48 ساعة.',
          fr: 'IKI STARTUP vous accompagne pour le Certificat Négatif et la création en 48h.',
          en: 'IKI STARTUP assists you with OMPIC certificate & company creation in 48h.'
        }
      },
      {
        label: {
          ar: 'حددت الشكل القانوني ومستعد لإيداع الشهادة السلبية والقوانين الأساسية (Statuts)',
          fr: 'Forme juridique choisie, prêt pour le certificat négatif et les statuts',
          en: 'Legal entity selected, ready for negative certificate and articles of association'
        },
        points: 15,
        tip: {
          ar: 'خطوة ممتازة نحو الاحترافية وحماية الذمة المالية.',
          fr: 'Excellente démarche pour protéger vos actifs et crédibiliser votre marque.',
          en: 'Excellent step towards asset protection and corporate credibility.'
        }
      },
      {
        label: {
          ar: 'الشركة مسجلة بالسجل التجاري أو لدي صفة مقاول ذاتي نشطة بالفعل',
          fr: 'Entreprise déjà immatriculée au RC ou statut auto-entrepreneur actif',
          en: 'Company already registered at Trade Court or active self-entrepreneur'
        },
        points: 20,
        tip: {
          ar: 'قاعدتك القانونية صلبة! ركز الآن على الهوية البصرية وجلب الصفقات.',
          fr: 'Assise juridique solide ! Concentrez-vous sur le branding et les ventes.',
          en: 'Solid legal foundation! Focus on branding and acquiring key clients.'
        }
      }
    ]
  },
  {
    id: 4,
    category: 'finance',
    question: {
      ar: 'هل لديك خطة تمويلية أو ميزانية انطلاق تغطي أول 6 أشهر؟',
      fr: 'Avez-vous un budget de démarrage ou trésorerie pour couvrir les 6 premiers mois ?',
      en: 'Do you have startup capital or runway budget covering the first 6 months?'
    },
    options: [
      {
        label: {
          ar: 'أعتمد فقط على المدخول الشخصي بدون ميزانية مخصصة للمشروع',
          fr: 'Financement personnel au fil de l\'eau sans budget prévisionnel défini',
          en: 'Relying on personal cash flow on the fly without a dedicated budget'
        },
        points: 5,
        tip: {
          ar: 'حدد كلفة التأسيس والتسويق واستفد من محاكي تكاليف IKI لتجنب نفاد السيولة.',
          fr: 'Calculez précisément vos coûts de lancement avec le simulateur IKI.',
          en: 'Estimate setup and marketing expenses using the IKI cost calculator.'
        }
      },
      {
        label: {
          ar: 'لدي تمويل ذاتي مخصص أو استعد للتقديم على برامج دعم وتمويل (انطلاقة، فرصة، بنوك)',
          fr: 'Budget alloué ou dossier préparé pour financements/concours (Intelaka, Forsa)',
          en: 'Dedicated bootstrap funds or preparing for funding programs (Intelaka, Forsa)'
        },
        points: 20,
        tip: {
          ar: 'ممتاز! ميزانية 6 أشهر تمنحك الأمان للتجربة وجلب أولى الإيرادات المستقرة.',
          fr: 'Idéal ! 6 mois de trésorerie offrent la sérénité requise pour décoller.',
          en: 'Ideal! 6 months runway provides peace of mind for testing and growing.'
        }
      }
    ]
  },
  {
    id: 5,
    category: 'tech',
    question: {
      ar: 'ما مدى جاهزية حضورك الرقمي وهويتك البصرية (شعار، موقع، وسائل التواصل)؟',
      fr: 'Quel est l\'état de votre présence digitale et identité visuelle ?',
      en: 'What is the state of your digital presence and visual identity?'
    },
    options: [
      {
        label: {
          ar: 'لا أملك شعاراً احترافياً ولا موقعاً إلكترونياً أو صفحات منسقة',
          fr: 'Aucun logo professionnel, site web ni charte réseaux sociaux à ce jour',
          en: 'No professional logo, website, or social media kit ready yet'
        },
        points: 5,
        tip: {
          ar: 'الهوية البصرية الاحترافية ترفع ثقة الزبائن بأكثر من 85%. باقة IKI توفرها لك بالكامل.',
          fr: 'Une identité visuelle soignée booste la confiance client de +85%.',
          en: 'A polished visual identity increases client trust by +85%.'
        }
      },
      {
        label: {
          ar: 'لدي صفحات اجتماعية وأعمل على تطوير الهوية والموقع الإلكتروني',
          fr: 'Réseaux sociaux actifs, site web et branding en cours de finalisation',
          en: 'Active social handles, currently building site and brand assets'
        },
        points: 15,
        tip: {
          ar: 'رائع، احرص على سرعة الموقع وتجربة المستخدم وتوافقه مع الهواتف الذكية.',
          fr: 'Super, veillez à la rapidité mobile et au parcours utilisateur fluide.',
          en: 'Great, optimize for mobile speed and high-converting user flow.'
        }
      },
      {
        label: {
          ar: 'هوية بصرية مكتملة وموقع إلكتروني جاهز لاستقبال الطلبات والدفع الإلكتروني',
          fr: 'Branding complet et site e-commerce/vitrine opérationnel avec paiement',
          en: 'Full branding and e-commerce/portfolio site operational with online payments'
        },
        points: 20,
        tip: {
          ar: 'ممتاز جداً! أنت مستعد لإطلاق حملات الإعلانات الممولة والاستحواذ على السوق.',
          fr: 'Parfait ! Vous pouvez lancer les campagnes d\'acquisition et de conversion.',
          en: 'Perfect! Ready to scale paid acquisition campaigns and dominate your niche.'
        }
      }
    ]
  }
];

export const StartupReadinessQuiz: React.FC<StartupReadinessQuizProps> = ({
  language,
  onOpenBookingModal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedTips, setSelectedTips] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const totalQuestions = quizQuestions.length;
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const handleSelectOption = (questionId: number, points: number, tipText: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: points }));
    setSelectedTips((prev) => [...prev.filter((_, idx) => idx !== currentStep), tipText]);

    if (currentStep < totalQuestions - 1) {
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 250);
    } else {
      setIsCompleted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F97316', '#22C55E', '#38BDF8', '#A855F7'],
        });
      } catch {
        // Safe fallback
      }
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setSelectedTips([]);
    setIsCompleted(false);
  };

  const totalScore = (Object.values(answers) as number[]).reduce((acc, curr) => acc + curr, 0);

  const getScoreProfile = (score: number) => {
    if (score >= 80) {
      return {
        grade: isAr ? 'جاهزية متقدمة للانطلاق (Ready to Scale)' : isFr ? 'Prêt pour le Décollage & Scale' : 'Ready to Launch & Scale',
        color: 'text-emerald-400',
        badgeBg: 'bg-emerald-500/20 border-emerald-500/40',
        summary: isAr 
          ? 'مشروعك يتمتع بأسس قوية جداً! أنت في موقع مثالي لإطلاق الحملات التسويقية والبحث عن شراكات وتوسيع قاعدة العملاء.'
          : isFr 
          ? 'Excellente maturité entrepreneuriale ! Votre projet dispose de bases solides pour scaler et acquérir rapidement des parts de marché.'
          : 'Outstanding entrepreneurial readiness! You have solid foundations to scale and capture market share quickly.',
        recommendation: isAr
          ? 'التركيز على تحسين معدل التحويل (CRO) وتأمين تدفقات نقدية مستدامة.'
          : isFr
          ? 'Concentrez-vous sur l\'optimisation des conversions et l\'automatisation des ventes.'
          : 'Focus on conversion optimization and sales automation.'
      };
    } else if (score >= 50) {
      return {
        grade: isAr ? 'مرحلة البناء والتحقق (Validation Stage)' : isFr ? 'Phase de Structuration & Validation' : 'Validation & Structuring Stage',
        color: 'text-amber-400',
        badgeBg: 'bg-amber-500/20 border-amber-500/40',
        summary: isAr
          ? 'لديك فكرة واعدة وخطوات جيدة، لكنك تحتاج لتقوية الجانب القانوني أو الهوية البصرية وخطة التمويل لتجنب المخاطر.'
          : isFr
          ? 'Projet très prometteur ! Quelques ajustements juridiques, financiers ou de branding sont nécessaires pour sécuriser votre lancement.'
          : 'Very promising project! A few adjustments in legal, financing, or branding will secure your successful launch.',
        recommendation: isAr
          ? 'حجز استشارة مخصصة مع خبراء IKI لتأطير الملف القانوني وتصميم الهوية في باقة واحدة.'
          : isFr
          ? 'Réservez un diagnostic approfondi avec IKI STARTUP pour verrouiller statuts et charte graphique.'
          : 'Book an in-depth advisory call with IKI STARTUP to lock in your legal statutes and branding.'
      };
    } else {
      return {
        grade: isAr ? 'مرحلة الفكرة المبكرة (Ideation Phase)' : isFr ? 'Phase d\'Idéation Initiale' : 'Early Concept & Ideation',
        color: 'text-orange-400',
        badgeBg: 'bg-orange-500/20 border-orange-500/40',
        summary: isAr
          ? 'أنت في بداية الطريق الريادي! هذه أفضل مرحلة لترتيب الأفكار وبناء نموذج عمل مدروس قبل استثمار أي أموال.'
          : isFr
          ? 'Vous êtes au tout début de l\'aventure ! C\'est le moment idéal pour structurer votre business model sans gaspiller de capital.'
          : 'You are at the start of your journey! The ideal moment to structure your business model without wasting capital.',
        recommendation: isAr
          ? 'استفد من دليل رائد الأعمال المجاني من IKI، واستخدم أداة فحص الاسم ومحاكي التكاليف.'
          : isFr
          ? 'Téléchargez le Guide de l\'Entrepreneur IKI et utilisez le simulateur fiscal & de coûts.'
          : 'Download the free IKI Entrepreneur Guide and utilize our fiscal and cost simulators.'
      };
    }
  };

  const currentQ = quizQuestions[currentStep];
  const profile = getScoreProfile(totalScore);

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Ambient background aura */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-500/10 filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10 border-b border-slate-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isAr ? 'تشخيص ذكي مجاني' : isFr ? 'Diagnostic Intelligent Gratuit' : 'Free Smart Diagnostic'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? 'مقياس جاهزية المشروع (Startup Readiness Score)' : isFr ? 'Score de Maturité de la Startup' : 'Startup Readiness & Maturity Score'}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {isAr 
              ? 'أجب عن 5 أسئلة سريعة لتقييم قوة فكرتك، قانونيتك، وميزانيتك مع توصيات فورية مخصصة' 
              : isFr 
              ? 'Répondez à 5 questions pour évaluer votre idée, cadre légal et budget avec conseils personnalisés'
              : 'Answer 5 quick questions to evaluate your idea, legal framework, and budget with custom insights'}
          </p>
        </div>

        {/* Step Indicator / Reset */}
        {!isCompleted ? (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs text-slate-400 block">{isAr ? 'السؤال' : isFr ? 'Question' : 'Question'}</span>
              <span className="text-lg font-bold text-orange-400">{currentStep + 1} / {totalQuestions}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center font-bold text-white shadow-inner">
              {Math.round(((currentStep + 1) / totalQuestions) * 100)}%
            </div>
          </div>
        ) : (
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-all duration-200 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {isAr ? 'إعادة الاختبار' : isFr ? 'Recommencer le test' : 'Retake Quiz'}
          </button>
        )}
      </div>

      {/* Progress Bar */}
      {!isCompleted && (
        <div className="w-full bg-slate-800/60 h-2.5 rounded-full overflow-hidden mb-8 border border-slate-700/50">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      )}

      {/* QUESTION CONTENT */}
      {!isCompleted ? (
        <div className="relative z-10 space-y-6">
          <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-400/90 mb-2 block">
              {isAr ? `المحور ${currentStep + 1}: ${currentQ.category.toUpperCase()}` : isFr ? `Axe ${currentStep + 1}: ${currentQ.category.toUpperCase()}` : `Dimension ${currentStep + 1}: ${currentQ.category.toUpperCase()}`}
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
              {currentQ.question[language] || currentQ.question.ar}
            </h4>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3.5">
            {currentQ.options.map((option, idx) => {
              const isSelected = answers[currentQ.id] === option.points;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(currentQ.id, option.points, option.tip[language] || option.tip.ar)}
                  className={`p-4 sm:p-5 rounded-2xl text-left rtl:text-right border transition-all duration-200 flex items-start gap-4 cursor-pointer group ${
                    isSelected
                      ? 'bg-orange-500/20 border-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.25)]'
                      : 'bg-slate-950/40 hover:bg-slate-800/60 border-slate-800/80 hover:border-slate-700 text-slate-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isSelected ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-600 group-hover:border-orange-400'
                  }`}>
                    {isSelected ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs">{idx + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm sm:text-base leading-snug">
                      {option.label[language] || option.label.ar}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                currentStep === 0
                  ? 'opacity-40 cursor-not-allowed text-slate-500'
                  : 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 cursor-pointer'
              }`}
            >
              {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              {isAr ? 'السابق' : isFr ? 'Précédent' : 'Previous'}
            </button>

            <span className="text-xs text-slate-500">
              {isAr ? 'انقر على الخيار للانتقال التلقائي' : isFr ? 'Cliquez sur une option pour avancer' : 'Click an option to proceed'}
            </span>
          </div>
        </div>
      ) : (
        /* COMPLETED RESULTS DASHBOARD */
        <div className="relative z-10 space-y-8 animate-in fade-in zoom-in-95 duration-400">
          {/* Top Score Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-700/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left rtl:md:text-right space-y-2 flex-1">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold border ${profile.badgeBg} ${profile.color}`}>
                <Award className="w-4 h-4" />
                {profile.grade}
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-white">
                {isAr ? 'معدل جاهزية المشروع الإجمالي:' : isFr ? 'Score Global de Maturité :' : 'Overall Readiness Score:'}
              </h4>
              <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                {profile.summary}
              </p>
            </div>

            {/* Score Radial Badge */}
            <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-slate-950/90 border-2 border-orange-500/40 shadow-[0_0_30px_rgba(249,115,22,0.3)] min-w-[150px]">
              <span className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-emerald-400">
                {totalScore}
              </span>
              <span className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                {isAr ? 'من أصل 100 نقطة' : isFr ? 'sur 100 Points' : 'out of 100 Points'}
              </span>
            </div>
          </div>

          {/* Actionable Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
                <TrendingUp className="w-5 h-5" />
                {isAr ? 'التوصية الاستراتيجية الرئيسية' : isFr ? 'Recommandation Clé' : 'Key Strategic Recommendation'}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {profile.recommendation}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-orange-400 font-bold text-base">
                <Sparkles className="w-5 h-5" />
                {isAr ? 'الخطوة التالية المباشرة مع IKI' : isFr ? 'Prochaine Étape avec IKI' : 'Next Action with IKI'}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {isAr 
                  ? 'تأمين حجز الاسم التجاري لدى OMPIC وإعداد القوانين الأساسية عبر باقتنا المتكاملة.'
                  : isFr 
                  ? 'Verrouiller le Certificat Négatif OMPIC et lancer les statuts avec le Pack Création.'
                  : 'Lock in your OMPIC negative certificate and launch statutes with our Setup Pack.'}
              </p>
            </div>
          </div>

          {/* Summary of Tips from User Answers */}
          {selectedTips.length > 0 && (
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h5 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-sky-400" />
                {isAr ? 'نصائح مخصصة لملفك الريادي:' : isFr ? 'Conseils ciblés pour votre projet :' : 'Targeted Tips for Your Startup:'}
              </h5>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {selectedTips.slice(0, 3).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              onClick={handleReset}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold transition-all cursor-pointer"
            >
              {isAr ? 'إعادة التقييم' : isFr ? 'Refaire le test' : 'Retake Quiz'}
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {onOpenBookingModal && (
                <button
                  onClick={onOpenBookingModal}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-[0_0_25px_rgba(249,115,22,0.4)] transition-all transform hover:scale-[1.02] cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  {isAr ? 'احجز استشارة لتنفيذ خطتك' : isFr ? 'Réserver une session d\'accompagnement' : 'Book Strategy Consultation'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
