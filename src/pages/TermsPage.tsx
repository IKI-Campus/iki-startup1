import React from 'react';
import { Language } from '../types';
import { ShieldCheck, Lock, FileText } from 'lucide-react';

interface TermsPageProps {
  language: Language;
}

export const TermsPage: React.FC<TermsPageProps> = ({ language }) => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>
            {language === 'ar' ? 'سياسة الخصوصية والشروط والأحكام' : language === 'fr' ? 'Politique de Confidentialité & Conditions' : 'Privacy Policy & Terms of Service'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-['Cairo']">
          {language === 'ar' ? 'الشروط والأحكام وحماية البيانات' : language === 'fr' ? 'Conditions Générales & Protection des Données' : 'Terms of Service & Data Protection'}
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'ar' ? 'آخر تحديث: أغسطس 2026' : language === 'fr' ? 'Dernière mise à jour: Août 2026' : 'Last updated: August 2026'}
        </p>
      </div>

      <div className="glass-card rounded-3xl p-8 space-y-8 text-slate-300 text-sm leading-relaxed border border-slate-800">
        <section className="space-y-3">
          <h3 className="text-lg font-bold text-white font-['Cairo'] flex items-center gap-2">
            <Lock className="w-5 h-5 text-orange-400" />
            <span>
              {language === 'ar' ? '1. حماية بيانات رواد الأعمال السرية' : language === 'fr' ? '1. Protection des Données Confidentielles' : '1. Confidential Entrepreneur Data Protection'}
            </span>
          </h3>
          <p>
            {language === 'ar'
              ? 'تلتزم منصة IKI STARTUP بحماية كافة بيانات مشاريع وأفكار عملائها السرية. لا يتم مشاركة أي معلومات أو تفاصيل تقنية أو تسويقية خاصة بمشروعك مع أي طرف ثالث خارج إطار التوثيق الرسمي.'
              : language === 'fr'
              ? 'La plateforme IKI STARTUP s engage à protéger toutes les données confidentielles de ses clients. Aucune information technique ou stratégique n est partagée avec des tiers.'
              : 'IKI STARTUP is committed to protecting all confidential project and business idea data. No technical or marketing details are shared with third parties.'}
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-lg font-bold text-white font-['Cairo'] flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>
              {language === 'ar' ? '2. خدمات توثيق وحجز النطاقات والعلامات' : language === 'fr' ? '2. Réservation de Noms & Marques' : '2. Domain & Trademark Reservation Services'}
            </span>
          </h3>
          <p>
            {language === 'ar'
              ? 'يتم تسجيل النطاقات (.ma / .com) والعلامات التجارية فور تأكيد الطلب باسم ومصلحة رائد الأعمال بصفته المالك الحقيقي والتنفيذي للعلامة.'
              : language === 'fr'
              ? 'Les domaines (.ma / .com) et marques sont enregistrés immédiatement au nom de l entrepreneur en tant que propriétaire exclusif.'
              : 'Domains (.ma / .com) and trademarks are registered immediately in the name and benefit of the entrepreneur as the sole owner.'}
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-lg font-bold text-white font-['Cairo'] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>
              {language === 'ar' ? '3. التواصل والدعم الفني' : language === 'fr' ? '3. Communication & Support Technique' : '3. Communication & Technical Support'}
            </span>
          </h3>
          <p>
            {language === 'ar'
              ? 'تتوفر خدمة الدعم الفني والاستشاري عبر الهاتف والواتساب الرسمي (+212 661 862 506) والبريد الإلكتروني (ikipas@outlook.com) طيلة أيام الأسبوع من الاثنين إلى السبت.'
              : language === 'fr'
              ? 'Le support technique et le conseil sont disponibles via téléphone/WhatsApp (+212 661 862 506) et e-mail (ikipas@outlook.com) du lundi au samedi.'
              : 'Technical and advisory support is available via phone/WhatsApp (+212 661 862 506) and email (ikipas@outlook.com) Monday through Saturday.'}
          </p>
        </section>
      </div>
    </div>
  );
};
