import React, { useState } from 'react';
import { Language } from '../types';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  FileCheck, 
  Building, 
  ShieldCheck, 
  Download, 
  PhoneCall, 
  Sparkles,
  ExternalLink,
  Lock,
  ArrowRight
} from 'lucide-react';

interface CompanyCreationTrackerProps {
  language: Language;
  onOpenBookingModal?: () => void;
}

interface StepStatus {
  id: number;
  title: { ar: string; fr: string; en: string };
  entity: string;
  duration: string;
  status: 'completed' | 'in_progress' | 'pending';
  desc: { ar: string; fr: string; en: string };
  documentName?: string;
}

interface DossierRecord {
  trackingId: string;
  companyName: string;
  legalForm: 'SARL' | 'SARL AU' | 'SAS';
  city: string;
  iceNumber: string;
  rcNumber: string;
  startedDate: string;
  expectedEndDate: string;
  advisorName: string;
  steps: StepStatus[];
}

const mockDossiers: Record<string, DossierRecord> = {
  'IKI-2026-8842': {
    trackingId: 'IKI-2026-8842',
    companyName: 'ATLAS DIGITAL SOLUTIONS SARL',
    legalForm: 'SARL',
    city: 'Casablanca (الدار البيضاء)',
    iceNumber: '003291884000072',
    rcNumber: '584920 - Casa',
    startedDate: '10/08/2026',
    expectedEndDate: '16/08/2026',
    advisorName: 'الأستاذ المهدي (Mahdi B. - Juriste Senior)',
    steps: [
      {
        id: 1,
        title: { ar: 'الشهادة السلبية وتسمية الشركة', fr: 'Certificat Négatif & Dénomination', en: 'Negative Certificate & Trade Name' },
        entity: 'OMPIC Maroc',
        duration: '24 ساعة',
        status: 'completed',
        desc: {
          ar: 'تم حجز وقبول الاسم التجاري بنجاح واستلام الشهادة السلبية الرسمية.',
          fr: 'Dénomination commerciale validée et certificat délivré par l\'OMPIC.',
          en: 'Trade name officially approved and negative certificate issued by OMPIC.'
        },
        documentName: 'Certificat_Negatif_OMPIC_8842.pdf'
      },
      {
        id: 2,
        title: { ar: 'صياغة القوانين الأساسية وتجميد الحساب البنكي', fr: 'Statuts & Compte Bancaire Bloqué', en: 'Statutes & Capital Deposit' },
        entity: 'Banque & Notariat / IKI Juridique',
        duration: '24 ساعة',
        status: 'completed',
        desc: {
          ar: 'تم توقيع وتصديق القوانين الأساسية (Statuts) وإيداع شهادة رأس المال بالبنك.',
          fr: 'Statuts signés, légalisés et attestation de blocage de capital reçue.',
          en: 'Articles signed, notarized and bank capital deposit certificate obtained.'
        },
        documentName: 'Statuts_Constitutifs_Signes.pdf'
      },
      {
        id: 3,
        title: { ar: 'التسجيل والتمبر لدى مديرية الضرائب', fr: 'Enregistrement & Timbre (DGI)', en: 'Tax Office Registration (DGI)' },
        entity: 'Direction Générale des Impôts (DGI)',
        duration: '12 ساعة',
        status: 'completed',
        desc: {
          ar: 'تم تسجيل العقد ودفع رسوم التمبر والتسجيل القانوني.',
          fr: 'Enregistrement des actes et acquittement des droits de timbre.',
          en: 'Acts registered and stamp duties cleared at the tax office.'
        },
        documentName: 'Quittance_Enregistrement_DGI.pdf'
      },
      {
        id: 4,
        title: { ar: 'التقييد بالسجل التجاري بالمحكمة التجارية', fr: 'Immatriculation au Registre du Commerce (RC)', en: 'Commercial Registry (RC)' },
        entity: 'Tribunal de Commerce',
        duration: '24 ساعة',
        status: 'in_progress',
        desc: {
          ar: 'الملف قيد المعالجة النهائية بكتابة الضبط بالمحكمة التجارية لاستلام رقم RC.',
          fr: 'Dossier en cours d\'enregistrement final au greffe du tribunal de commerce.',
          en: 'File currently being finalized at the Trade Court clerk office.'
        }
      },
      {
        id: 5,
        title: { ar: 'التعريف الضريبي (IF)، الرسم المهني (TP) و الرقم التعريفي الموحد (ICE)', fr: 'Identifiants Fiscaux (IF, TP, ICE & CNSS)', en: 'Fiscal IDs (IF, TP, ICE & CNSS)' },
        entity: 'DGI & CNSS Maroc',
        duration: '12 ساعة',
        status: 'pending',
        desc: {
          ar: 'استخراج الشواهد الضريبية والانخراط بالصندوق الوطني للضمان الاجتماعي.',
          fr: 'Délivrance de l\'ICE définitif, du numéro TP et affiliation CNSS.',
          en: 'Issuance of definitive ICE, TP tax number, and CNSS social registration.'
        }
      },
      {
        id: 6,
        title: { ar: 'النشر بالجريدة الرسمية وجريدة الإعلانات القانونية', fr: 'Publication au Bulletin Officiel & JAL', en: 'Legal Newspaper & Gazette Notice' },
        entity: 'Bulletin Officiel & Journal d\'Annonces Légales',
        duration: '24 ساعة',
        status: 'pending',
        desc: {
          ar: 'إشهار التأسيس رسمياً لاكتمال الشخصية المعنوية وبدء العمل.',
          fr: 'Publication légale de constitution pour opposabilité aux tiers.',
          en: 'Official constitution announcement publication.'
        }
      }
    ]
  },
  'IKI-2026-9015': {
    trackingId: 'IKI-2026-9015',
    companyName: 'NOVA TECH AGRO SARL AU',
    legalForm: 'SARL AU',
    city: 'Marrakech (مراكش)',
    iceNumber: '003287114000038',
    rcNumber: '49210 - Marrakech',
    startedDate: '01/08/2026',
    expectedEndDate: '07/08/2026',
    advisorName: 'الأستاذ سعد (Saad K. - Expert Accompagnement)',
    steps: [
      {
        id: 1,
        title: { ar: 'الشهادة السلبية وتسمية الشركة', fr: 'Certificat Négatif & Dénomination', en: 'Negative Certificate & Trade Name' },
        entity: 'OMPIC Maroc',
        duration: '24 ساعة',
        status: 'completed',
        desc: { ar: 'تم حجز الاسم وتسليمه.', fr: 'Certificat Négatif délivré.', en: 'Trade name locked.' },
        documentName: 'Certificat_Negatif_OMPIC.pdf'
      },
      {
        id: 2,
        title: { ar: 'صياغة القوانين وتجميد الحساب', fr: 'Statuts & Blocage Capital', en: 'Statutes & Capital' },
        entity: 'Banque & IKI Juridique',
        duration: '24 ساعة',
        status: 'completed',
        desc: { ar: 'تم توثيق القوانين وإيداع الرأسمال.', fr: 'Statuts validés.', en: 'Statutes sealed.' },
        documentName: 'Statuts_Definitifs.pdf'
      },
      {
        id: 3,
        title: { ar: 'التسجيل والتمبر لدى الضرائب', fr: 'Enregistrement DGI', en: 'DGI Registration' },
        entity: 'DGI',
        duration: '12 ساعة',
        status: 'completed',
        desc: { ar: 'تم التسجيل الضريبي.', fr: 'Enregistrement DGI complété.', en: 'DGI completed.' }
      },
      {
        id: 4,
        title: { ar: 'السجل التجاري (RC)', fr: 'Registre du Commerce', en: 'Commercial Register' },
        entity: 'Tribunal de Commerce',
        duration: '24 ساعة',
        status: 'completed',
        desc: { ar: 'تم استخراج السجل التجاري الرسمي.', fr: 'RC officiel délivré.', en: 'RC issued.' },
        documentName: 'Extrait_RC_Modele7.pdf'
      },
      {
        id: 5,
        title: { ar: 'التعريف الموحد ICE & CNSS', fr: 'Identifiants ICE, IF, TP & CNSS', en: 'Official ICE & CNSS' },
        entity: 'DGI & CNSS',
        duration: '12 ساعة',
        status: 'completed',
        desc: { ar: 'تم تسليم شهادة ICE الرسمية وبدء النشاط.', fr: 'ICE et affiliation CNSS finalisés.', en: 'ICE and CNSS completed.' },
        documentName: 'Attestation_ICE_DGI.pdf'
      },
      {
        id: 6,
        title: { ar: 'النشر بالجريدة الرسمية', fr: 'Publication Officielle', en: 'Official Publication' },
        entity: 'B.O & Journal Légal',
        duration: '24 ساعة',
        status: 'completed',
        desc: { ar: 'تم النشر واكتمل التأسيس 100% بنجاح.', fr: 'Annonce parue au Bulletin Officiel. Dossier clos avec succès.', en: 'Official gazette publication finalized. Company 100% created.' },
        documentName: 'Parution_Journal_Annonces_Legales.pdf'
      }
    ]
  }
};

export const CompanyCreationTracker: React.FC<CompanyCreationTrackerProps> = ({
  language,
  onOpenBookingModal,
}) => {
  const [searchCode, setSearchCode] = useState<string>('IKI-2026-8842');
  const [currentDossier, setCurrentDossier] = useState<DossierRecord | null>(mockDossiers['IKI-2026-8842']);
  const [notFound, setNotFound] = useState<boolean>(false);

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchCode.trim().toUpperCase();
    if (mockDossiers[clean]) {
      setCurrentDossier(mockDossiers[clean]);
      setNotFound(false);
    } else {
      // Create a dynamic demo dossier for any custom code entered
      if (clean.length >= 3) {
        const dynamicDossier: DossierRecord = {
          trackingId: clean,
          companyName: `${clean} VENTURES SARL`,
          legalForm: 'SARL',
          city: 'Casablanca (الدار البيضاء)',
          iceNumber: '003310892000041',
          rcNumber: '591240 - Casa',
          startedDate: '12/08/2026',
          expectedEndDate: '18/08/2026',
          advisorName: isAr ? 'الأستاذ المهدي (مستشار قانوني IKI)' : 'Me Mahdi (Conseiller Juridique IKI)',
          steps: mockDossiers['IKI-2026-8842'].steps
        };
        setCurrentDossier(dynamicDossier);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
    }
  };

  const handleDownloadMockDoc = (filename: string) => {
    const blob = new Blob([
      `IKI STARTUP - DOCUMENT OFFICIEL DU DOSSIER\n` +
      `Référence: ${currentDossier?.trackingId}\n` +
      `Société: ${currentDossier?.companyName}\n` +
      `Document: ${filename}\n` +
      `Statut: Conforme aux exigences du Registre de Commerce et de la DGI Maroc (Loi 5-96).\n` +
      `Généré le: ${new Date().toLocaleDateString('fr-FR')}\n`
    ], { type: 'text/plain;charset=utf-8' });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-sky-500/10 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-800/80 pb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Building className="w-3.5 h-3.5" />
            {isAr ? 'بوابة التتبع المباشر' : isFr ? 'Portail de Suivi en Temps Réel' : 'Live Company Formation Portal'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? 'تتبع مراحل إنشاء شركتك لحظة بلحظة' : isFr ? 'Suivi d\'Avancement du Dossier de Création' : 'Track Your Startup Formation Live'}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {isAr 
              ? 'أدخل رقم التتبع الخاص بملفك للاطلاع على الشواهد والخطوات المكتملة بالمحكمة وإدارة الضرائب' 
              : isFr 
              ? 'Entrez votre référence dossier pour consulter les étapes validées auprès de l\'OMPIC, Tribunal et DGI'
              : 'Enter your dossier reference to monitor live progress with OMPIC, Trade Court, and Tax Authorities'}
          </p>
        </div>

        {/* Quick Demo Badges */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{isAr ? 'ملفات تجريبية:' : isFr ? 'Dossiers Démo :' : 'Demo Files:'}</span>
          <button
            onClick={() => { setSearchCode('IKI-2026-8842'); setCurrentDossier(mockDossiers['IKI-2026-8842']); setNotFound(false); }}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-400 font-mono font-bold cursor-pointer"
          >
            IKI-2026-8842
          </button>
          <button
            onClick={() => { setSearchCode('IKI-2026-9015'); setCurrentDossier(mockDossiers['IKI-2026-9015']); setNotFound(false); }}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-mono font-bold cursor-pointer"
          >
            IKI-2026-9015 (مكتمل 100%)
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 absolute right-4 rtl:right-4 ltr:left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder={isAr ? 'اكتب رمز الملف الخاص بك (مثلاً: IKI-2026-8842)...' : 'Exemple: IKI-2026-8842...'}
              className="w-full bg-slate-950/80 border border-slate-700 rounded-2xl py-3.5 px-12 text-white font-mono text-sm focus:outline-none focus:border-sky-400 transition-colors shadow-inner"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-[0_0_20px_rgba(14,165,233,0.35)] transition-all cursor-pointer shrink-0"
          >
            {isAr ? 'تتبع الملف الآن' : isFr ? 'Suivre le dossier' : 'Track Dossier'}
          </button>
        </div>
      </form>

      {/* DOSSIER SUMMARY CARD */}
      {currentDossier && (
        <div className="space-y-8 relative z-10">
          {/* Top Banner Info */}
          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 text-xs font-bold font-mono">
                  {currentDossier.trackingId}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold">
                  {currentDossier.legalForm}
                </span>
                <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs font-semibold">
                  {currentDossier.city}
                </span>
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-white">
                {currentDossier.companyName}
              </h4>
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {isAr ? 'المستشار المشرف على الملف:' : isFr ? 'Conseiller dédié :' : 'Assigned Senior Advisor:'} <span className="text-slate-200 font-semibold">{currentDossier.advisorName}</span>
              </p>
            </div>

            {/* ICE / RC Info Box */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1.5 min-w-[200px]">
              <div className="flex justify-between text-slate-400">
                <span>ICE:</span>
                <span className="text-emerald-400 font-bold">{currentDossier.iceNumber}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>RC:</span>
                <span className="text-sky-400 font-bold">{currentDossier.rcNumber}</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800 text-[10px]">
                <span>{isAr ? 'تاريخ البدء:' : 'Début:'} {currentDossier.startedDate}</span>
                <span className="text-orange-400">{isAr ? 'التسليم:' : 'Fin:'} {currentDossier.expectedEndDate}</span>
              </div>
            </div>
          </div>

          {/* STEP-BY-STEP TIMELINE */}
          <div className="space-y-4">
            <h5 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
              {isAr ? 'المراحل الإجرائية والقانونية للملف:' : isFr ? 'Étapes Procédurales & Administratives :' : 'Formation Pipeline & Status:'}
            </h5>

            <div className="grid grid-cols-1 gap-3.5">
              {currentDossier.steps.map((step) => {
                const isDone = step.status === 'completed';
                const isInProg = step.status === 'in_progress';

                return (
                  <div
                    key={step.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      isDone
                        ? 'bg-slate-950/70 border-emerald-500/30'
                        : isInProg
                        ? 'bg-orange-500/10 border-orange-500/60 shadow-[0_0_20px_rgba(249,115,22,0.2)]'
                        : 'bg-slate-950/40 border-slate-800/80 opacity-60'
                    }`}
                  >
                    {/* Left Icon & Info */}
                    <div className="flex items-start gap-4">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold ${
                        isDone
                          ? 'bg-emerald-500 text-slate-950'
                          : isInProg
                          ? 'bg-orange-500 text-slate-950 animate-pulse'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-5 h-5" /> : isInProg ? <Clock className="w-5 h-5" /> : step.id}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h6 className="font-bold text-white text-sm sm:text-base">
                            {step.title[language] || step.title.ar}
                          </h6>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                            {step.entity}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                          {step.desc[language] || step.desc.ar}
                        </p>
                      </div>
                    </div>

                    {/* Right Status Badge & Document Download */}
                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                      {isDone && step.documentName && (
                        <button
                          onClick={() => handleDownloadMockDoc(step.documentName!)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{isAr ? 'تحميل الوثيقة' : isFr ? 'Télécharger' : 'Download'}</span>
                        </button>
                      )}

                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : isInProg
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                          : 'bg-slate-800 text-slate-500'
                      }`}>
                        {isDone ? (isAr ? 'مكتمل ✅' : 'Validé') : isInProg ? (isAr ? 'جاري المعالجة 🔄' : 'En cours') : (isAr ? 'قيد الانتظار ⏳' : 'En attente')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
