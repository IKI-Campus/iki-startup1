import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  FileCheck,
  Shield,
  Download,
  Eye,
  Edit3,
  Printer,
  Sparkles,
  CheckCircle2,
  X,
  Building2,
  CreditCard,
  Lock,
  Plus,
  Trash2,
  FileCode,
  Share2,
  Info,
  Check
} from 'lucide-react';
import { Language } from '../types';
import {
  ServiceContractData,
  InvoiceData,
  NdaData,
  defaultContractData,
  defaultInvoiceData,
  defaultNdaData,
  downloadWordDocument,
  downloadElementAsPdf
} from '../services/documentService';

interface DocumentCenterProps {
  language: Language;
}

type DocumentTab = 'contract' | 'invoice' | 'nda';

export const DocumentCenter: React.FC<DocumentCenterProps> = ({ language }) => {
  const isArabic = language === 'ar';

  // State
  const [activeModalDoc, setActiveModalDoc] = useState<DocumentTab | null>(null);
  const [editMode, setEditMode] = useState<boolean>(true);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Document states
  const [contractData, setContractData] = useState<ServiceContractData>(defaultContractData);
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData);
  const [ndaData, setNdaData] = useState<NdaData>(defaultNdaData);

  // Calculations for Invoice
  const invoiceSubtotal = invoiceData.items.reduce((acc, item) => acc + (item.quantity * item.unitPriceHt), 0);
  const invoiceTva = (invoiceSubtotal * invoiceData.tvaRate) / 100;
  const invoiceTotalTtc = invoiceSubtotal + invoiceTva;

  // Open customizer modal
  const openCustomizer = (docType: DocumentTab, startInEdit: boolean = true) => {
    setActiveModalDoc(docType);
    setEditMode(startInEdit);
  };

  // Handle PDF Download
  const handleDownloadPdf = async (docType: DocumentTab) => {
    setIsGeneratingPdf(true);
    // Make sure preview is rendered
    setEditMode(false);
    setTimeout(async () => {
      const elementId = `doc-preview-${docType}`;
      const filename = docType === 'contract'
        ? `Contrat_Prestation_${contractData.contractNumber || '2026'}.pdf`
        : docType === 'invoice'
        ? `${invoiceData.documentType}_${invoiceData.documentNumber || '2026'}.pdf`
        : `Accord_Confidentialite_NDA_${ndaData.agreementNumber || '2026'}.pdf`;

      await downloadElementAsPdf(elementId, filename);
      setIsGeneratingPdf(false);
    }, 400);
  };

  // Handle Word Download
  const handleDownloadWord = (docType: DocumentTab) => {
    if (docType === 'contract') {
      const clientDisplayName = contractData.clientName || '[اسم الزبون / رائد الأعمال]';
      const clientDisplayCompany = contractData.clientCompany || '[اسم المشروع أو الشركة]';
      const clientDisplayId = contractData.clientIce || contractData.clientCin || '[رقم البطاقة الوطنية CIN أو ICE]';

      const html = `
        <div class="header-box" style="display:flex; justify-content:space-between; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
          <h1 style="color: #ea580c; margin:0;">IKI STARTUP - CONTRAT DE PRESTATION DE SERVICE</h1>
          <p style="color:#64748b; font-size:10pt;">Email: ikipas@outlook.com | Tél: +212 661 862 506</p>
        </div>

        <p><strong>N° de Contrat :</strong> ${contractData.contractNumber} | <strong>Date d'effet :</strong> ${contractData.date}</p>

        <h2 style="color: #0f172a;">ENTRE LES SOUSSIGNÉS :</h2>
        <div style="background-color: #f8fafc; padding: 10px; border: 1px solid #cbd5e1; margin-bottom: 10px;">
          <p><strong>1. LE PRESTATAIRE :</strong> ${contractData.providerName} (${contractData.providerType})</p>
          <p>ICE : ${contractData.providerIce} | IF : ${contractData.providerIf}</p>
          <p>Adresse : ${contractData.providerAddress} | Tél : ${contractData.providerPhone} | Email : ${contractData.providerEmail}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 10px; border: 1px solid #cbd5e1; margin-bottom: 10px;">
          <p><strong>2. LE CLIENT :</strong> ${clientDisplayName} / ${clientDisplayCompany}</p>
          <p>ICE / CIN : ${clientDisplayId}</p>
          <p>Adresse : ${contractData.clientAddress || 'المغرب'} | Tél : ${contractData.clientPhone || '-'} | Email : ${contractData.clientEmail || '-'}</p>
        </div>

        <h2>ARTICLE 1 - OBJET DU CONTRAT ET LIVRABLES</h2>
        <p>${contractData.serviceObject}</p>
        <ul>
          ${contractData.serviceDeliverables.map((d) => `<li>${d}</li>`).join('')}
        </ul>

        <h2>ARTICLE 2 - OBLIGATIONS ET CALENDRIER D'EXÉCUTION</h2>
        <p>Le Prestataire s'engage à exécuter les prestations avec rigueur et selon les règles de l'art. La durée totale d'exécution est estimée à <strong>${contractData.durationWeeks} semaines</strong> à compter du <strong>${contractData.startDate}</strong>, pour une livraison finale le <strong>${contractData.deliveryDate}</strong>.</p>

        <h2>ARTICLE 3 - CONDITIONS FINANCIÈRES ET MODALITÉS DE RÈGLEMENT</h2>
        <p>Le montant total forfaitaire des prestations est fixé à : <strong>${contractData.totalAmountMad.toLocaleString()} MAD</strong>.</p>
        <p>L'échéancier de règlement est fixé comme suit :</p>
        <ul>
          <li><strong>${contractData.depositPercent}%</strong> d'acompte à la signature du présent contrat.</li>
          <li><strong>${contractData.midPaymentPercent}%</strong> à la validation de la phase intermédiaire.</li>
          <li><strong>${contractData.finalPaymentPercent}%</strong> à la livraison finale et recette des livrables.</li>
        </ul>

        <h2>ARTICLE 4 - PROPRIÉTÉ INTELLECTUELLE</h2>
        <p>${contractData.intellectualPropertyClause}</p>

        <h2>ARTICLE 5 - CONFIDENTIALITÉ</h2>
        <p>${contractData.confidentialityClause}</p>

        <h2>ARTICLE 6 - RÉSILIATION ET JURIDICTION</h2>
        <p>En cas de litige non résolu à l'amiable, compétence expresse est attribuée aux tribunaux de commerce de <strong>${contractData.jurisdictionCity}</strong>.</p>

        <br/><br/>
        <table style="width:100%; border:none;">
          <tr>
            <td style="width:50%; border:none; text-align:center;">
              <p><strong>Pour le Client : ${clientDisplayName}</strong></p>
              <p><em>(Mention "Lu et approuvé" + Signature & Cachet)</em></p>
              <br/><br/><br/>
            </td>
            <td style="width:50%; border:none; text-align:center;">
              <p><strong>Pour le Prestataire</strong></p>
              <p><em>(Mention "Lu et approuvé" + Signature & Cachet)</em></p>
              <br/><br/><br/>
            </td>
          </tr>
        </table>

        <div class="footer-box">
          <p>Document officiel IKI STARTUP | Tél: +212 661 862 506 | Instagram: @iki_startup | Email: ikipas@outlook.com</p>
        </div>
      `;
      downloadWordDocument(`Contrat_Prestation_${contractData.contractNumber}.doc`, 'Contrat de Prestation de Service', html);
    } else if (docType === 'invoice') {
      const clientDisplayName = invoiceData.clientName || '[اسم الزبون / رائد الأعمال]';
      const clientDisplayCompany = invoiceData.clientCompany || '[اسم المشروع أو الشركة]';
      const clientDisplayIce = invoiceData.clientIce || '[رقم ICE / CIN]';

      const itemsHtml = invoiceData.items.map(
        (it) => `
        <tr>
          <td>${it.description}</td>
          <td style="text-align:center;">${it.quantity}</td>
          <td style="text-align:right;">${it.unitPriceHt.toFixed(2)} MAD</td>
          <td style="text-align:right;"><strong>${(it.quantity * it.unitPriceHt).toFixed(2)} MAD</strong></td>
        </tr>
      `
      ).join('');

      const html = `
        <div class="header-box" style="border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
          <h1 style="color: #ea580c;">IKI STARTUP - ${invoiceData.documentType}</h1>
          <p><strong>N° :</strong> ${invoiceData.documentNumber} | <strong>Date :</strong> ${invoiceData.issueDate} | <strong>Échéance :</strong> ${invoiceData.dueDate}</p>
        </div>

        <table style="width:100%; border:none; margin-bottom:15px;">
          <tr>
            <td style="width:50%; border:none; vertical-align:top;">
              <h3 style="color:#0f172a; margin-bottom:4px;">Émetteur :</h3>
              <p><strong>${invoiceData.issuerName}</strong><br/>
              ${invoiceData.issuerLegal}<br/>
              ICE : ${invoiceData.issuerIce} | IF : ${invoiceData.issuerIf}<br/>
              ${invoiceData.issuerAddress}<br/>
              Tél : ${invoiceData.issuerPhone}</p>
            </td>
            <td style="width:50%; border:none; vertical-align:top;">
              <h3 style="color:#0f172a; margin-bottom:4px;">Destinataire (Client) :</h3>
              <p><strong>${clientDisplayName}</strong><br/>
              ${clientDisplayCompany}<br/>
              ICE : ${clientDisplayIce}<br/>
              ${invoiceData.clientAddress || 'المغرب'}<br/>
              Tél : ${invoiceData.clientPhone || '-'}</p>
            </td>
          </tr>
        </table>

        <table>
          <thead>
            <tr>
              <th>Désignation de la prestation</th>
              <th style="width:60px;">Qté</th>
              <th style="width:120px;">Prix Unit. HT</th>
              <th style="width:120px;">Total HT</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div style="float:right; width:300px; margin-top:10px;">
          <table style="width:100%;">
            <tr>
              <td><strong>Total HT :</strong></td>
              <td style="text-align:right;">${invoiceSubtotal.toFixed(2)} MAD</td>
            </tr>
            <tr>
              <td><strong>TVA (${invoiceData.tvaRate}%) :</strong></td>
              <td style="text-align:right;">${invoiceTva.toFixed(2)} MAD</td>
            </tr>
            <tr style="background-color:#ffedd5; font-size:12pt; color:#9a3412;">
              <td><strong>TOTAL TTC :</strong></td>
              <td style="text-align:right;"><strong>${invoiceTotalTtc.toFixed(2)} MAD</strong></td>
            </tr>
          </table>
        </div>
        <div style="clear:both;"></div>

        <div style="margin-top:20px; padding:12px; background-color:#fff7ed; border:1px solid #fed7aa; border-radius:6px;">
          <h4 style="margin:0 0 5px 0; color:#9a3412;">📌 Modalités de Paiement & Coordonnées Bancaires :</h4>
          <p style="font-size:10pt; color:#7c2d12; font-weight:bold;">${invoiceData.bankDetailsNotice}</p>
          <p style="font-size:9pt; color:#64748b; margin-top:6px;">${invoiceData.notes}</p>
        </div>

        <div class="footer-box">
          <p>IKI STARTUP Platform | Tél: +212 661 862 506 | Instagram: @iki_startup | Email: ikipas@outlook.com</p>
        </div>
      `;
      downloadWordDocument(`${invoiceData.documentType}_${invoiceData.documentNumber}.doc`, `${invoiceData.documentType}`, html);
    } else {
      // NDA
      const partyBDisplayName = ndaData.partyBName || '[اسم الشريك أو الزائر]';
      const partyBDisplayCompany = ndaData.partyBCompany || ndaData.partyBProject || '[اسم المشروع المحمي]';
      const partyBDisplayId = ndaData.partyBIce || ndaData.partyBCin || '[رقم البطاقة الوطنية CIN أو ICE]';

      const html = `
        <div class="header-box" style="border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
          <h1 style="color: #ea580c;">ACCORD DE CONFIDENTIALITÉ ET DE NON-DIVULGATION (NDA)</h1>
          <p><strong>Réf :</strong> ${ndaData.agreementNumber} | <strong>Date :</strong> ${ndaData.date}</p>
        </div>

        <h2 style="color:#0f172a;">ENTRE LES PARTIES :</h2>
        <div style="background-color: #f8fafc; padding: 10px; border: 1px solid #cbd5e1; margin-bottom: 10px;">
          <p><strong>1. ${ndaData.partyAName}</strong> (${ndaData.partyACompany}) - ${ndaData.partyARole}</p>
          <p>ICE : ${ndaData.partyAIce} | Adresse : ${ndaData.partyAAddress}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 10px; border: 1px solid #cbd5e1; margin-bottom: 10px;">
          <p><strong>2. ${partyBDisplayName}</strong> (${partyBDisplayCompany}) - ${ndaData.partyBRole}</p>
          <p>CIN / ICE : ${partyBDisplayId} | Adresse : ${ndaData.partyBAddress || 'المغرب'}</p>
        </div>

        <h2>PRÉAMBULE</h2>
        <p>Les Parties envisagent de collaborer dans le cadre du projet : <strong>${ndaData.partyBProject || ndaData.projectScope}</strong>. À cet effet, des informations sensibles, algorithmes et données stratégiques seront échangés.</p>

        <h2>ARTICLE 1 - DÉFINITION DES INFORMATIONS CONFIDENTIELLES</h2>
        <p>Sont considérées comme confidentielles :</p>
        <ul>
          ${ndaData.confidentialInfoScope.map((s) => `<li>${s}</li>`).join('')}
        </ul>

        <h2>ARTICLE 2 - ENGAGEMENTS DE CONFIDENTIALITÉ</h2>
        <p>Chaque Partie s'engage formellement à :</p>
        <ul>
          <li>Garder strictement confidentielles toutes les informations reçues et ne pas les divulguer à des tiers.</li>
          <li>Ne pas utiliser les informations dans un but autre que celui de la collaboration convenue.</li>
          <li>Prendre les mêmes mesures de sécurité que pour ses propres secrets d'affaires.</li>
        </ul>

        <h2>ARTICLE 3 - DURÉE</h2>
        <p>Le présent accord est conclu pour une durée de <strong>${ndaData.durationYears} ans</strong> à compter de sa signature.</p>

        <h2>ARTICLE 4 - SANCTIONS EN CAS DE VIOLATION</h2>
        <p>Toute violation caractérisée entraînera de plein droit le versement d'une indemnité forfaitaire de <strong>${ndaData.penaltyClauseAmountMad.toLocaleString()} MAD</strong>, sans préjudice de poursuites pour dommages et intérêts supplémentaires.</p>

        <h2>ARTICLE 5 - LOI APPLICABLE ET JURIDICTION</h2>
        <p>Le présent accord est régi par le droit marocain. Tout litige sera soumis aux juridictions compétentes de <strong>${ndaData.jurisdictionCity}</strong>.</p>

        <br/><br/>
        <table style="width:100%; border:none;">
          <tr>
            <td style="width:50%; border:none; text-align:center;">
              <p><strong>Pour la Partie Émettrice</strong></p>
              <p><em>(Mention "Lu et approuvé" + Signature)</em></p>
              <br/><br/><br/>
            </td>
            <td style="width:50%; border:none; text-align:center;">
              <p><strong>Pour la Partie Réceptrice : ${partyBDisplayName}</strong></p>
              <p><em>(Mention "Lu et approuvé" + Signature)</em></p>
              <br/><br/><br/>
            </td>
          </tr>
        </table>

        <div class="footer-box">
          <p>Document officiel IKI STARTUP | Tél: +212 661 862 506 | Instagram: @iki_startup | Email: ikipas@outlook.com</p>
        </div>
      `;
      downloadWordDocument(`NDA_Accord_Confidentialite_${ndaData.agreementNumber}.doc`, 'Accord de Confidentialité NDA', html);
    }
  };

  // Add Item to Invoice
  const handleAddInvoiceItem = () => {
    setInvoiceData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: Date.now().toString(),
          description: isArabic ? 'خدمة أو ميزة جديدة' : 'Nouvelle prestation',
          quantity: 1,
          unitPriceHt: 1000
        }
      ]
    }));
  };

  const handleRemoveInvoiceItem = (id: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.filter((it) => it.id !== id)
    }));
  };

  return (
    <section id="document-center" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Info */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold shadow-md shadow-orange-500/10">
          <FileCheck className="w-4 h-4 text-amber-400" />
          <span>{isArabic ? 'مكتبة النماذج والمستندات القانونية والرسمية' : 'Centre de Documents & Contrats'}</span>
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo'] tracking-tight">
          {isArabic ? '3 نماذج وثائق رسمية وقابلة للتعديل والتحميل' : '3 Modèles Officiels & Personnalisables (PDF & Word)'}
        </h2>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {isArabic
            ? 'مستندات قانونية وتجارية مهيأة ومطابقة لمعايير الشركات والمقاولين الذاتيين بالمغرب، يمكنك تعديلها فوراً في المتصفح وتحميلها بصيغتي PDF و Word جاهزة للاستخدام.'
            : 'Contrats, devis, factures et accords de confidentialité conformes au droit marocain. Modifiez-les en ligne et téléchargez-les instantanément.'}
        </p>
      </div>

      {/* 3 Documents Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Document 1: Contrat de prestation */}
        <div className="rounded-3xl bg-slate-900/90 border-2 border-slate-800 hover:border-orange-500/50 p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-all duration-300 group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                {isArabic ? 'عقد قانوني ملزم' : 'Contrat Juridique'}
              </span>
              <h3 className="text-xl font-bold text-white font-['Cairo']">
                {isArabic ? '1. عقد تقديم خدمات' : '1. Contrat de Prestation de Service'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isArabic
                  ? 'عقد شامل ومحكم يحدد بدقة التزامات الطرفين، نطاق العمل، الملكية الفكرية، وتقسيم الدفعات بالدرهم المغربي.'
                  : 'Contrat complet régissant les obligations, les livrables, la propriété intellectuelle et les échéances de paiement.'}
              </p>
            </div>

            <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{isArabic ? 'هوية الأطراف وأرقام ICE و IF' : 'Identité parties (ICE, IF, RC)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{isArabic ? 'جدولة الدفعات (تسبيق 30%، مرحلة، تسليم)' : 'Échéancier de règlement'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{isArabic ? 'حماية الملكية الفكرية والفسخ' : 'Propriété intellectuelle'}</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-4 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => openCustomizer('contract', true)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-orange-500/20 hover:scale-[1.02] transition cursor-pointer flex items-center justify-center gap-2 font-['Cairo']"
            >
              <FileText className="w-4 h-4 text-slate-950" />
              <span>{isArabic ? 'تخصيص العقد ببياناتك وتوليده ✍️' : 'Personnaliser & Générer le Contrat'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => openCustomizer('contract', false)}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-orange-400" />
                <span>{isArabic ? 'معاينة العقد' : 'Aperçu'}</span>
              </button>
              <button
                onClick={() => handleDownloadWord('contract')}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Word (.doc)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Document 2: Devis & Facture */}
        <div className="rounded-3xl bg-slate-900/90 border-2 border-slate-800 hover:border-amber-500/50 p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-all duration-300 group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CreditCard className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                {isArabic ? 'وثيقة تجارية ومحاسباتية' : 'Document Commercial'}
              </span>
              <h3 className="text-xl font-bold text-white font-['Cairo']">
                {isArabic ? '2. نموذج الفاتورة وعرض السعر' : '2. Modèle Devis & Facture Pro'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isArabic
                  ? 'نموذج ثنائي قابل للتبديل بين Devis و Facture، مع جدول تفصيلي للخدمات وحساب تلقائي للضريبة والمجموع النهائي.'
                  : 'Modèle convertible Devis / Facture avec tableau dynamique des prestations, calcul HT/TVA/TTC et RIB bancaire.'}
              </p>
            </div>

            <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{isArabic ? 'تبديل فوري بين (Devis / Facture)' : 'Bascule instantanée Devis / Facture'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{isArabic ? 'جدول خدمات تفصيلي ومجاميع HT / TTC' : 'Tableau itemisé et total TTC'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{isArabic ? 'بيانات الحساب البنكي (RIB 24 رقماً)' : 'Coordonnées bancaires & RIB'}</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-4 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => openCustomizer('invoice', true)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 hover:scale-[1.02] transition cursor-pointer flex items-center justify-center gap-2 font-['Cairo']"
            >
              <CreditCard className="w-4 h-4 text-slate-950" />
              <span>{isArabic ? 'تخصيص الفاتورة وتوليدها ✍️' : 'Personnaliser & Générer la Facture'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => openCustomizer('invoice', false)}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-amber-400" />
                <span>{isArabic ? 'معاينة الفاتورة' : 'Aperçu'}</span>
              </button>
              <button
                onClick={() => handleDownloadWord('invoice')}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Word (.doc)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Document 3: NDA */}
        <div className="rounded-3xl bg-slate-900/90 border-2 border-slate-800 hover:border-indigo-500/50 p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-all duration-300 group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                {isArabic ? 'حماية السرية والأفكار' : 'Accord de Confidentialité'}
              </span>
              <h3 className="text-xl font-bold text-white font-['Cairo']">
                {isArabic ? '3. اتفاقية عدم الإفشاء (NDA)' : '3. Accord de Confidentialité (NDA)'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isArabic
                  ? 'اتفاقية لحماية الشفرات البرمجية، الأفكار الابتكارية، خطط التسويق والمعلومات المالية من التسريب أو المنافسة غير المشروعة.'
                  : 'Accord juridique protégeant les secrets d affaires, le code source, les données clients et la propriété stratégique.'}
              </p>
            </div>

            <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{isArabic ? 'تعريف دقيق للمعلومات والأكواد السرية' : 'Définition stricte des données secrètes'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{isArabic ? 'تحديد فترة الحماية القانونية (3 سنوات)' : 'Durée de validité (3 ans)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{isArabic ? 'بند الغرامة والتعويض في حال الخرق' : 'Clause pénale et dédommagement'}</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-4 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => openCustomizer('nda', true)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-black text-xs sm:text-sm shadow-md shadow-indigo-500/20 hover:scale-[1.02] transition cursor-pointer flex items-center justify-center gap-2 font-['Cairo']"
            >
              <Shield className="w-4 h-4 text-white" />
              <span>{isArabic ? 'تخصيص اتفاقية NDA وتوليدها ✍️' : 'Personnaliser & Générer le NDA'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => openCustomizer('nda', false)}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-indigo-400" />
                <span>{isArabic ? 'معاينة الاتفاقية' : 'Aperçu'}</span>
              </button>
              <button
                onClick={() => handleDownloadWord('nda')}
                className="py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Word (.doc)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN DOCUMENT PREVIEW & LIVE EDITOR MODAL */}
      <AnimatePresence>
        {activeModalDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto"
            >
              {/* Modal Top Bar */}
              <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white font-['Cairo']">
                      {activeModalDoc === 'contract'
                        ? isArabic ? 'عقد تقديم خدمات (Contrat de Prestation)' : 'Contrat de Prestation de Service'
                        : activeModalDoc === 'invoice'
                        ? isArabic ? `${invoiceData.documentType} رقم ${invoiceData.documentNumber}` : `${invoiceData.documentType} N° ${invoiceData.documentNumber}`
                        : isArabic ? 'اتفاقية عدم الإفشاء وحماية السرية (NDA)' : 'Accord de Confidentialité (NDA)'}
                    </h3>
                    <span className="text-xs text-slate-400">
                      {isArabic ? 'هوية معتمدة متوافقة مع القوانين المغربية' : 'Modèle officiel certifié IKI STARTUP'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditMode(!editMode)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                      editMode
                        ? 'bg-orange-500 text-slate-950 font-black'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{editMode ? (isArabic ? 'معاينة النتيجة' : 'Voir Aperçu') : (isArabic ? 'تعديل البيانات' : 'Modifier')}</span>
                  </button>

                  <button
                    disabled={isGeneratingPdf}
                    onClick={() => handleDownloadPdf(activeModalDoc)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-md shadow-orange-500/20 cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingPdf ? (
                      <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5 text-slate-950" />
                    )}
                    <span>{isArabic ? 'تحميل PDF 📄' : 'Télécharger PDF'}</span>
                  </button>

                  <button
                    onClick={() => handleDownloadWord(activeModalDoc)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 text-xs font-bold transition flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Word (.doc)</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition hidden sm:flex"
                    title="طباعة"
                  >
                    <Printer className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveModalDoc(null)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950 flex flex-col items-center">
                {editMode ? (
                  /* ================= EDIT MODE FORM ================= */
                  <div className="w-full max-w-3xl bg-slate-900 p-6 rounded-2xl border border-slate-800 text-right space-y-6 animate-in fade-in">
                    <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl text-xs text-orange-400 font-bold flex items-center gap-2">
                      <Info className="w-4 h-4 shrink-0" />
                      <span>{isArabic ? 'قم بتعديل الحقول أدناه وستنعكس تلقائياً في التصميم والملفات المحملة.' : 'Modifiez les champs ci-dessous pour mettre à jour le document.'}</span>
                    </div>

                    {activeModalDoc === 'contract' && (
                      <div className="space-y-4 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-slate-400 block mb-1">رقم العقد المرجعي:</label>
                            <input
                              type="text"
                              value={contractData.contractNumber}
                              onChange={(e) => setContractData({ ...contractData, contractNumber: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">تاريخ الإبرام:</label>
                            <input
                              type="date"
                              value={contractData.date}
                              onChange={(e) => setContractData({ ...contractData, date: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div className="space-y-2 p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                            <span className="font-bold text-orange-400 block">بيانات المُقدّم (الطرف الأول):</span>
                            <input
                              type="text"
                              placeholder="اسم المقاول أو الشركة"
                              value={contractData.providerName}
                              onChange={(e) => setContractData({ ...contractData, providerName: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <input
                              type="text"
                              placeholder="رقم ICE"
                              value={contractData.providerIce}
                              onChange={(e) => setContractData({ ...contractData, providerIce: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <input
                              type="text"
                              placeholder="العنوان ورقم الهاتف"
                              value={contractData.providerAddress}
                              onChange={(e) => setContractData({ ...contractData, providerAddress: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                          </div>

                          <div className="space-y-2 p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                            <span className="font-bold text-indigo-400 block">بيانات الزبون (الطرف الثاني):</span>
                            <input
                              type="text"
                              placeholder="اسم الزبون / الشركة"
                              value={contractData.clientName}
                              onChange={(e) => setContractData({ ...contractData, clientName: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <input
                              type="text"
                              placeholder="رقم ICE أو CIN"
                              value={contractData.clientIce || contractData.clientCin}
                              onChange={(e) => setContractData({ ...contractData, clientIce: e.target.value, clientCin: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <input
                              type="text"
                              placeholder="عنوان الزبون"
                              value={contractData.clientAddress}
                              onChange={(e) => setContractData({ ...contractData, clientAddress: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-1">موضوع العقد والخدمات (Objet):</label>
                          <textarea
                            rows={3}
                            value={contractData.serviceObject}
                            onChange={(e) => setContractData({ ...contractData, serviceObject: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>

                        {/* Payment Schedule 30% / 40% / 30% */}
                        <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
                          <span className="font-bold text-white block">جدولة الدفعات المالية (Schedule 30% / 40% / 30%):</span>
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                            <div>
                              <label className="text-slate-400 block mb-1">المبلغ الإجمالي (درهم MAD):</label>
                              <input
                                type="number"
                                value={contractData.totalAmountMad}
                                onChange={(e) => setContractData({ ...contractData, totalAmountMad: Number(e.target.value) })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block mb-1">دفعة أولى (تسبيق %):</label>
                              <input
                                type="number"
                                value={contractData.depositPercent}
                                onChange={(e) => setContractData({ ...contractData, depositPercent: Number(e.target.value) })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block mb-1">دفعة مرحلية وسطى %:</label>
                              <input
                                type="number"
                                value={contractData.midPaymentPercent}
                                onChange={(e) => setContractData({ ...contractData, midPaymentPercent: Number(e.target.value) })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block mb-1">دفعة نهائية عند التسليم %:</label>
                              <input
                                type="number"
                                value={contractData.finalPaymentPercent}
                                onChange={(e) => setContractData({ ...contractData, finalPaymentPercent: Number(e.target.value) })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Warranty & Extra Work Terms */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-slate-400 block mb-1">فترة الضمان والصيانة المجانية (بالأيام):</label>
                            <input
                              type="number"
                              value={contractData.warrantyDays || 30}
                              onChange={(e) => setContractData({ ...contractData, warrantyDays: Number(e.target.value) })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">المدة المقدرة للإنجاز (بالأسابيع):</label>
                            <input
                              type="number"
                              value={contractData.durationWeeks}
                              onChange={(e) => setContractData({ ...contractData, durationWeeks: Number(e.target.value) })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-1">شروط الأعمال الإضافية وتعديل النطاق (Avenant):</label>
                          <input
                            type="text"
                            value={contractData.extraWorkTerms || 'تحتسب أي تعديلات خارج النطاق بملحق عرض سعر إضافي (Devis Avenant).'}
                            onChange={(e) => setContractData({ ...contractData, extraWorkTerms: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                      </div>
                    )}

                    {activeModalDoc === 'invoice' && (
                      <div className="space-y-4 text-xs">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-400">نوع المستند:</span>
                          <button
                            type="button"
                            onClick={() => setInvoiceData({ ...invoiceData, documentType: 'DEVIS' })}
                            className={`px-4 py-1.5 rounded-lg font-bold ${
                              invoiceData.documentType === 'DEVIS'
                                ? 'bg-orange-500 text-slate-950 font-black'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            DEVIS (عرض سعر)
                          </button>
                          <button
                            type="button"
                            onClick={() => setInvoiceData({ ...invoiceData, documentType: 'FACTURE' })}
                            className={`px-4 py-1.5 rounded-lg font-bold ${
                              invoiceData.documentType === 'FACTURE'
                                ? 'bg-orange-500 text-slate-950 font-black'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            FACTURE (فاتورة رسمية)
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="text-slate-400 block mb-1">الرقم المرجعي:</label>
                            <input
                              type="text"
                              value={invoiceData.documentNumber}
                              onChange={(e) => setInvoiceData({ ...invoiceData, documentNumber: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">تاريخ الإصدار:</label>
                            <input
                              type="date"
                              value={invoiceData.issueDate}
                              onChange={(e) => setInvoiceData({ ...invoiceData, issueDate: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">تاريخ الاستحقاق:</label>
                            <input
                              type="date"
                              value={invoiceData.dueDate}
                              onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        {/* Items Manager */}
                        <div className="space-y-2 pt-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white">جدول الخدمات والأسعار:</span>
                            <button
                              type="button"
                              onClick={handleAddInvoiceItem}
                              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-orange-400 rounded-lg font-bold flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>إضافة سطر</span>
                            </button>
                          </div>

                          <div className="space-y-2">
                            {invoiceData.items.map((item, idx) => (
                              <div key={item.id} className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                                <input
                                  type="text"
                                  placeholder="وصف الخدمة"
                                  value={item.description}
                                  onChange={(e) => {
                                    const updated = [...invoiceData.items];
                                    updated[idx].description = e.target.value;
                                    setInvoiceData({ ...invoiceData, items: updated });
                                  }}
                                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                                />
                                <input
                                  type="number"
                                  placeholder="الكمية"
                                  value={item.quantity}
                                  onChange={(e) => {
                                    const updated = [...invoiceData.items];
                                    updated[idx].quantity = Number(e.target.value);
                                    setInvoiceData({ ...invoiceData, items: updated });
                                  }}
                                  className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white text-center"
                                />
                                <input
                                  type="number"
                                  placeholder="السعر الفردي HT"
                                  value={item.unitPriceHt}
                                  onChange={(e) => {
                                    const updated = [...invoiceData.items];
                                    updated[idx].unitPriceHt = Number(e.target.value);
                                    setInvoiceData({ ...invoiceData, items: updated });
                                  }}
                                  className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white text-left font-mono"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveInvoiceItem(item.id)}
                                  className="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bank Notice & RIB */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          <div>
                            <label className="text-slate-400 block mb-1">اسم البنك و الحساب RIB (24 رقم):</label>
                            <input
                              type="text"
                              value={invoiceData.issuerRib}
                              onChange={(e) => setInvoiceData({ ...invoiceData, issuerRib: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-left"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">نسبة الضريبة TVA % (0 للمقاول الذاتي):</label>
                            <input
                              type="number"
                              value={invoiceData.tvaRate}
                              onChange={(e) => setInvoiceData({ ...invoiceData, tvaRate: Number(e.target.value) })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-1">إشعار الحساب البنكي وإتمام الدفع:</label>
                          <input
                            type="text"
                            value={invoiceData.bankDetailsNotice || 'للحصول على بيانات الحساب البنكي المباشر (RIB) وإتمام عملية الدفع، يرجى التواصل مباشرة عبر الرقم: +212 661 862 506'}
                            onChange={(e) => setInvoiceData({ ...invoiceData, bankDetailsNotice: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                      </div>
                    )}

                    {activeModalDoc === 'nda' && (
                      <div className="space-y-4 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-slate-400 block mb-1">رقم الاتفاقية المرجعي:</label>
                            <input
                              type="text"
                              value={ndaData.agreementNumber}
                              onChange={(e) => setNdaData({ ...ndaData, agreementNumber: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">مدة السريان (سنوات):</label>
                            <input
                              type="number"
                              value={ndaData.durationYears}
                              onChange={(e) => setNdaData({ ...ndaData, durationYears: Number(e.target.value) })}
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div className="space-y-2 p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                            <span className="font-bold text-indigo-400 block">الطرف المانح (Disclosing Party):</span>
                            <input
                              type="text"
                              placeholder="اسم المانح"
                              value={ndaData.partyAName}
                              onChange={(e) => setNdaData({ ...ndaData, partyAName: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <input
                              type="text"
                              placeholder="الشركة ورقم ICE"
                              value={ndaData.partyACompany}
                              onChange={(e) => setNdaData({ ...ndaData, partyACompany: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                          </div>

                          <div className="space-y-2 p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                            <span className="font-bold text-orange-400 block">الطرف المستلم / الزائر (Receiving Party):</span>
                            <input
                              type="text"
                              placeholder="اسم الزائر أو الشريك"
                              value={ndaData.partyBName}
                              onChange={(e) => setNdaData({ ...ndaData, partyBName: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="رقم البطاقة CIN"
                                value={ndaData.partyBCin || ''}
                                onChange={(e) => setNdaData({ ...ndaData, partyBCin: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                              />
                              <input
                                type="text"
                                placeholder="رقم ICE (إن وجد)"
                                value={ndaData.partyBIce || ''}
                                onChange={(e) => setNdaData({ ...ndaData, partyBIce: e.target.value })}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <input
                              type="text"
                              placeholder="اسم المشروع المحمي"
                              value={ndaData.partyBProject || ndaData.projectScope}
                              onChange={(e) => setNdaData({ ...ndaData, partyBProject: e.target.value, projectScope: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-1">موضوع وسياق المشروع المحمي:</label>
                          <textarea
                            rows={2}
                            value={ndaData.projectScope}
                            onChange={(e) => setNdaData({ ...ndaData, projectScope: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                          />
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-1">قيمة الشرط الجزائي والتعويض عن خرق السرية (درهم):</label>
                          <input
                            type="number"
                            value={ndaData.penaltyClauseAmountMad}
                            onChange={(e) => setNdaData({ ...ndaData, penaltyClauseAmountMad: Number(e.target.value) })}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditMode(false)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black rounded-xl text-sm transition shadow-lg shadow-orange-500/20"
                    >
                      تحديث المستند ومعاينة النتيجة المطبوعة ✓
                    </button>
                  </div>
                ) : (
                  /* ================= REAL A4 DOCUMENT PREVIEW (HIGH-FIDELITY) ================= */
                  <div className="w-full flex justify-center py-2">
                    <div
                      id={`doc-preview-${activeModalDoc}`}
                      className="w-full max-w-[800px] bg-white text-slate-900 p-8 sm:p-12 shadow-2xl rounded-sm font-['Cairo'] relative text-right"
                      style={{ minHeight: '1080px', color: '#0f172a' }}
                    >
                      {/* 1. DOCUMENT HEADER (OFFICIAL IKI STARTUP BRANDING) */}
                      <div className="border-b-2 border-orange-500 pb-5 mb-6 flex items-center justify-between">
                        <div className="text-left space-y-0.5">
                          <div className="text-xs font-semibold text-slate-500">
                            ✉️ Official: <span className="text-slate-900 font-bold">ikipas@outlook.com</span>
                          </div>
                          <div className="text-xs font-semibold text-slate-500">
                            🌐 Web: <span className="text-orange-600 font-bold">ikistartup.ma</span>
                          </div>
                          <div className="text-xs font-semibold text-slate-500">
                            📍 Casablanca, Morocco
                          </div>
                        </div>

                        <div className="text-right space-y-1">
                          <div className="flex items-center gap-2 justify-end">
                            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-slate-900 text-white">
                              STARTUP ACCELERATOR
                            </span>
                            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-purple-800 tracking-wider">
                              IKI STARTUP
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 font-medium">
                            المنصة المغربية لمرافقة وإطلاق المقاولات والمشاريع الناشئة
                          </p>
                        </div>
                      </div>

                      {/* 2. BODY CONTENT ACCORDING TO DOCUMENT TYPE */}

                      {/* --- DOCUMENT TYPE 1: CONTRAT DE PRESTATION --- */}
                      {activeModalDoc === 'contract' && (
                        <div className="space-y-6 text-xs sm:text-sm text-slate-800 leading-relaxed">
                          <div className="text-center space-y-1 py-2 bg-orange-50/80 rounded-xl border border-orange-200">
                            <h2 className="text-base sm:text-lg font-black text-orange-600">
                              عقد تقديم خدمات واستشارات تقنية وتجارية
                            </h2>
                            <p className="text-xs text-slate-600 font-mono">
                              CONTRAT DE PRESTATION DE SERVICE N° {contractData.contractNumber} | التاريخ: {contractData.date}
                            </p>
                          </div>

                          {/* Parties */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-orange-600 block">الطرف الأول (المُقدّم للخدمة):</span>
                              <p className="font-bold text-slate-900">{contractData.providerName}</p>
                              <p className="text-slate-600">الصفة: {contractData.providerType} | ICE: {contractData.providerIce}</p>
                              <p className="text-slate-600">العنوان: {contractData.providerAddress}</p>
                              <p className="text-slate-600">الهاتف: {contractData.providerPhone}</p>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-purple-700 block">الطرف الثاني (الزبون المستفيد):</span>
                              <p className="font-bold text-slate-900">{contractData.clientName} / {contractData.clientCompany}</p>
                              <p className="text-slate-600">ICE / CIN: {contractData.clientIce || contractData.clientCin}</p>
                              <p className="text-slate-600">العنوان: {contractData.clientAddress}</p>
                              <p className="text-slate-600">الهاتف: {contractData.clientPhone}</p>
                            </div>
                          </div>

                          {/* Clause 1 */}
                          <div className="space-y-1.5">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-orange-500 pr-2">
                              البند 01: موضوع العقد ونطاق المهام (Objet du contrat)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              {contractData.serviceObject}
                            </p>
                            <ul className="list-disc pr-5 text-xs text-slate-700 space-y-1 pt-1">
                              {contractData.serviceDeliverables.map((d, i) => (
                                <li key={i}>{d}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Clause 2 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-orange-500 pr-2">
                              البند 02: التزامات الطرفين والآجال (Obligations & Délais)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              يلتزم المُقدّم بتنفيذ كافة الأعمال وفق معايير الجودة والاحترافية خلال مدة قدرها <strong>{contractData.durationWeeks} أسابيع</strong> من تاريخ التوقيع، على أن يكون التسليم النهائي في موعد أقصاه <strong>{contractData.deliveryDate}</strong>. ويلتزم الزبون بتوفير كافة المعطيات والملاحظات اللازمة في وقت مناسب.
                            </p>
                          </div>

                          {/* Clause 3 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-orange-500 pr-2">
                              البند 03: الشروط المالية وجدولة الأداء (Modalités de Paiement)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              حُدّد المقابل المالي الإجمالي لهذه الخدمات في مبلغ قدره: <strong className="text-orange-600 font-mono text-sm">{contractData.totalAmountMad.toLocaleString()} درهم مغربي</strong>، وتُؤدى على شكل:
                            </p>
                            <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                              <div className="p-2 rounded bg-slate-100 font-bold border border-slate-200">
                                <span>دفعة أولى (تسبيق): </span>
                                <span className="text-orange-600 block">{contractData.depositPercent}%</span>
                              </div>
                              <div className="p-2 rounded bg-slate-100 font-bold border border-slate-200">
                                <span>دفعة وسطى: </span>
                                <span className="text-orange-600 block">{contractData.midPaymentPercent}%</span>
                              </div>
                              <div className="p-2 rounded bg-slate-100 font-bold border border-slate-200">
                                <span>عند التسليم النهائي: </span>
                                <span className="text-orange-600 block">{contractData.finalPaymentPercent}%</span>
                              </div>
                            </div>
                          </div>

                          {/* Clause 4 & 5 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-orange-500 pr-2">
                              البند 04: الملكية الفكرية والسرية (Propriété & Confidentialité)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              {contractData.intellectualPropertyClause} {contractData.confidentialityClause}
                            </p>
                          </div>

                          {/* Clause 6 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-orange-500 pr-2">
                              البند 05: فض النزاعات والاختصاص القضائي (Litiges)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              في حال تعذر الحل الودي، يُسند الاختصاص الحصري للمحكمة التجارية بمدينة <strong>{contractData.jurisdictionCity}</strong>.
                            </p>
                          </div>

                          {/* Signatures */}
                          <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
                            <div className="border border-slate-300 rounded-xl p-4 space-y-10 min-h-[110px]">
                              <span className="font-bold block text-slate-900">توقيع وختم الطرف الأول (المُقدّم):</span>
                              <span className="text-[10px] text-slate-400 block">"Lu et approuvé"</span>
                            </div>

                            <div className="border border-slate-300 rounded-xl p-4 space-y-10 min-h-[110px]">
                              <span className="font-bold block text-slate-900">توقيع ومصادقة الزبون (الطرف الثاني):</span>
                              <span className="text-[10px] text-slate-400 block">"Lu et approuvé"</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* --- DOCUMENT TYPE 2: DEVIS & FACTURE --- */}
                      {activeModalDoc === 'invoice' && (
                        <div className="space-y-6 text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {/* Invoice Top Header */}
                          <div className="flex items-center justify-between bg-slate-900 text-white p-4 rounded-xl">
                            <div>
                              <span className="text-xs text-orange-400 font-bold block">
                                RÉFÉRENCE OFFICIELLE
                              </span>
                              <span className="text-xl font-mono font-black tracking-wider">
                                {invoiceData.documentType} N° {invoiceData.documentNumber}
                              </span>
                            </div>
                            <div className="text-left text-xs space-y-0.5">
                              <div>تاريخ الإصدار: <span className="font-mono font-bold">{invoiceData.issueDate}</span></div>
                              <div>تاريخ الاستحقاق: <span className="font-mono font-bold text-orange-300">{invoiceData.dueDate}</span></div>
                            </div>
                          </div>

                          {/* Parties Information Box */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-orange-600 block">بيانات المُصدِر (Émetteur):</span>
                              <p className="font-bold text-slate-900">{invoiceData.issuerName}</p>
                              <p className="text-slate-600">{invoiceData.issuerLegal}</p>
                              <p className="text-slate-600">ICE: {invoiceData.issuerIce} | IF: {invoiceData.issuerIf}</p>
                              <p className="text-slate-600">العنوان: {invoiceData.issuerAddress}</p>
                              <p className="text-slate-600">الهاتف: {invoiceData.issuerPhone}</p>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-purple-700 block">بيانات العميل (Destinataire):</span>
                              <p className="font-bold text-slate-900">{invoiceData.clientName || '[اسم الزبون / رائد الأعمال]'}</p>
                              <p className="text-slate-600">{invoiceData.clientCompany || '[اسم المشروع أو الشركة]'}</p>
                              <p className="text-slate-600">ICE / CIN: {invoiceData.clientIce || '[رقم ICE أو CIN]'}</p>
                              <p className="text-slate-600">العنوان: {invoiceData.clientAddress || 'المغرب'}</p>
                              <p className="text-slate-600">الهاتف: {invoiceData.clientPhone || '-'}</p>
                            </div>
                          </div>

                          {/* Items Table */}
                          <div className="overflow-x-auto">
                            <table className="w-full text-right border-collapse border border-slate-200 text-xs">
                              <thead>
                                <tr className="bg-slate-900 text-white">
                                  <th className="p-2.5 border border-slate-700">بيان الخدمة (Description)</th>
                                  <th className="p-2.5 border border-slate-700 text-center w-16">الكمية</th>
                                  <th className="p-2.5 border border-slate-700 text-left w-28">السعر الفردي HT</th>
                                  <th className="p-2.5 border border-slate-700 text-left w-28">المجموع HT</th>
                                </tr>
                              </thead>
                              <tbody>
                                {invoiceData.items.map((item, idx) => (
                                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                    <td className="p-2.5 border border-slate-200 font-medium">{item.description}</td>
                                    <td className="p-2.5 border border-slate-200 text-center font-mono">{item.quantity}</td>
                                    <td className="p-2.5 border border-slate-200 text-left font-mono">{item.unitPriceHt.toFixed(2)} DH</td>
                                    <td className="p-2.5 border border-slate-200 text-left font-mono font-bold">
                                      {(item.quantity * item.unitPriceHt).toFixed(2)} DH
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {/* Financial Summary */}
                          <div className="flex justify-end">
                            <div className="w-72 space-y-2 text-xs">
                              <div className="flex justify-between py-1 border-b border-slate-200">
                                <span className="text-slate-600 font-bold">المجموع الصافي (Total HT):</span>
                                <span className="font-mono font-bold">{invoiceSubtotal.toFixed(2)} MAD</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-200">
                                <span className="text-slate-600 font-bold">الضريبة TVA ({invoiceData.tvaRate}%):</span>
                                <span className="font-mono font-bold">{invoiceTva.toFixed(2)} MAD</span>
                              </div>
                              <div className="flex justify-between p-3 rounded-xl bg-orange-500 text-slate-950 font-black text-sm border border-orange-600 shadow-md">
                                <span>المجموع الإجمالي (Total TTC):</span>
                                <span className="font-mono text-base">{invoiceTotalTtc.toFixed(2)} MAD</span>
                              </div>
                            </div>
                          </div>

                          {/* Bank Info & Direct Payment Notice */}
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2.5">
                            <span className="font-bold text-slate-900 block">بيانات الحساب البنكي وإتمام الدفع (Moyen de Paiement):</span>
                            
                            <div className="p-3.5 rounded-lg bg-orange-50 border border-orange-200 text-orange-950 font-bold text-xs space-y-1.5 shadow-sm">
                              <div className="flex items-center gap-1.5 text-orange-800">
                                <span>📌</span>
                                <span className="font-black text-sm">بيانات الحساب البنكي الرسمي (RIB):</span>
                              </div>
                              <p className="text-slate-800 text-xs leading-relaxed font-semibold">
                                {invoiceData.bankDetailsNotice || 'للحصول على بيانات الحساب البنكي المباشر (RIB) وإتمام عملية الأداء، يرجى التواصل مباشرة مع الإدارة عبر الرقم: +212 661 862 506'}
                              </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 pt-1">
                              <div>طريقة الأداء: <span className="font-bold text-slate-900">{invoiceData.paymentTerms || 'تحويل بنكي مباشر / Virement'}</span></div>
                              <div>الجهة المستفيدة: <span className="font-bold text-slate-900">{invoiceData.issuerName}</span></div>
                            </div>
                            <p className="text-[10px] text-slate-500 pt-1">
                              {invoiceData.notes}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* --- DOCUMENT TYPE 3: NDA --- */}
                      {activeModalDoc === 'nda' && (
                        <div className="space-y-6 text-xs sm:text-sm text-slate-800 leading-relaxed">
                          <div className="text-center space-y-1 py-2 bg-indigo-50 rounded-xl border border-indigo-200">
                            <h2 className="text-base sm:text-lg font-black text-indigo-900">
                              اتفاقية حماية السرية وعدم الإفشاء (NDA)
                            </h2>
                            <p className="text-xs text-slate-600 font-mono">
                              ACCORD DE CONFIDENTIALITÉ N° {ndaData.agreementNumber} | التاريخ: {ndaData.date}
                            </p>
                          </div>

                          {/* Parties */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-indigo-700 block">الطرف المانح للمعلومات (Disclosing Party):</span>
                              <p className="font-bold text-slate-900">{ndaData.partyAName}</p>
                              <p className="text-slate-600">{ndaData.partyACompany}</p>
                              <p className="text-slate-600">ICE: {ndaData.partyAIce}</p>
                              <p className="text-slate-600">العنوان: {ndaData.partyAAddress}</p>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                              <span className="font-bold text-orange-600 block">الطرف المستلم (Receiving Party):</span>
                              <p className="font-bold text-slate-900">{ndaData.partyBName || '[اسم الطرف المستلم / الشريك]'}</p>
                              <p className="text-slate-600">{ndaData.partyBCompany || '[اسم الشركة أو المشروع]'}</p>
                              <p className="text-slate-600">ICE / CIN: {ndaData.partyBIce || '[رقم ICE أو CIN]'}</p>
                              <p className="text-slate-600">العنوان: {ndaData.partyBAddress || 'المغرب'}</p>
                            </div>
                          </div>

                          {/* Preamble */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-indigo-600 pr-2">
                              الديباجة وسياق التعاون (Préambule)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              حيث إن الطرفين يرغبان في دراسة إمكانية التعاون والشراكة في إطار: <strong>{ndaData.projectScope}</strong>، والتي تتطلب تبادل معطيات استراتيجية وأفكار تجارية وشفرات برمجية دقيقة، فقد اتفقا على الشروط التالية:
                            </p>
                          </div>

                          {/* Clause 1 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-indigo-600 pr-2">
                              البند 01: تعريف المعلومات السرية (Définition)
                            </h4>
                            <ul className="list-disc pr-5 text-xs text-slate-700 space-y-1">
                              {ndaData.confidentialInfoScope.map((s, idx) => (
                                <li key={idx}>{s}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Clause 2 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-indigo-600 pr-2">
                              البند 02: التزامات حماية السرية وعدم الاستغلال
                            </h4>
                            <p className="text-slate-700 text-xs">
                              يتعهد الطرف المستلم بعدم إفشاء أو نسخ أو مشاركة أي معلومة سرية مع أي طرف ثالث، وعدم استغلالها لإنشاء مشروع منافس بصورة مباشرة أو غير مباشرة، واتخاذ كافة التدابير الوقائية اللازمة للحفاظ على طابعها السري.
                            </p>
                          </div>

                          {/* Clause 3 */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm border-r-4 border-indigo-600 pr-2">
                              البند 03: مدة سريان الاتفاقية والتعويضات (Durée & Pénalités)
                            </h4>
                            <p className="text-slate-700 text-xs">
                              تسري أحكام هذه الاتفاقية لمدة <strong>{ndaData.durationYears} سنوات</strong> ابتداءً من تاريخ توقيعها. في حال خرق أي من بنود السرية، يلتزم الطرف المخالف بأداء تعويض جزافي قدره <strong className="text-rose-600 font-mono">{ndaData.penaltyClauseAmountMad.toLocaleString()} درهم مغربي</strong>، دون الإخلال بحق الطرف المتضرر في المطالبة بالتعويض الكامل عن كافة الأضرار التجارية والمادية.
                            </p>
                          </div>

                          {/* Signatures */}
                          <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
                            <div className="border border-slate-300 rounded-xl p-4 space-y-10 min-h-[110px]">
                              <span className="font-bold block text-slate-900">عن الطرف المانح:</span>
                              <span className="text-[10px] text-slate-400 block">"Lu et approuvé"</span>
                            </div>

                            <div className="border border-slate-300 rounded-xl p-4 space-y-10 min-h-[110px]">
                              <span className="font-bold block text-slate-900">عن الطرف المستلم:</span>
                              <span className="text-[10px] text-slate-400 block">"Lu et approuvé"</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 3. DOCUMENT FOOTER (OFFICIAL CONTACT & CREDENTIALS) */}
                      <div className="border-t-2 border-slate-200 pt-4 mt-8 flex items-center justify-between text-[11px] text-slate-600">
                        <div>
                          📱 الهاتف: <span className="font-bold text-slate-900">+212 661 862 506</span>
                        </div>
                        <div>
                          📸 إنستغرام: <span className="font-bold text-orange-600">@iki_startup</span>
                        </div>
                        <div>
                          الصفحة: <span className="font-bold">1 / 1</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
