import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas-pro';
import { Language } from '../types';

export interface GuideRecipientInfo {
  name: string;
  email: string;
  phone?: string;
  projectName?: string;
}

/**
 * Generate a comprehensive, 5-page official Startup Guide PDF for IKI STARTUP
 */
export const generateStartupGuide5PagesPdf = async (
  recipient: GuideRecipientInfo,
  language: Language = 'ar'
): Promise<boolean> => {
  const isArabic = language === 'ar';
  const recipientName = recipient.name || (isArabic ? 'رائد الأعمال المغربي' : 'Porteur de Projet');
  const projectName = recipient.projectName || (isArabic ? 'مشروعك الريادي 2026' : 'Votre Projet Startup');

  // Create temporary container for 5 separate A4 pages
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.right = '200%';
  container.style.bottom = '200%';
  container.style.width = '794px'; // 210mm at 96 DPI
  container.style.background = '#ffffff';
  container.style.zIndex = '-9999';
  container.style.fontFamily = "'Cairo', 'Segoe UI', Arial, sans-serif";
  container.style.direction = isArabic ? 'rtl' : 'ltr';
  container.style.color = '#0f172a';
  document.body.appendChild(container);

  // Styling shared across all pages
  const basePageStyle = `
    width: 794px;
    height: 1123px; /* A4 aspect ratio 1:1.414 */
    max-height: 1123px;
    padding: 38px 42px;
    box-sizing: border-box;
    position: relative;
    background: #ffffff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
  `;

  const headerHtml = (pageNumber: number, title: string) => `
    <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #ea580c; padding-bottom: 12px; margin-bottom: 16px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="background: #0f172a; color: #ffffff; padding: 4px 10px; border-radius: 8px; font-weight: 900; font-size: 13px; letter-spacing: 0.5px;">
          IKI STARTUP
        </div>
        <span style="font-size: 11px; color: #ea580c; font-weight: 800;">
          ${isArabic ? 'دليل إطلاق الشركات الناشئة بالمغرب 2026' : 'Guide Officiel de Création de Startup'}
        </span>
      </div>
      <div style="text-align: ${isArabic ? 'left' : 'right'};">
        <span style="font-size: 11px; font-weight: 700; color: #475569;">${title}</span>
        <span style="display: inline-block; margin-left: 8px; margin-right: 8px; background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 12px;">
          ${pageNumber} / 5
        </span>
      </div>
    </div>
  `;

  const footerHtml = (pageNumber: number) => `
    <div style="border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 14px; display: flex; align-items: center; justify-content: space-between; font-size: 10px; color: #64748b;">
      <div>
        <strong style="color: #0f172a;">IKI STARTUP</strong> • ${isArabic ? 'المنصة المغربية لمواكبة وتسريع المقاولات' : 'Accélérateur & Incubateur Startup Maroc'}
      </div>
      <div>
        🌐 ikistartup.ma | 📱 +212 661 862 506 | ✉️ ikipas@outlook.com
      </div>
      <div style="font-weight: 800; color: #ea580c;">
        ${isArabic ? `صفحة ${pageNumber} من 5` : `Page ${pageNumber} sur 5`}
      </div>
    </div>
  `;

  // PAGE 1: COVER & ROADMAP (Auto-entrepreneur vs SARL/SARL-AU)
  const page1Html = `
    <div id="guide-page-1" style="${basePageStyle}; background: linear-gradient(135deg, #090d16 0%, #0f172a 60%, #1e1b4b 100%); color: #ffffff;">
      <!-- Cover Top Glow & Brand -->
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid rgba(249, 115, 22, 0.4); padding-bottom: 16px; margin-bottom: 24px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 38px; height: 38px; border-radius: 10px; background: #ea580c; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 20px; color: #ffffff;">
              🚀
            </div>
            <div>
              <div style="font-size: 22px; font-weight: 900; letter-spacing: 1px; color: #ffffff;">IKI STARTUP</div>
              <div style="font-size: 10px; color: #fb923c; font-weight: 700;">ACCELERATION & BUSINESS EMPOWERMENT</div>
            </div>
          </div>
          <span style="background: rgba(234, 88, 12, 0.2); color: #fb923c; border: 1px solid rgba(234, 88, 12, 0.4); padding: 4px 14px; border-radius: 20px; font-size: 11px; font-weight: 800;">
            إصدار رسمي معتمد 2026
          </span>
        </div>

        <div style="background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 18px 22px; margin-bottom: 20px;">
          <span style="color: #fb923c; font-size: 11px; font-weight: 800; text-transform: uppercase;">
            ${isArabic ? 'تقرير مخصص ومعد خصيصاً لـ:' : 'Rapport Préparé Spécialement Pour :'}
          </span>
          <h1 style="font-size: 22px; font-weight: 900; margin: 4px 0 6px 0; color: #ffffff;">
            ${recipientName}
          </h1>
          <p style="font-size: 11px; color: #94a3b8; margin: 0;">
            ${isArabic ? `المشروع: ${projectName} • المرجع الإداري: IKI-STP-${new Date().getFullYear()}` : `Projet: ${projectName}`}
          </p>
        </div>

        <h2 style="font-size: 16px; font-weight: 900; color: #fb923c; margin-bottom: 8px;">
          ${isArabic ? '📌 المرحلة 1: المقارنة القانونية والضريبية (Auto-Entrepreneur vs SARL / SARL-AU)' : 'Phase 1: Statuts Juridiques & Fiscalité'}
        </h2>
        
        <!-- Comparative Table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 11px; background: rgba(15, 23, 42, 0.8); border-radius: 10px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.15);">
          <thead>
            <tr style="background: rgba(234, 88, 12, 0.85); color: #ffffff;">
              <th style="padding: 7px 10px; text-align: right; border-bottom: 1px solid rgba(255, 255, 255, 0.2);">المعيار والمقارنة</th>
              <th style="padding: 7px 10px; text-align: right; border-bottom: 1px solid rgba(255, 255, 255, 0.2);">المقاول الذاتي (Auto-Entrepreneur)</th>
              <th style="padding: 7px 10px; text-align: right; border-bottom: 1px solid rgba(255, 255, 255, 0.2);">شركة SARL / SARL-AU</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
              <td style="padding: 6px 10px; font-weight: 700; color: #fb923c;">المسؤولية القانونية</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">غير محدودة (ترتبط بالذمة المالية الشخصية)</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">محدودة بقدر الحصص في رأس المال</td>
            </tr>
            <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08); background: rgba(255, 255, 255, 0.02);">
              <td style="padding: 6px 10px; font-weight: 700; color: #fb923c;">سقف رقم المعاملات</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">200,000 درهم (خدمات) / 500,000 درهم (تجارة)</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">غير محدد (مفتوح للتوسع والتمويل)</td>
            </tr>
            <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
              <td style="padding: 6px 10px; font-weight: 700; color: #fb923c;">الضريبة المطبقة</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">0.5% (تجارة وصناعة) - 1% (خدمات)</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">الضريبة على الشركات (IS 10% - 20%) + TVA</td>
            </tr>
            <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08); background: rgba(255, 255, 255, 0.02);">
              <td style="padding: 6px 10px; font-weight: 700; color: #fb923c;">التغطية الصحية (CNSS)</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">AMO إجباري بمساهمة شهرية ميسرة</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">نظام الأجراء أو المسير غير الأجير</td>
            </tr>
            <tr>
              <td style="padding: 6px 10px; font-weight: 700; color: #fb923c;">تكلفة وسرعة التأسيس</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">مجاني وسريع عبر منصة rna.ma</td>
              <td style="padding: 6px 10px; color: #e2e8f0;">حوالي 2,500 - 4,500 درهم (CRI & OMPIC)</td>
            </tr>
          </tbody>
        </table>

        <!-- 6 Steps to Incorporate -->
        <div style="background: rgba(234, 88, 12, 0.1); border: 1px solid rgba(234, 88, 12, 0.3); border-radius: 12px; padding: 12px 16px;">
          <div style="font-weight: 800; font-size: 12px; color: #fb923c; margin-bottom: 6px;">
            🚀 الخطوات الست لتأسيس شركة SARL بالمغرب عبر المراكز الجهوية للاستثمار (CRI):
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 10.5px; color: #cbd5e1;">
            <div>1. استخراج الشهادة السلبية (Certificat Négatif) من OMPIC.</div>
            <div>2. صياغة القانون الأساسي للشركة (Statuts Juridiques).</div>
            <div>3. إيداع رأس المال أو إثبات المقر الاجتماعي (Contrat de Bail / Domiciliation).</div>
            <div>4. إيداع الملف بالمركز الجهوي للاستثمار واستخراج السجل التجاري (RC).</div>
            <div>5. الحصول على التعريف الضريبي (IF) ورقم المعرف الموحد (ICE).</div>
            <div>6. النشر بالجريدة الرسمية وجريدة الإعلانات القانونية (JAL).</div>
          </div>
        </div>
      </div>

      <div style="border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 10px; display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8;">
        <div>IKI STARTUP Advisory Group • الدار البيضاء، المغرب</div>
        <div>📱 +212 661 862 506 | contact@ikistartup.ma</div>
        <div style="color: #fb923c; font-weight: 800;">الصفحة 1 من 5</div>
      </div>
    </div>
  `;

  // PAGE 2: VALIDATION & BRAND PROTECTION (Name Checking & OMPIC)
  const page2Html = `
    <div id="guide-page-2" style="${basePageStyle};">
      <div>
        ${headerHtml(2, isArabic ? 'حماية العلامة التجارية والتحقق من الاسم' : 'Validation & Protection Marque OMPIC')}

        <div style="background: #fff7ed; border-right: 4px solid #ea580c; padding: 14px 18px; border-radius: 10px; margin-bottom: 16px;">
          <h3 style="font-size: 14px; font-weight: 900; color: #9a3412; margin-bottom: 4px;">
            🛡️ حماية الهوية التجارية: الأصول الرقمية والقانونية لشركتك الناشئة
          </h3>
          <p style="font-size: 11px; color: #7c2d12; margin: 0; line-height: 1.6;">
            أكثر من 40% من الشركات الناشئة تضطر لتغيير اسمها بعد الإطلاق بسبب نزاعات قانونية أو حجز مسبق للنطاقات. اتباع هذا المنهج يحميك تماماً.
          </p>
        </div>

        <!-- 3 Pillars of Name Protection -->
        <div style="display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 16px;">
          <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; background: #f8fafc;">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 4px;">
              <span style="background: #ea580c; color: #fff; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px;">1</span>
              فحص التوفر الرقمي والنطاقات (.ma و .com وحسابات التواصل)
            </div>
            <p style="font-size: 11px; color: #475569; margin: 0; line-height: 1.5;">
              استخدم أداة <strong>IKI STARTUP Name Checker</strong> للتحقق الفوري من نطاق المغرب (.ma) والنطاق العالمي (.com) ومعرفات Instagram و TikTok الرسمية قبل حجز أي اسم تجاري لتفادي تكاليف إعادة التسمية لاحقاً.
            </p>
          </div>

          <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; background: #f8fafc;">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 4px;">
              <span style="background: #ea580c; color: #fff; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px;">2</span>
              بحث السوابق بالمكتب المغربي للملكية الصناعية OMPIC (Recherche d'antériorité)
            </div>
            <p style="font-size: 11px; color: #475569; margin: 0; line-height: 1.5;">
              إجراء بحث دقيق على مستوى قاعدة بيانات OMPIC للتأكد من عدم وجود علامة مسجلة مطابقة أو مشابهة صوتياً وبصرياً في فئات تصنيف نيس (Classification de Nice) ذات الصلة بنشاطك.
            </p>
          </div>

          <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; background: #f8fafc;">
            <div style="display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 4px;">
              <span style="background: #ea580c; color: #fff; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px;">3</span>
              إيداع وتسجيل العلامة رسمياً (Dépôt de Marque Officiel)
            </div>
            <p style="font-size: 11px; color: #475569; margin: 0; line-height: 1.5;">
              إيداع ملف العلامة التجارية (الشعار والاسم) لـ 3 فئات برسم قانوني يبلغ حوالي 1,500 درهم مغربي، يمنحك حق الملكية الحصري بالمملكة المغربية لمدة 10 سنوات قابلة للتجديد مع حق منع أي مقلد.
            </p>
          </div>
        </div>

        <!-- Pro Checklist Box -->
        <div style="background: #0f172a; color: #f8fafc; border-radius: 12px; padding: 14px 18px;">
          <div style="font-weight: 800; font-size: 12px; color: #fb923c; margin-bottom: 8px;">
            ✅ قائمة التحقق السريعة قبل إطلاق الهوية البصرية:
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 10.5px; color: #cbd5e1;">
            <div>☑️ الاسم لا يتعارض مع أي علامة مشهورة مسجلة.</div>
            <div>☑️ النطاق .ma محجوز باسمك الشخصي أو شركتك.</div>
            <div>☑️ الاسم سهل النطق بالدارجة المغربية والفرنسية.</div>
            <div>☑️ الشعار مصمم بصيغة Vector عالية الدقة (SVG).</div>
            <div>☑️ توقيع اتفاقيات عدم الإفشاء (NDA) مع المستقلين.</div>
            <div>☑️ حفظ ملفات الهوية البصرية على سحابة آمنة.</div>
          </div>
        </div>
      </div>

      ${footerHtml(2)}
    </div>
  `;

  // PAGE 3: LEAN CANVAS FRAMEWORK & TECH STATS
  const page3Html = `
    <div id="guide-page-3" style="${basePageStyle};">
      <div>
        ${headerHtml(3, isArabic ? 'بناء نموذج العمل التجاري Lean Canvas' : 'Lean Canvas & Tech Startup Metrics')}

        <div style="text-align: center; margin-bottom: 12px;">
          <h2 style="font-size: 15px; font-weight: 900; color: #0f172a; margin-bottom: 2px;">
            ${isArabic ? 'مخطط نموذج العمل السريع (Lean Canvas) - النموذج المغربي المعتمد' : 'Lean Canvas Business Model Framework'}
          </h2>
          <p style="font-size: 11px; color: #64748b;">
            ${isArabic ? '9 خانات استراتيجية تلخص جوهر مشروعك الناشئ وتحدد مسار الربحية وقابلية التوسع' : '9 core building blocks to validate your value proposition'}
          </p>
        </div>

        <!-- 9-Boxes Lean Canvas Grid -->
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 12px; font-size: 10px;">
          <!-- 1. Problem -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #ea580c; display: block; margin-bottom: 3px;">1. المشكلة (Problem)</strong>
            <p style="margin: 0; color: #334155; line-height: 1.4;">أهم 3 مشاكل حقيقية يواجهها الزبون بالمغرب ويبحث عن حل سريع لها.</p>
          </div>

          <!-- 4. Solution -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #ea580c; display: block; margin-bottom: 3px;">4. الحل (Solution)</strong>
            <p style="margin: 0; color: #334155; line-height: 1.4;">مواصفات النسخة التجريبية الأولية (MVP) التي تعالج المشاكل مباشرة.</p>
          </div>

          <!-- 3. UVP -->
          <div style="background: #fff7ed; border: 1px solid #fdba74; border-radius: 8px; padding: 8px;">
            <strong style="color: #c2410c; display: block; margin-bottom: 3px;">3. القيمة الفريدة (UVP)</strong>
            <p style="margin: 0; color: #7c2d12; line-height: 1.4;">جملة واحدة واضحة تشرح لماذا منتجك هو الأفضل والأكثر ملاءمة.</p>
          </div>

          <!-- 9. Unfair Advantage -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #ea580c; display: block; margin-bottom: 3px;">9. الميزة الحصرية</strong>
            <p style="margin: 0; color: #334155; line-height: 1.4;">نقطة قوة لا يمكن للمنافسين شراؤها أو نسخها بسهولة (علاقات، خوارزميات).</p>
          </div>

          <!-- 2. Customer Segments -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #ea580c; display: block; margin-bottom: 3px;">2. شريحة العملاء</strong>
            <p style="margin: 0; color: #334155; line-height: 1.4;">المتبنون الأوائل (Early Adopters) المستعدون لتجربة الحل ودفع المقابل.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 12px; font-size: 10px;">
          <!-- 8. Key Metrics -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #0f172a; display: block; margin-bottom: 3px;">8. المؤشرات الرئيسية (Key Metrics)</strong>
            <p style="margin: 0; color: #475569;">معدل التحويل (CR)، تكلفة اكتساب العميل (CAC)، القيمة الدائمة للعميل (LTV).</p>
          </div>

          <!-- 5. Channels -->
          <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px;">
            <strong style="color: #0f172a; display: block; margin-bottom: 3px;">5. قنوات التوزيع (Channels)</strong>
            <p style="margin: 0; color: #475569;">إعلانات Meta & TikTok، رسائل WhatsApp، التوصيات الشفهية، والمبيعات المباشرة.</p>
          </div>

          <!-- Growth Factor -->
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 8px;">
            <strong style="color: #166534; display: block; margin-bottom: 3px;">⚡ معامل النمو بالمغرب 2026</strong>
            <p style="margin: 0; color: #14532d;">ارتفاع الدفع الإلكتروني بنسبة 35% وزيادة تبني الخدمات الرقمية للمقاولات.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; font-size: 10px;">
          <!-- 7. Cost Structure -->
          <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 10px;">
            <strong style="color: #991b1b; display: block; margin-bottom: 3px;">7. هيكل التكاليف (Cost Structure)</strong>
            <p style="margin: 0; color: #7f1d1d; line-height: 1.4;">مصاريف الاستضافة والسيرفرات، الإعلانات الممولة، مصاريف الشحن، ورسوم المعاملات البنكية CMI.</p>
          </div>

          <!-- 6. Revenue Streams -->
          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 10px;">
            <strong style="color: #1e40af; display: block; margin-bottom: 3px;">6. مصادر الدخل (Revenue Streams)</strong>
            <p style="margin: 0; color: #1e3a8a; line-height: 1.4;">الاشتراكات الشهرية (SaaS)، عمولات الصفقات، المبيعات المباشرة، وحزم الاستشارات المتقدمة.</p>
          </div>
        </div>

        <!-- 2026 Market Stats -->
        <div style="background: #0f172a; color: #ffffff; border-radius: 12px; padding: 12px 16px; display: flex; justify-content: space-around; text-align: center;">
          <div>
            <div style="font-size: 18px; font-weight: 900; color: #fb923c;">+30M</div>
            <div style="font-size: 9.5px; color: #94a3b8;">مستخدمي الإنترنت بالمغرب</div>
          </div>
          <div style="border-left: 1px solid rgba(255,255,255,0.1); border-right: 1px solid rgba(255,255,255,0.1); padding: 0 16px;">
            <div style="font-size: 18px; font-weight: 900; color: #fb923c;">+85%</div>
            <div style="font-size: 9.5px; color: #94a3b8;">تفضيل تواصل WhatsApp</div>
          </div>
          <div>
            <div style="font-size: 18px; font-weight: 900; color: #fb923c;">100,000 DH</div>
            <div style="font-size: 9.5px; color: #94a3b8;">منح Innov Idea للمشاريع</div>
          </div>
        </div>
      </div>

      ${footerHtml(3)}
    </div>
  `;

  // PAGE 4: MARKETING & FIRST 100 CUSTOMERS ACQUISITION
  const page4Html = `
    <div id="guide-page-4" style="${basePageStyle};">
      <div>
        ${headerHtml(4, isArabic ? 'استراتيجية اكتساب أول 100 عميل دافع' : 'Acquisition Strategy: First 100 Customers')}

        <div style="background: #f8fafc; border-right: 4px solid #ea580c; padding: 12px 16px; border-radius: 10px; margin-bottom: 14px;">
          <h3 style="font-size: 13.5px; font-weight: 900; color: #0f172a; margin-bottom: 3px;">
            🎯 استراتيجية النمو التسويقي منخفض التكلفة وعالي العائد (Growth Marketing)
          </h3>
          <p style="font-size: 11px; color: #475569; margin: 0;">
            خطة عملية مبنية على أرقام السوق المغربي لتحويل الزوار إلى عملاء دافعين دون إهدار الميزانية.
          </p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px;">
          <!-- Channel 1 -->
          <div style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #ffffff;">
            <div style="font-weight: 800; font-size: 11.5px; color: #ea580c; margin-bottom: 4px;">
              📱 1. إعلانات Meta Ads الموجهة إلى WhatsApp
            </div>
            <p style="font-size: 10.5px; color: #334155; margin: 0; line-height: 1.5;">
              أعلى معدل تحويل بالمغرب يتحقق عبر إعلانات فيديو قصيرة (Reels) تتضمن زر مراسلة WhatsApp Business مباشر، بمتوسط تكلفة نقرة (CPC) يتراوح بين 0.60 و 1.40 درهم مغربي.
            </p>
          </div>

          <!-- Channel 2 -->
          <div style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #ffffff;">
            <div style="font-weight: 800; font-size: 11.5px; color: #ea580c; margin-bottom: 4px;">
              🎬 2. الترويج التفاعلي على TikTok Ads
            </div>
            <p style="font-size: 10.5px; color: #334155; margin: 0; line-height: 1.5;">
              ممتاز للتجارة الإلكترونية والمنتجات الاستهلاكية. اعتمد على صانعي المحتوى المحليين (UGC) بالدارجة المغربية بأسلوب سردي غير ترويجي مباشر لتحقيق وصول واسع بتكلفة ظهور منخفضة.
            </p>
          </div>

          <!-- Channel 3 -->
          <div style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #ffffff;">
            <div style="font-weight: 800; font-size: 11.5px; color: #ea580c; margin-bottom: 4px;">
              💼 3. الاستهداف المهني B2B عبر LinkedIn
            </div>
            <p style="font-size: 10.5px; color: #334155; margin: 0; line-height: 1.5;">
              للمشاريع الموجهة للشركات: حدد 50 مسيراً تنفيذياً بالمغرب وأرسل رسائل مخصصة تقدم تدقيقاً مجانياً (Free Audit) أو نموذج تجريبي لحل مشاكلهم اليومية.
            </p>
          </div>

          <!-- Channel 4 -->
          <div style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #ffffff;">
            <div style="font-weight: 800; font-size: 11.5px; color: #ea580c; margin-bottom: 4px;">
              🤝 4. عرض الإطلاق غير القابل للرفض
            </div>
            <p style="font-size: 10.5px; color: #334155; margin: 0; line-height: 1.5;">
              قدم خصماً خاصاً أو فترة تجريبية مجانية مشروطة بتقديم تقييم ومراجعة مصورة تثبت مصداقية مشروعك وتجلب عملاء جدد عن طريق التوصية الشفهية.
            </p>
          </div>
        </div>

        <!-- Conversion Funnel Diagram -->
        <div style="background: #0f172a; color: #ffffff; border-radius: 12px; padding: 14px 18px;">
          <div style="font-weight: 800; font-size: 11.5px; color: #fb923c; margin-bottom: 6px;">
            🔄 مسار التحويل السريع الموصى به (Funnel):
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; text-align: center; font-size: 10px; color: #e2e8f0;">
            <div style="background: rgba(255,255,255,0.1); padding: 6px 10px; border-radius: 8px; flex: 1;">إعلان فيديو جذاب (Hook)</div>
            <div style="padding: 0 4px; color: #fb923c; font-weight: bold;">➔</div>
            <div style="background: rgba(255,255,255,0.1); padding: 6px 10px; border-radius: 8px; flex: 1;">محادثة WhatsApp آلية</div>
            <div style="padding: 0 4px; color: #fb923c; font-weight: bold;">➔</div>
            <div style="background: rgba(255,255,255,0.1); padding: 6px 10px; border-radius: 8px; flex: 1;">تأكيد الطلب ودفع العربون</div>
            <div style="padding: 0 4px; color: #fb923c; font-weight: bold;">➔</div>
            <div style="background: rgba(234,88,12,0.6); padding: 6px 10px; border-radius: 8px; flex: 1; font-weight: bold;">خدمة ممتازة + طلب توصية</div>
          </div>
        </div>
      </div>

      ${footerHtml(4)}
    </div>
  `;

  // PAGE 5: TECH TOOLS, CHECKLIST & CONSULTATION HOTLINE
  const page5Html = `
    <div id="guide-page-5" style="${basePageStyle}; background: #ffffff;">
      <div>
        ${headerHtml(5, isArabic ? 'الأدوات التقنية، المستندات، وقنوات التواصل' : 'Tech Stack, Documents & Advisory Contacts')}

        <!-- Recommended Tech Stack in Morocco -->
        <div style="margin-bottom: 14px;">
          <h3 style="font-size: 13.5px; font-weight: 900; color: #0f172a; margin-bottom: 8px;">
            🛠️ الحزمة البرمجية والتقنية الموصى بها لإطلاق موقعك وتطبيقك:
          </h3>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; font-size: 10.5px;">
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px; background: #f8fafc;">
              <strong style="color: #ea580c; display: block;">الاستضافة والنطاق</strong>
              <span>Hostinger Maroc / Vercel</span>
              <span style="display: block; color: #64748b; font-size: 9.5px;">نطاق .ma سريع ومحمي</span>
            </div>
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px; background: #f8fafc;">
              <strong style="color: #ea580c; display: block;">الدفع الإلكتروني</strong>
              <span>CMI / Payzone / AmanPay</span>
              <span style="display: block; color: #64748b; font-size: 9.5px;">قبول البطاقات المغربية والدولية</span>
            </div>
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px; background: #f8fafc;">
              <strong style="color: #ea580c; display: block;">الشحن والتوصيل</strong>
              <span>Amana / Cathedis / Sendit</span>
              <span style="display: block; color: #64748b; font-size: 9.5px;">الدفع عند الاستلام COD السريع</span>
            </div>
          </div>
        </div>

        <!-- Launch Checklist -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; margin-bottom: 14px;">
          <div style="font-weight: 900; font-size: 12px; color: #0f172a; margin-bottom: 6px;">
            📋 قائمة الوثائق الأساسية الجاهزة للتحميل عبر منصة IKI STARTUP:
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 10.5px; color: #334155;">
            <div>📄 <strong>عقد تقديم الخدمات:</strong> يحدد النطاق والأتعاب وجدولة 30/40/30.</div>
            <div>📄 <strong>اتفاقية عدم الإفشاء (NDA):</strong> غرامة 50,000 DH لحماية الكود والأفكار.</div>
            <div>📄 <strong>نموذج Devis & Facture:</strong> فاتورة رسمية مع تفاصيل الحساب البنكي.</div>
            <div>📄 <strong>قالب دراسة الجدوى المالية:</strong> موازنة التدفقات ومصاريف الإطلاق.</div>
          </div>
        </div>

        <!-- DIRECT ADVISORY CONTACT BOX -->
        <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #ffffff; border-radius: 14px; padding: 16px 20px; border: 2px solid #ea580c;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 8px;">
            <div>
              <h4 style="font-size: 14px; font-weight: 900; color: #fb923c; margin: 0;">
                هل ترغب في مرافقة مخصصة لمشروعك من الفكرة حتى التأسيس؟
              </h4>
              <span style="font-size: 10.5px; color: #94a3b8;">
                تواصل مباشرة مع المستشار المسؤول في منصة IKI STARTUP:
              </span>
            </div>
            <span style="background: #ea580c; color: #ffffff; padding: 3px 10px; border-radius: 20px; font-size: 10px; font-weight: 900;">
              استشارة مباشرة
            </span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; font-size: 10.5px;">
            <div style="background: rgba(255,255,255,0.05); padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
              <div style="font-weight: 800; color: #ffffff;">⚖️ المستشار سمير</div>
              <div style="color: #fb923c; font-size: 9.5px;">التأسيس القانوني والمواكبة</div>
              <div style="color: #cbd5e1; font-weight: bold; margin-top: 2px;">+212 661 862 506</div>
            </div>

            <div style="background: rgba(255,255,255,0.05); padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
              <div style="font-weight: 800; color: #ffffff;">💻 المستشار المهدي</div>
              <div style="color: #fb923c; font-size: 9.5px;">التطوير البرمجي والمنصات</div>
              <div style="color: #cbd5e1; font-weight: bold; margin-top: 2px;">+212 700 635 666</div>
            </div>

            <div style="background: rgba(255,255,255,0.05); padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
              <div style="font-weight: 800; color: #ffffff;">📈 المستشار سعد</div>
              <div style="color: #fb923c; font-size: 9.5px;">التسويق الرقمي ونمو المبيعات</div>
              <div style="color: #cbd5e1; font-weight: bold; margin-top: 2px;">+212 780 461 374</div>
            </div>
          </div>

          <div style="margin-top: 10px; text-align: center; font-size: 10px; color: #94a3b8;">
            ✉️ البريد الإلكتروني: <strong style="color: #ffffff;">ikipas@outlook.com</strong> &nbsp;•&nbsp; 🌐 المنصة: <strong style="color: #fb923c;">ikistartup.ma</strong> &nbsp;•&nbsp; 📸 إنستغرام: <strong style="color: #ffffff;">@iki_startup</strong>
          </div>
        </div>
      </div>

      ${footerHtml(5)}
    </div>
  `;

  // Append all 5 pages
  container.innerHTML = page1Html + page2Html + page3Html + page4Html + page5Html;

  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const pageIds = ['guide-page-1', 'guide-page-2', 'guide-page-3', 'guide-page-4', 'guide-page-5'];

    for (let i = 0; i < pageIds.length; i++) {
      const pageEl = document.getElementById(pageIds[i]);
      if (!pageEl) continue;

      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: i === 0 ? '#090d16' : '#ffffff',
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

      if (i > 0) {
        pdf.addPage();
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    }

    const cleanName = (recipient.name || 'Startup_Guide').replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, '_');
    pdf.save(`IKI_Startup_Guide_5Pages_${cleanName}_2026.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating 5-page Guide PDF:', error);
    return false;
  } finally {
    if (document.body.contains(container)) {
      document.body.removeChild(container);
    }
  }
};
