import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas-pro';
import { Language } from '../types';

export interface ServiceContractData {
  contractNumber: string;
  date: string;
  // Prestataire
  providerName: string;
  providerType: 'Auto-Entrepreneur' | 'SARL' | 'SARL AU' | 'Société';
  providerIce: string;
  providerIf: string;
  providerAddress: string;
  providerPhone: string;
  providerEmail: string;
  // Client
  clientName: string;
  clientCompany: string;
  clientIce: string;
  clientCin: string;
  clientAddress: string;
  clientPhone: string;
  clientEmail: string;
  // Terms
  serviceObject: string;
  serviceDeliverables: string[];
  durationWeeks: number;
  startDate: string;
  deliveryDate: string;
  totalAmountMad: number;
  depositPercent: number; // 30%
  midPaymentPercent: number; // 40%
  finalPaymentPercent: number; // 30%
  warrantyDays: number; // 30 jours
  extraWorkTerms: string;
  intellectualPropertyClause: string;
  confidentialityClause: string;
  jurisdictionCity: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPriceHt: number;
}

export interface InvoiceData {
  documentType: 'DEVIS' | 'FACTURE';
  documentNumber: string;
  issueDate: string;
  dueDate: string;
  validityDays: number;
  // Issuer
  issuerName: string;
  issuerLegal: string;
  issuerIce: string;
  issuerIf: string;
  issuerRc: string;
  issuerAddress: string;
  issuerPhone: string;
  issuerEmail: string;
  bankDetailsNotice: string;
  // Client
  clientName: string;
  clientCompany: string;
  clientIce: string;
  clientAddress: string;
  clientPhone: string;
  // Items
  items: InvoiceItem[];
  tvaRate: number; // e.g. 0 or 20
  notes: string;
  paymentTerms: string;
}

export interface NdaData {
  agreementNumber: string;
  date: string;
  // Disclosing Party (Party A)
  partyAName: string;
  partyACompany: string;
  partyAIce: string;
  partyAAddress: string;
  partyARole: string;
  // Receiving Party (Party B)
  partyBName: string;
  partyBCompany: string;
  partyBIce: string;
  partyBCin: string;
  partyBProject: string;
  partyBAddress: string;
  partyBRole: string;
  // Terms
  projectScope: string;
  confidentialInfoScope: string[];
  durationYears: number;
  penaltyClauseAmountMad: number; // 50,000 MAD
  jurisdictionCity: string;
}

export const defaultContractData: ServiceContractData = {
  contractNumber: 'CONT-2026-001',
  date: new Date().toISOString().split('T')[0],
  providerName: 'منصة IKI STARTUP / المستشار القانوني المعتمد',
  providerType: 'Société',
  providerIce: '003291823000045',
  providerIf: '52918204',
  providerAddress: 'الدار البيضاء، شارع أنفا، المغرب',
  providerPhone: '+212 661 862 506',
  providerEmail: 'ikipas@outlook.com',
  clientName: '',
  clientCompany: '',
  clientIce: '',
  clientCin: '',
  clientAddress: 'المغرب',
  clientPhone: '',
  clientEmail: '',
  serviceObject: 'تصميم وتطوير المنصة الرقمية، تجهيز الهوية البصرية والعلامة التجارية، وإعداد استراتيجية إطلاق المشروع واكتساب الزبناء في السوق المغربي.',
  serviceDeliverables: [
    'تصميم شعار وهوية بصرية كاملة (Brand Identity & Guidelines)',
    'تطوير موقع متجاوب عالي السرعة متوافق مع محركات البحث SEO',
    'ربط أنظمة التتبع والإحصائيات وبوابات الدفع الإلكتروني بالمغرب',
    'إعداد خطة إطلاق الحملات الإعلانية الممولة (Meta & Google Ads)',
    'فترة دعم فني وتصحيح أعطال مجانية لمدة 30 يوماً بعد التسليم النهائي'
  ],
  durationWeeks: 4,
  startDate: new Date().toISOString().split('T')[0],
  deliveryDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  totalAmountMad: 6500,
  depositPercent: 30,
  midPaymentPercent: 40,
  finalPaymentPercent: 30,
  warrantyDays: 30,
  extraWorkTerms: 'أي تعديلات أو إضافات خارج نطاق العمل المحدد أعلاه تخضع لملحق عقد أو عرض سعر إضافي (Devis Avenant) يتم الاتفاق عليه مسبقاً.',
  intellectualPropertyClause: 'تنتقل كامل حقوق الملكية الفكرية والأكواد المصدرية والتصاميم للزبون بصفة نهائية وغير مشروطة فور سداد كامل مستحقات العقد (100%).',
  confidentialityClause: 'يلتزم الطرفان بالحفاظ التام على سرية كافة البيانات التقنية، الأكواد، الأفكار التجارية والمعلومات المالية المتبادلة طوال فترة العقد ولمدة 3 سنوات لاحقة.',
  jurisdictionCity: 'الدار البيضاء'
};

export const defaultInvoiceData: InvoiceData = {
  documentType: 'DEVIS',
  documentNumber: 'DEV-2026-089',
  issueDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  validityDays: 30,
  issuerName: 'منصة IKI STARTUP',
  issuerLegal: 'خدمات مرافقة وتطوير الشركات الناشئة والحلول الرقمية',
  issuerIce: '003291823000045',
  issuerIf: '52918204',
  issuerRc: '492810',
  issuerAddress: 'الدار البيضاء، أنفا، المغرب',
  issuerPhone: '+212 661 862 506',
  issuerEmail: 'ikipas@outlook.com',
  bankDetailsNotice: 'للحصول على بيانات الحساب البنكي المباشر (RIB) وإتمام عملية الدفع، يرجى التواصل مباشرة عبر الرقم: +212 661 862 506',
  clientName: '',
  clientCompany: '',
  clientIce: '',
  clientAddress: 'المغرب',
  clientPhone: '',
  items: [
    {
      id: '1',
      description: 'فحص وتدقيق اسم المشروع والعلامة التجارية والنطاقات (.ma / .com)',
      quantity: 1,
      unitPriceHt: 500
    },
    {
      id: '2',
      description: 'تصميم وتطوير موقع إلكتروني تعريفي متجاوب (Web Application / Landing Page)',
      quantity: 1,
      unitPriceHt: 3500
    },
    {
      id: '3',
      description: 'إعداد هوية بصرية كاملة (Logo, Color Palette, Typography, Business Cards)',
      quantity: 1,
      unitPriceHt: 1500
    },
    {
      id: '4',
      description: 'إعداد حملة تسويقية ممولة واستراتيجية جلب أول الزبائن (Setup Meta & Google Ads)',
      quantity: 1,
      unitPriceHt: 1500
    }
  ],
  tvaRate: 0, // Exonéré pour auto-entrepreneur ou 20% si SARL
  notes: 'صلاحية عرض السعر (Devis) محددة في 30 يوماً من تاريخ الإصدار. يتم البدء في التنفيذ فور توقيع العرض وتسديد الدفعة الأولى (30%).',
  paymentTerms: 'تحويل بنكي (Virement Bancaire) أو دفع إلكتروني آمن.'
};

export const defaultNdaData: NdaData = {
  agreementNumber: 'NDA-2026-042',
  date: new Date().toISOString().split('T')[0],
  partyAName: 'منصة IKI STARTUP للاحتضان والمواكبة',
  partyACompany: 'منصة IKI STARTUP',
  partyAIce: '003291823000045',
  partyAAddress: 'الدار البيضاء، المغرب',
  partyARole: 'الطرف المانح / المفصح (Disclosing Party)',
  partyBName: '',
  partyBCompany: '',
  partyBIce: '',
  partyBCin: '',
  partyBProject: '',
  partyBAddress: 'المغرب',
  partyBRole: 'الطرف المستلم / الشريك (Receiving Party)',
  projectScope: 'مشروع تطوير وإطلاق منصة تقنية مبتكرة ونموذج عمل رقمي مع دراسة الجدوى في السوق المغربي والإقليمي.',
  confidentialInfoScope: [
    'كافة الأفكار التجارية، نماذج العمل (Business Models)، ودراسات الجدوى وتحليلات السوق.',
    'الأكواد البرمجية، الخوارزميات، قواعد البيانات، والرسوم التخطيطية الهندسية للمنصة.',
    'البيانات المالية، خطط التسعير، توقعات التدفقات النقدية، وعروض المستثمرين (Pitch Decks).',
    'قوائم العملاء والموردين واستراتيجيات التسويق والحملات الإعلانية المخططة والأسرار المهنية.'
  ],
  durationYears: 3,
  penaltyClauseAmountMad: 50000,
  jurisdictionCity: 'الدار البيضاء'
};

/**
 * Generate and download Word Document (.docx / formatted XML doc)
 */
export const downloadWordDocument = (
  filename: string,
  title: string,
  htmlContent: string
) => {
  const headerHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' 
          xmlns:w='urn:schemas-microsoft-com:office:word' 
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>${title}</title>
      <style>
        @page Section1 {
          size: 595.3pt 841.9pt; /* A4 */
          margin: 42.5pt 42.5pt 42.5pt 42.5pt;
          mso-header-margin: 35.4pt;
          mso-footer-margin: 35.4pt;
        }
        div.Section1 { page: Section1; }
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          color: #1e293b;
          line-height: 1.6;
          font-size: 11pt;
        }
        h1, h2, h3 { color: #0f172a; }
        h1 { font-size: 16pt; color: #ea580c; border-bottom: 2pt solid #ea580c; padding-bottom: 4pt; }
        h2 { font-size: 13pt; color: #0f172a; margin-top: 14pt; }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10pt;
          margin-bottom: 10pt;
        }
        th, td {
          border: 1pt solid #cbd5e1;
          padding: 6pt 8pt;
          font-size: 10pt;
        }
        th {
          background-color: #0f172a;
          color: #ffffff;
          font-weight: bold;
        }
        .header-box {
          border-bottom: 2pt solid #ea580c;
          padding-bottom: 10pt;
          margin-bottom: 15pt;
        }
        .footer-box {
          border-top: 1pt solid #cbd5e1;
          padding-top: 8pt;
          margin-top: 25pt;
          font-size: 9pt;
          color: #64748b;
          text-align: center;
        }
        .highlight {
          background-color: #fff7ed;
          border-left: 3pt solid #ea580c;
          padding: 6pt;
          margin: 8pt 0;
        }
      </style>
    </head>
    <body>
      <div class="Section1">
        ${htmlContent}
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', headerHtml], {
    type: 'application/msword;charset=utf-8'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.doc') || filename.endsWith('.docx') ? filename : `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};

/**
 * Generate and download PDF from HTML container element
 */
export const downloadElementAsPdf = async (
  elementId: string,
  fileName: string
): Promise<boolean> => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Target element not found:', elementId);
    return false;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1000,
      onclone: (clonedDoc) => {
        const styleTags = clonedDoc.querySelectorAll('style');
        styleTags.forEach((styleTag) => {
          if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
            styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]+\)/g, '#f97316');
          }
        });
      }
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    // Handle multi-page if height exceeds single A4 page (297mm)
    const pageHeight = pdf.internal.pageSize.getHeight();
    let heightLeft = pdfHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 5) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  }
};
