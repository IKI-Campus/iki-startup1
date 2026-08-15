import ExcelJS from 'exceljs';
import pptxgen from 'pptxgenjs';
import fs from 'fs';
import path from 'path';

export async function generateExcelCashflow(filePath: string) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'IKI STARTUP';
  wb.lastModifiedBy = 'IKI STARTUP';
  wb.created = new Date();
  wb.modified = new Date();

  const ws = wb.addWorksheet('Plan de Trésorerie 2026', {
    views: [{ showGridLines: true }],
  });

  // Headers styling
  ws.columns = [
    { header: 'Catégorie / Mois', key: 'cat', width: 32 },
    { header: 'Mois 1 (MAD)', key: 'm1', width: 18 },
    { header: 'Mois 2 (MAD)', key: 'm2', width: 18 },
    { header: 'Mois 3 (MAD)', key: 'm3', width: 18 },
    { header: 'Mois 4 (MAD)', key: 'm4', width: 18 },
    { header: 'Mois 5 (MAD)', key: 'm5', width: 18 },
    { header: 'Mois 6 (MAD)', key: 'm6', width: 18 },
    { header: 'Total Semestre (MAD)', key: 'total', width: 22 },
  ];

  const headerRow = ws.getRow(1);
  headerRow.height = 30;
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF0F172A' },
    };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  const rows = [
    ['--- ENCAISSEMENTS (Recettes) ---', '', '', '', '', '', '', ''],
    ['Chiffre d\'Affaires Ventes / Abonnements', 25000, 35000, 50000, 70000, 95000, 130000, { formula: 'SUM(B3:G3)' }],
    ['Apports Fondateurs / Financement', 100000, 0, 0, 50000, 0, 0, { formula: 'SUM(B4:G4)' }],
    ['Subventions & Prêts d\'Honneur', 0, 50000, 0, 0, 0, 0, { formula: 'SUM(B5:G5)' }],
    ['TOTAL ENCAISSEMENTS', { formula: 'SUM(B3:B5)' }, { formula: 'SUM(C3:C5)' }, { formula: 'SUM(D3:D5)' }, { formula: 'SUM(E3:E5)' }, { formula: 'SUM(F3:F5)' }, { formula: 'SUM(G3:G5)' }, { formula: 'SUM(H3:H5)' }],
    ['', '', '', '', '', '', '', ''],
    ['--- DÉCAISSEMENTS (Dépenses) ---', '', '', '', '', '', '', ''],
    ['Salaires & Charges Sociales', 30000, 30000, 35000, 45000, 45000, 55000, { formula: 'SUM(B8:G8)' }],
    ['Marketing & Acquisition Digitale', 8000, 12000, 15000, 18000, 22000, 28000, { formula: 'SUM(B9:G9)' }],
    ['Frais Serveurs & Outils SaaS', 2500, 3000, 3500, 4000, 5000, 6000, { formula: 'SUM(B10:G10)' }],
    ['Loyer & Charges Bureau / Coworking', 5000, 5000, 5000, 5000, 5000, 5000, { formula: 'SUM(B11:G11)' }],
    ['Comptabilité & Frais Juridiques', 3000, 1500, 1500, 1500, 1500, 1500, { formula: 'SUM(B12:G12)' }],
    ['TOTAL DÉCAISSEMENTS', { formula: 'SUM(B8:B12)' }, { formula: 'SUM(C8:C12)' }, { formula: 'SUM(D8:D12)' }, { formula: 'SUM(E8:E12)' }, { formula: 'SUM(F8:F12)' }, { formula: 'SUM(G8:G12)' }, { formula: 'SUM(H8:H12)' }],
    ['', '', '', '', '', '', '', ''],
    ['FLUX NET DU MOIS (Cash-flow Net)', { formula: 'B6-B13' }, { formula: 'C6-C13' }, { formula: 'D6-D13' }, { formula: 'E6-E13' }, { formula: 'F6-F13' }, { formula: 'G6-G13' }, { formula: 'H6-H13' }],
    ['SOLDE DE TRÉSORERIE CUMULÉ (Fin de mois)', { formula: 'B15' }, { formula: 'B16+C15' }, { formula: 'C16+D15' }, { formula: 'D16+E15' }, { formula: 'E16+F15' }, { formula: 'F16+G15' }, { formula: 'G16' }],
  ];

  rows.forEach((r, idx) => {
    const row = ws.addRow(r);
    row.height = 24;
    const rowIdx = idx + 2;
    if (rowIdx === 2 || rowIdx === 8) {
      row.font = { bold: true, color: { argb: 'FFEA580C' } };
      row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
    } else if (rowIdx === 6 || rowIdx === 14) {
      row.font = { bold: true, color: { argb: 'FF0F172A' } };
      row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };
    } else if (rowIdx === 16) {
      row.font = { bold: true, color: { argb: 'FF047857' }, size: 11 };
      row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFECFDF5' } };
    } else if (rowIdx === 17) {
      row.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
      row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEA580C' } };
    }
  });

  await wb.xlsx.writeFile(filePath);
}

export async function generateExcelUnitEconomics(filePath: string) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'IKI STARTUP';
  wb.lastModifiedBy = 'IKI STARTUP';
  wb.created = new Date();
  wb.modified = new Date();

  const ws = wb.addWorksheet('Unit Economics & Pricing', {
    views: [{ showGridLines: true }],
  });

  ws.columns = [
    { header: 'Indicateur Économique (KPI)', key: 'kpi', width: 34 },
    { header: 'Formule / Définition', key: 'def', width: 32 },
    { header: 'Valeur de Base', key: 'val', width: 20 },
    { header: 'Objectif Cible', key: 'target', width: 20 },
    { header: 'Statut / Recommandation', key: 'status', width: 26 },
  ];

  const headerRow = ws.getRow(1);
  headerRow.height = 30;
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  const kpiData = [
    ['Coût d\'Acquisition Client (CAC)', 'Dépenses Marketing / Nouveaux Clients', '450 MAD', '250 MAD', 'Optimiser le canal SEO & Organique'],
    ['Valeur Vie Client (LTV)', 'Panier Moyen x Fréquence x Durée de Vie', '3,600 MAD', '5,000 MAD', 'Augmenter le panier via Up-sell'],
    ['Ratio LTV / CAC', 'LTV / CAC (Cible saine: > 3x)', '8.0x', '10.0x', 'Excellent modèle rentable (> 3x)'],
    ['Délai de Récupération du CAC (Payback)', 'CAC / Marge Brute Mensuelle', '2.2 Mois', '< 3 Mois', 'Très sain pour le BFR'],
    ['Taux d\'Attrition (Churn Mensuel)', 'Clients Perdus / Total Clients', '3.5%', '< 2.5%', 'Renforcer l\'Onboarding Client'],
    ['Marge Brute Globale (%)', '(Prix de Vente - Coûts Directs) / Prix', '78%', '85%', 'Marge SaaS / Digital Conforme'],
    ['Revenu Moyen par Utilisateur (ARPU)', 'CA Total / Nombre d\'Utilisateurs Actifs', '300 MAD / mois', '450 MAD / mois', 'Créer des plans Premium Entreprise'],
  ];

  kpiData.forEach((rowVals) => {
    const row = ws.addRow(rowVals);
    row.height = 24;
  });

  await wb.xlsx.writeFile(filePath);
}

export async function generatePptxPitchDeck(filePath: string) {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'IKI STARTUP';
  pptx.company = 'IKI STARTUP Maroc';
  pptx.title = 'Investor Pitch Deck Template 2026';

  // SLIDE 1: Cover
  const slide1 = pptx.addSlide();
  slide1.background = { color: '090D16' };
  slide1.addText('IKI STARTUP', {
    x: 1.0, y: 1.2, w: 11.3, h: 0.8,
    fontSize: 20, color: 'EA580C', bold: true,
  });
  slide1.addText('PITCH DECK INVESTISSEURS 2026', {
    x: 1.0, y: 2.2, w: 11.3, h: 1.4,
    fontSize: 38, color: 'FFFFFF', bold: true,
  });
  slide1.addText('Modèle de Présentation Stratégique pour Levée de Fonds & Partenariats au Maroc', {
    x: 1.0, y: 3.8, w: 11.3, h: 0.8,
    fontSize: 18, color: '94A3B8',
  });
  slide1.addText('Présenté par : [Nom du Fondateur] | Contact : [Email / Téléphone] | Date : 2026', {
    x: 1.0, y: 5.8, w: 11.3, h: 0.5,
    fontSize: 12, color: 'EA580C',
  });

  // SLIDE 2: Problem & Solution
  const slide2 = pptx.addSlide();
  slide2.background = { color: '0F172A' };
  slide2.addText('01 | LE PROBLÈME & LA SOLUTION', { x: 0.8, y: 0.6, w: 11.7, h: 0.6, fontSize: 24, color: 'EA580C', bold: true });
  slide2.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.5, w: 5.6, h: 4.8, fill: { color: '1E293B' }, line: { color: '334155' } });
  slide2.addText('🚨 Le Problème du Marché', { x: 1.1, y: 1.8, w: 5.0, h: 0.5, fontSize: 18, color: 'EF4444', bold: true });
  slide2.addText('• Perte de temps et inefficacité sur les processus actuels.\n• Coûts élevés des solutions traditionnelles inadaptées.\n• Absence de solutions digitales locales complètes au Maroc et en Afrique.', { x: 1.1, y: 2.5, w: 5.0, h: 3.2, fontSize: 14, color: 'E2E8F0' });

  slide2.addShape(pptx.ShapeType.rect, { x: 6.9, y: 1.5, w: 5.6, h: 4.8, fill: { color: '1E293B' }, line: { color: 'EA580C' } });
  slide2.addText('💡 Notre Solution Unique', { x: 7.2, y: 1.8, w: 5.0, h: 0.5, fontSize: 18, color: '10B981', bold: true });
  slide2.addText('• Plateforme tout-en-un automatisée et intuitive.\n• Réduction de 70% des délais et coûts opérationnels.\n• Conformité totale avec le marché marocain et paiement multicanal.', { x: 7.2, y: 2.5, w: 5.0, h: 3.2, fontSize: 14, color: 'E2E8F0' });

  // SLIDE 3: Market Size
  const slide3 = pptx.addSlide();
  slide3.background = { color: '090D16' };
  slide3.addText('02 | TAILLE DU MARCHÉ (TAM / SAM / SOM)', { x: 0.8, y: 0.6, w: 11.7, h: 0.6, fontSize: 24, color: 'EA580C', bold: true });
  slide3.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.6, w: 3.6, h: 4.5, fill: { color: '1E293B' }, line: { color: '475569' } });
  slide3.addText('TAM\n(Marché Total)', { x: 1.0, y: 2.0, w: 3.2, h: 0.8, fontSize: 16, color: '94A3B8', bold: true, align: 'center' });
  slide3.addText('12 Mrd MAD', { x: 1.0, y: 3.0, w: 3.2, h: 0.8, fontSize: 26, color: 'FFFFFF', bold: true, align: 'center' });
  slide3.addText('Marché MENA / Afrique Francophone', { x: 1.0, y: 4.0, w: 3.2, h: 1.2, fontSize: 12, color: 'CBD5E1', align: 'center' });

  slide3.addShape(pptx.ShapeType.rect, { x: 4.8, y: 1.6, w: 3.6, h: 4.5, fill: { color: '1E293B' }, line: { color: 'EA580C' } });
  slide3.addText('SAM\n(Marché Accessible)', { x: 5.0, y: 2.0, w: 3.2, h: 0.8, fontSize: 16, color: 'EA580C', bold: true, align: 'center' });
  slide3.addText('2.5 Mrd MAD', { x: 5.0, y: 3.0, w: 3.2, h: 0.8, fontSize: 26, color: 'EA580C', bold: true, align: 'center' });
  slide3.addText('Marché National Marocain Cible', { x: 5.0, y: 4.0, w: 3.2, h: 1.2, fontSize: 12, color: 'CBD5E1', align: 'center' });

  slide3.addShape(pptx.ShapeType.rect, { x: 8.8, y: 1.6, w: 3.6, h: 4.5, fill: { color: '1E293B' }, line: { color: '10B981' } });
  slide3.addText('SOM\n(Objectif 3 Ans)', { x: 9.0, y: 2.0, w: 3.2, h: 0.8, fontSize: 16, color: '10B981', bold: true, align: 'center' });
  slide3.addText('150 M MAD', { x: 9.0, y: 3.0, w: 3.2, h: 0.8, fontSize: 26, color: '10B981', bold: true, align: 'center' });
  slide3.addText('Part de marché capturable à 36 mois', { x: 9.0, y: 4.0, w: 3.2, h: 1.2, fontSize: 12, color: 'CBD5E1', align: 'center' });

  // SLIDE 4: Ask & Fund allocation
  const slide4 = pptx.addSlide();
  slide4.background = { color: '0F172A' };
  slide4.addText('03 | LA LEVÉE DE FONDS (THE ASK)', { x: 0.8, y: 0.6, w: 11.7, h: 0.6, fontSize: 24, color: 'EA580C', bold: true });
  slide4.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.6, w: 11.7, h: 2.0, fill: { color: '1E293B' }, line: { color: 'EA580C' } });
  slide4.addText('Montant Recherché : 1,500,000 MAD à 3,000,000 MAD (Seed Round)', { x: 1.2, y: 2.2, w: 10.9, h: 0.8, fontSize: 22, color: 'FFFFFF', bold: true });
  
  slide4.addShape(pptx.ShapeType.rect, { x: 0.8, y: 3.9, w: 3.6, h: 2.5, fill: { color: '1E293B' } });
  slide4.addText('🛠️ 45% Tech & R&D\nAccélération Produit & IA', { x: 1.0, y: 4.3, w: 3.2, h: 1.8, fontSize: 14, color: 'E2E8F0', align: 'center' });

  slide4.addShape(pptx.ShapeType.rect, { x: 4.8, y: 3.9, w: 3.6, h: 2.5, fill: { color: '1E293B' } });
  slide4.addText('📢 35% Ventes & Marketing\nAcquisition & Croissance B2B', { x: 5.0, y: 4.3, w: 3.2, h: 1.8, fontSize: 14, color: 'E2E8F0', align: 'center' });

  slide4.addShape(pptx.ShapeType.rect, { x: 8.8, y: 3.9, w: 3.6, h: 2.5, fill: { color: '1E293B' } });
  slide4.addText('👥 20% Talents Clés\nRecrutement Développeurs & Sales', { x: 9.0, y: 4.3, w: 3.2, h: 1.8, fontSize: 14, color: 'E2E8F0', align: 'center' });

  await pptx.writeFile({ fileName: filePath });
}

async function main() {
  const targetDirs = [
    path.join(process.cwd(), 'public', 'downloads'),
    path.join(process.cwd(), 'public', 'files'),
  ];

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    console.log(`Generating valid OpenXML assets for: ${dir}`);
    await generateExcelCashflow(path.join(dir, 'Cashflow_Financial_Forecast_2026.xlsx'));
    await generateExcelUnitEconomics(path.join(dir, 'Unit_Economics_Pricing_Calculator_2026.xlsx'));
    await generatePptxPitchDeck(path.join(dir, 'Investor_Pitch_Deck_IKI_2026.pptx'));
  }
  console.log('Done generating all valid assets!');
}

main().catch(console.error);
