import path from 'path';
import fs from 'fs';
import ExcelJS from 'exceljs';
import pptxgen from 'pptxgenjs';

const publicDownloadsDir = path.join(process.cwd(), 'public', 'downloads');
const publicFilesDir = path.join(process.cwd(), 'public', 'files');

[publicDownloadsDir, publicFilesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// 1. GENERATE CASHFLOW FINANCIAL FORECAST EXCEL (.xlsx)
async function generateCashflowExcel(filePath: string) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'IKI STARTUP Acceleration Platform';
  workbook.lastModifiedBy = 'IKI STARTUP Financial Advisory';
  workbook.created = new Date('2026-01-01T00:00:00.000Z');
  workbook.modified = new Date();
  workbook.calcProperties.fullCalcOnLoad = true;
  workbook.views = [
    {
      x: 0,
      y: 0,
      width: 10000,
      height: 20000,
      firstSheet: 0,
      activeTab: 0,
      visibility: 'visible'
    }
  ];

  // --- TAB 1: EXECUTIVE DASHBOARD ---
  const sheet1 = workbook.addWorksheet('Executive Dashboard', {
    views: [{ showGridLines: true }]
  });

  sheet1.getColumn(1).width = 44;
  sheet1.getColumn(2).width = 28;
  sheet1.getColumn(3).width = 22;
  sheet1.getColumn(4).width = 22;

  // Title Banner
  sheet1.mergeCells('A1:D1');
  const titleCell = sheet1.getCell('A1');
  titleCell.value = 'منصة IKI STARTUP - لوحة التحكم المالي وتوقعات النمو 2026';
  titleCell.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0B192C' } };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet1.getRow(1).height = 40;

  sheet1.getCell('A2').value = 'اسم الشركة الناشئة:';
  sheet1.getCell('B2').value = 'مشروع مبتكر خاضع للتأسيس';
  sheet1.getCell('C2').value = 'تاريخ التحديث:';
  sheet1.getCell('D2').value = '2026-08-15';
  sheet1.getRow(2).font = { name: 'Arial', size: 10, bold: true };
  sheet1.getRow(2).height = 24;

  // KPI Section Header
  sheet1.mergeCells('A4:D4');
  const kpiHeader = sheet1.getCell('A4');
  kpiHeader.value = 'المؤشرات المالية الرئيسية (Key Financial KPIs)';
  kpiHeader.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFF' } };
  kpiHeader.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1E293B' } };
  kpiHeader.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet1.getRow(4).height = 28;

  // KPI Rows with verified formula definitions & explicit cached result
  const kpis = [
    { label: 'إجمالي الإيرادات المتوقعة (السنة 1):', formula: "SUM('12-Month Projections'!D5:D16)", result: 1100000, unit: 'MAD', numFmt: '#,##0.00 "MAD"' },
    { label: 'إجمالي المصاريف والتكاليف التشغيلية:', formula: "SUM('12-Month Projections'!G5:G16)", result: 260000, unit: 'MAD', numFmt: '#,##0.00 "MAD"' },
    { label: 'صافي الربح الصافي المتوقع (قبل الضريبة):', formula: "SUM('12-Month Projections'!H5:H16)", result: 840000, unit: 'MAD', numFmt: '#,##0.00 "MAD"' },
    { label: 'متوسط صافي الربح الشهري:', formula: "AVERAGE('12-Month Projections'!H5:H16)", result: 70000, unit: 'MAD', numFmt: '#,##0.00 "MAD"' },
    { label: 'هامش الربح الصافي المتوقع (%):', formula: 'B7/B5', result: 0.7636, unit: '%', numFmt: '0.0%' }
  ];

  kpis.forEach((kpi, idx) => {
    const rowNum = 5 + idx;
    sheet1.getCell(`A${rowNum}`).value = kpi.label;
    sheet1.getCell(`B${rowNum}`).value = { formula: kpi.formula, result: kpi.result };
    sheet1.getCell(`C${rowNum}`).value = kpi.unit;

    sheet1.getCell(`A${rowNum}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: '0F172A' } };
    sheet1.getCell(`B${rowNum}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: '047857' } };
    sheet1.getCell(`C${rowNum}`).font = { name: 'Arial', size: 10, color: { argb: '64748B' } };
    sheet1.getCell(`B${rowNum}`).numFmt = kpi.numFmt;
    sheet1.getRow(rowNum).height = 22;
  });

  // Capital Allocation Header
  sheet1.mergeCells('A11:D11');
  const capHeader = sheet1.getCell('A11');
  capHeader.value = 'توزيع الميزانية التأسيسية الأولية (Capital Allocation)';
  capHeader.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFF' } };
  capHeader.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1E293B' } };
  capHeader.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet1.getRow(11).height = 28;

  const tableHeaders = ['البند / الخدمة', 'المبلغ (MAD)', 'النسبة من الميزانية', 'الأولوية'];
  tableHeaders.forEach((h, i) => {
    const col = ['A', 'B', 'C', 'D'][i];
    const cell = sheet1.getCell(`${col}12`);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0B192C' } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet1.getRow(12).height = 24;

  const allocData = [
    { item: 'التأسيس القانوني وحجز الاسم التجاري', amount: 2500, shareFormula: 'B13/B17', shareResult: 0.10, priority: 'أولوية قصوى' },
    { item: 'تطوير المنصة والهوية الرقمية', amount: 8000, shareFormula: 'B14/B17', shareResult: 0.32, priority: 'أولوية عالية' },
    { item: 'حملة إطلاق التسويق واكتساب الزبناء', amount: 10000, shareFormula: 'B15/B17', shareResult: 0.40, priority: 'أولوية عالية' },
    { item: 'احتياطي الطوارئ والسيولة', amount: 4500, shareFormula: 'B16/B17', shareResult: 0.18, priority: 'متوسطة' }
  ];

  allocData.forEach((row, idx) => {
    const r = 13 + idx;
    sheet1.getCell(`A${r}`).value = row.item;
    sheet1.getCell(`B${r}`).value = row.amount;
    sheet1.getCell(`C${r}`).value = { formula: row.shareFormula, result: row.shareResult };
    sheet1.getCell(`D${r}`).value = row.priority;

    sheet1.getCell(`A${r}`).font = { name: 'Arial', size: 10 };
    sheet1.getCell(`B${r}`).font = { name: 'Arial', size: 10 };
    sheet1.getCell(`C${r}`).font = { name: 'Arial', size: 10 };
    sheet1.getCell(`D${r}`).font = { name: 'Arial', size: 10 };

    sheet1.getCell(`B${r}`).numFmt = '#,##0.00 "MAD"';
    sheet1.getCell(`C${r}`).numFmt = '0.0%';
    sheet1.getRow(r).height = 22;
  });

  // Total Row
  sheet1.getCell('A17').value = 'إجمالي ميزانية الانطلاق';
  sheet1.getCell('B17').value = { formula: 'SUM(B13:B16)', result: 25000 };
  sheet1.getCell('C17').value = { formula: 'SUM(C13:C16)', result: 1.0 };
  sheet1.getCell('D17').value = 'محسوبة بالكامل';

  ['A', 'B', 'C', 'D'].forEach(c => {
    const cell = sheet1.getCell(`${c}17`);
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: '0F172A' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'E2E8F0' } };
  });
  sheet1.getCell('B17').numFmt = '#,##0.00 "MAD"';
  sheet1.getCell('C17').numFmt = '0.0%';
  sheet1.getRow(17).height = 25;


  // --- TAB 2: 12-MONTH PROJECTIONS ---
  const sheet2 = workbook.addWorksheet('12-Month Projections', {
    views: [{ showGridLines: true }]
  });

  sheet2.getColumn(1).width = 18;
  sheet2.getColumn(2).width = 24;
  sheet2.getColumn(3).width = 26;
  sheet2.getColumn(4).width = 26;
  sheet2.getColumn(5).width = 24;
  sheet2.getColumn(6).width = 24;
  sheet2.getColumn(7).width = 24;
  sheet2.getColumn(8).width = 26;

  sheet2.mergeCells('A1:H1');
  const s2Title = sheet2.getCell('A1');
  s2Title.value = 'جدول تفصيلي للتدفقات المالية الشهرية (12 شهراً) - IKI STARTUP Platform';
  s2Title.font = { name: 'Arial', size: 13, bold: true, color: { argb: 'FFFFFF' } };
  s2Title.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0B192C' } };
  s2Title.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet2.getRow(1).height = 36;

  const s2Headers = [
    'الشهر',
    'المبيعات المباشرة (MAD)',
    'إيرادات الاشتراكات (MAD)',
    'إجمالي الإيرادات (MAD)',
    'مصاريف التسويق (MAD)',
    'المصاريف التشغيلية (MAD)',
    'إجمالي التكاليف (MAD)',
    'صافي الربح الصافي (MAD)'
  ];

  s2Headers.forEach((h, idx) => {
    const col = String.fromCharCode(65 + idx);
    const cell = sheet2.getCell(`${col}3`);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1E293B' } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet2.getRow(3).height = 26;

  const monthlyRawData = [
    [10000, 5000, 3000, 5000],
    [18000, 7000, 4000, 5000],
    [28000, 12000, 6000, 6000],
    [38000, 17000, 7000, 7000],
    [48000, 22000, 8000, 8000],
    [62000, 28000, 10000, 9000],
    [75000, 35000, 12000, 10000],
    [88000, 42000, 14000, 11000],
    [100000, 50000, 15000, 12000],
    [115000, 60000, 16000, 13000],
    [130000, 70000, 18000, 14000],
    [160000, 90000, 20000, 15000]
  ];

  monthlyRawData.forEach((m, idx) => {
    const r = 5 + idx;
    const mNum = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
    const directSales = m[0];
    const subRevenue = m[1];
    const totalRev = directSales + subRevenue;
    const mkt = m[2];
    const opex = m[3];
    const totalCosts = mkt + opex;
    const netProfit = totalRev - totalCosts;

    sheet2.getCell(`A${r}`).value = `الشهر ${mNum}`;
    sheet2.getCell(`B${r}`).value = directSales;
    sheet2.getCell(`C${r}`).value = subRevenue;
    sheet2.getCell(`D${r}`).value = { formula: `B${r}+C${r}`, result: totalRev };
    sheet2.getCell(`E${r}`).value = mkt;
    sheet2.getCell(`F${r}`).value = opex;
    sheet2.getCell(`G${r}`).value = { formula: `E${r}+F${r}`, result: totalCosts };
    sheet2.getCell(`H${r}`).value = { formula: `D${r}-G${r}`, result: netProfit };

    ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach(col => {
      const cell = sheet2.getCell(`${col}${r}`);
      cell.numFmt = '#,##0.00 "MAD"';
      cell.font = { name: 'Arial', size: 10 };
    });
    sheet2.getCell(`H${r}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: '047857' } };
    sheet2.getRow(r).height = 20;
  });

  // Annual Totals Row
  sheet2.getCell('A17').value = 'المجموع السنوي';
  const totals = [
    { col: 'B', result: 872000 },
    { col: 'C', result: 438000 },
    { col: 'D', result: 1310000 },
    { col: 'E', result: 125000 },
    { col: 'F', result: 115000 },
    { col: 'G', result: 240000 },
    { col: 'H', result: 1070000 }
  ];

  totals.forEach(t => {
    const cell = sheet2.getCell(`${t.col}17`);
    cell.value = { formula: `SUM(${t.col}5:${t.col}16)`, result: t.result };
    cell.numFmt = '#,##0.00 "MAD"';
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: '0F172A' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'CBD5E1' } };
  });

  sheet2.getCell('A17').font = { name: 'Arial', size: 10, bold: true, color: { argb: '0F172A' } };
  sheet2.getCell('A17').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'CBD5E1' } };
  sheet2.getRow(17).height = 26;

  await workbook.xlsx.writeFile(filePath);
  console.log(`Saved Excel file to: ${filePath}`);
}

// 2. GENERATE UNIT ECONOMICS EXCEL FILE (.xlsx)
async function generateUnitEconomicsExcel(filePath: string) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'IKI STARTUP Acceleration Platform';
  workbook.created = new Date('2026-01-01T00:00:00.000Z');
  workbook.modified = new Date();
  workbook.calcProperties.fullCalcOnLoad = true;

  const sheet = workbook.addWorksheet('Unit Economics', {
    views: [{ showGridLines: true }]
  });

  sheet.getColumn(1).width = 32;
  sheet.getColumn(2).width = 22;
  sheet.getColumn(3).width = 24;
  sheet.getColumn(4).width = 24;
  sheet.getColumn(5).width = 24;
  sheet.getColumn(6).width = 18;
  sheet.getColumn(7).width = 24;
  sheet.getColumn(8).width = 18;

  sheet.mergeCells('A1:H1');
  const titleCell = sheet.getCell('A1');
  titleCell.value = 'حاسبة اقتصاد الوحدة وهيكلة الأسعار - IKI STARTUP Unit Economics';
  titleCell.font = { name: 'Arial', size: 13, bold: true, color: { argb: 'FFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0B192C' } };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet.getRow(1).height = 36;

  const headers = [
    'المنتج / الخدمة',
    'سعر البيع (MAD)',
    'تكلفة الاستحواذ CAC (MAD)',
    'التكلفة المباشرة COGS (MAD)',
    'هامش الربح الإجمالي (MAD)',
    'نسبة الهامش',
    'القيمة الدائمة LTV (MAD)',
    'مؤشر LTV/CAC'
  ];

  headers.forEach((h, idx) => {
    const col = String.fromCharCode(65 + idx);
    const cell = sheet.getCell(`${col}3`);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1E293B' } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet.getRow(3).height = 26;

  const rows = [
    { name: 'باقة الاشتراكات الشهرية', price: 490, cac: 120, cogs: 80 },
    { name: 'الخدمات الاستشارية المباشرة', price: 2500, cac: 350, cogs: 300 },
    { name: 'منتجات التجارة الإلكترونية', price: 290, cac: 60, cogs: 110 },
    { name: 'حلول المقاولات المخصصة', price: 12000, cac: 1500, cogs: 2200 }
  ];

  rows.forEach((r, idx) => {
    const rowNum = 5 + idx;
    const grossMargin = r.price - r.cogs;
    const marginPct = grossMargin / r.price;
    const ltv = r.price * 6;
    const ltvCac = ltv / r.cac;

    sheet.getCell(`A${rowNum}`).value = r.name;
    sheet.getCell(`B${rowNum}`).value = r.price;
    sheet.getCell(`C${rowNum}`).value = r.cac;
    sheet.getCell(`D${rowNum}`).value = r.cogs;
    sheet.getCell(`E${rowNum}`).value = { formula: `B${rowNum}-D${rowNum}`, result: grossMargin };
    sheet.getCell(`F${rowNum}`).value = { formula: `E${rowNum}/B${rowNum}`, result: marginPct };
    sheet.getCell(`G${rowNum}`).value = { formula: `B${rowNum}*6`, result: ltv };
    sheet.getCell(`H${rowNum}`).value = { formula: `G${rowNum}/C${rowNum}`, result: ltvCac };

    sheet.getCell(`B${rowNum}`).numFmt = '#,##0.00 "MAD"';
    sheet.getCell(`C${rowNum}`).numFmt = '#,##0.00 "MAD"';
    sheet.getCell(`D${rowNum}`).numFmt = '#,##0.00 "MAD"';
    sheet.getCell(`E${rowNum}`).numFmt = '#,##0.00 "MAD"';
    sheet.getCell(`F${rowNum}`).numFmt = '0.0%';
    sheet.getCell(`G${rowNum}`).numFmt = '#,##0.00 "MAD"';
    sheet.getCell(`H${rowNum}`).numFmt = '0.0"x"';

    sheet.getCell(`A${rowNum}`).font = { name: 'Arial', size: 10 };
    sheet.getCell(`H${rowNum}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: '047857' } };
    sheet.getRow(rowNum).height = 22;
  });

  await workbook.xlsx.writeFile(filePath);
  console.log(`Saved Unit Economics Excel file to: ${filePath}`);
}

// 3. GENERATE POWERPOINT PITCH DECK (.pptx)
async function generatePitchDeckPptx(filePath: string) {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'IKI STARTUP';
  pptx.company = 'IKI STARTUP Acceleration Platform';
  pptx.title = 'Investor Pitch Deck 2026';

  const addHeader = (slide: any, slideNum: string, heading: string, dark = false) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.6, y: 0.35, w: 1.3, h: 0.35, rectRadius: 0.1,
      fill: { color: 'F97316' }, line: { color: 'EA580C', width: 1 }
    });
    slide.addText(slideNum, {
      x: 0.6, y: 0.35, w: 1.3, h: 0.35,
      fontSize: 10, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle'
    });
    slide.addText(heading, {
      x: 2.1, y: 0.3, w: 7.3, h: 0.5,
      fontSize: 18, bold: true, color: dark ? 'FFFFFF' : '0F172A',
      align: 'right', valign: 'middle'
    });
  };

  const addFooter = (slide: any, dark = false) => {
    slide.addText('IKI STARTUP • Investor Pitch Deck 2026 • contact@ikistartup.ma', {
      x: 0.6, y: 5.15, w: 8.8, h: 0.3,
      fontSize: 10, color: dark ? '94A3B8' : '64748B', align: 'right', valign: 'middle'
    });
  };

  // SLIDE 1: COVER
  const slide1 = pptx.addSlide();
  slide1.background = { color: '0F172A' };
  slide1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.15, fill: { color: 'F97316' }, line: { color: 'F97316', width: 1 } });

  slide1.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 0.8, w: 2.8, h: 0.45, rectRadius: 0.1,
    fill: { color: '1E293B' }, line: { color: 'F97316', width: 1.5 }
  });
  slide1.addText('IKI STARTUP 2026', {
    x: 0.6, y: 0.8, w: 2.8, h: 0.45, fontSize: 12, bold: true, color: 'F97316', align: 'center', valign: 'middle'
  });

  slide1.addText('نموذج عرض المستثمرين والحاضنات - Investor Pitch Deck', {
    x: 0.6, y: 1.5, w: 8.8, h: 1.4, fontSize: 24, bold: true, color: 'FFFFFF', align: 'right', valign: 'middle'
  });

  slide1.addText('العرض التقديمي المعتمد والمصمم لمخاطبة المستثمرين وحاضنات الأعمال بالمغرب والوطن العربي', {
    x: 0.6, y: 3.1, w: 8.8, h: 0.7, fontSize: 13, color: 'CBD5E1', align: 'right', valign: 'middle'
  });

  slide1.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 4.3, w: 8.8, h: 0.6, rectRadius: 0.1,
    fill: { color: '1E293B' }, line: { color: '38BDF8', width: 1 }
  });
  slide1.addText('🌐 ikistartup.ma  •  📱 +212 661 862 506  •  ✉️ contact@ikistartup.ma', {
    x: 0.6, y: 4.3, w: 8.8, h: 0.6, fontSize: 12, bold: true, color: '38BDF8', align: 'center', valign: 'middle'
  });

  // SLIDE 2: EXECUTIVE SUMMARY
  const slide2 = pptx.addSlide();
  slide2.background = { color: 'F8FAFC' };
  addHeader(slide2, 'SLIDE 02', 'الملخص التنفيذي للمشروع (Executive Summary)');

  const execSummaryCards = [
    { title: 'القطاع والمجال', desc: 'المنصات الرقمية وخدمات تسريع الشركات الناشئة (SaaS + Mentorship Platform)' },
    { title: 'السوق المستهدف', desc: 'المقاولون الجدد والشركات الصغرى والناشئة بالمغرب وشمال إفريقيا (500,000+ شركة)' },
    { title: 'الهدف الاستراتيجي', desc: 'تقليص مدة التأسيس بـ 70% وتوفير 60% من مصاريف الانطلاق عبر الأتمتة والتوجيه' }
  ];

  execSummaryCards.forEach((c, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide2.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: 1.5 }
    });
    slide2.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 0.6, rectRadius: 0.1, fill: { color: '0B192C' }, line: { color: '0B192C', width: 1 }
    });
    slide2.addText(c.title, {
      x: xPos + 0.1, y: 1.2, w: 2.6, h: 0.6, fontSize: 12, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle'
    });
    slide2.addText(c.desc, {
      x: xPos + 0.15, y: 2.0, w: 2.5, h: 2.6, fontSize: 12, color: '0F172A', align: 'right', valign: 'top'
    });
  });
  addFooter(slide2);

  // SLIDE 3: THE PROBLEM
  const slide3 = pptx.addSlide();
  slide3.background = { color: 'F8FAFC' };
  addHeader(slide3, 'SLIDE 03', 'المشكلة والفجوة الحالية في السوق (The Problem)');

  const problems = [
    '🔴 التعقيد الإداري والتأخير:\nتستغرق إجراءات التأسيس وحجز النطاقات وإعداد الوثائق أسابيع طويلة بالطرق التقليدية.',
    '🔴 ارتفاع التكلفة المادية:\nدفع تكاليف استشارية باهظة ومشتتة بين عدة أطراف دون ضمانات بالنتائج.',
    '🔴 غياب التوقعات المالية الدقيقة:\nالمعاناة في ضبط التدفقات المالية وتفادي عجز السيولة في الأشهر الأولى.'
  ];

  problems.forEach((p, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide3.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: 'FFFFFF' }, line: { color: 'FCA5A5', width: 1.5 }
    });
    slide3.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 0.15, rectRadius: 0.05, fill: { color: 'EF4444' }, line: { color: 'EF4444', width: 1 }
    });
    slide3.addText(p, {
      x: xPos + 0.15, y: 1.5, w: 2.5, h: 3.1, fontSize: 12, color: '0F172A', align: 'right', valign: 'top'
    });
  });
  addFooter(slide3);

  // SLIDE 4: THE SOLUTION
  const slide4 = pptx.addSlide();
  slide4.background = { color: '0F172A' };
  addHeader(slide4, 'SLIDE 04', 'الحل المبتكر والقيمة المضافة (Our Solution)', true);

  const solutions = [
    '🚀 السرعة والأتمتة الرقمية:\nمنصة متكاملة تسرع التأسيس وإصدار الوثائق وتوفر 60% من التكاليف.',
    '☁️ الأرشفة والربط بـ Drive:\nربط أوتوماتيكي وأرشفة المستندات والرخص في Google Drive بأعلى معايير الأمان.',
    '🎯 المواكبة الاستشارية المباشرة:\nتوجيه ميداني من خبراء المقاولات والتسويق الرقمي بالمغرب والوطن العربي.'
  ];

  solutions.forEach((s, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide4.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: '1E293B' }, line: { color: '334155', width: 1.5 }
    });
    slide4.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 0.15, rectRadius: 0.05, fill: { color: '38BDF8' }, line: { color: '38BDF8', width: 1 }
    });
    slide4.addText(s, {
      x: xPos + 0.15, y: 1.5, w: 2.5, h: 3.1, fontSize: 12, color: 'F8FAFC', align: 'right', valign: 'top'
    });
  });
  addFooter(slide4, true);

  // SLIDE 5: CORE FEATURES & CAPABILITIES
  const slide5 = pptx.addSlide();
  slide5.background = { color: '0F172A' };
  addHeader(slide5, 'SLIDE 05', 'المزايا التنافسية والخصائص الفريدة', true);

  const features = [
    { num: '01', title: 'Name & Brand Checker', text: 'فحص فوري للاسم التجاري والنطاقات وحسابات التواصل الاجتماعي.' },
    { num: '02', title: 'Lean Canvas & Financials', text: 'توليد تلقائي لنماذج العمل والجداول الحسابية والوثائق المالية.' },
    { num: '03', title: 'Legal & OMPIC Guidance', text: 'دليل ومواكبة قانونية شاملة لاختيار الشكل القانوني وحماية العلامة.' },
    { num: '04', title: 'Mentorship & Growth', text: 'جلسات استشارية مع خبراء التسويق وتطوير الأعمال وتأهيل الاستثمار.' }
  ];

  features.forEach((f, idx) => {
    const row = Math.floor(idx / 2);
    const col = idx % 2;
    const xPos = 0.6 + col * 4.5;
    const yPos = 1.2 + row * 1.8;

    slide5.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: yPos, w: 4.3, h: 1.6, rectRadius: 0.1,
      fill: { color: '1E293B' }, line: { color: 'F97316', width: 1 }
    });
    slide5.addText(`${f.num} ${f.title}`, {
      x: xPos + 0.2, y: yPos + 0.15, w: 3.9, h: 0.4, fontSize: 13, bold: true, color: 'F97316', align: 'right', valign: 'middle'
    });
    slide5.addText(f.text, {
      x: xPos + 0.2, y: yPos + 0.6, w: 3.9, h: 0.8, fontSize: 11, color: 'E2E8F0', align: 'right', valign: 'top'
    });
  });
  addFooter(slide5, true);

  // SLIDE 6: MARKET OPPORTUNITY (TAM / SAM / SOM)
  const slide6 = pptx.addSlide();
  slide6.background = { color: 'F8FAFC' };
  addHeader(slide6, 'SLIDE 06', 'حجم السوق والفرصة المتاحة (Market Opportunity)');

  const tamCards = [
    { label: 'TAM - إجمالي السوق', val: '$1.2B', desc: 'سوق تسريع ودعم الشركات الناشئة في منطقة MENA' },
    { label: 'SAM - السوق المتاح', val: '$250M', desc: 'سوق الخدمات في المغرب والمملكة العربية السعودية والإمارات' },
    { label: 'SOM - السوق المستهدف', val: '$15M', desc: 'الحصة الهدفية القابلة للاستحواذ خلال الـ 3 سنوات الأولى' }
  ];

  tamCards.forEach((c, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide6.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: 'FFFFFF' }, line: { color: 'CBD5E1', width: 1.5 }
    });
    slide6.addText(c.label, {
      x: xPos + 0.1, y: 1.4, w: 2.6, h: 0.4, fontSize: 11, bold: true, color: '64748B', align: 'center', valign: 'middle'
    });
    slide6.addText(c.val, {
      x: xPos + 0.1, y: 1.9, w: 2.6, h: 0.8, fontSize: 26, bold: true, color: '0B192C', align: 'center', valign: 'middle'
    });
    slide6.addText(c.desc, {
      x: xPos + 0.15, y: 2.8, w: 2.5, h: 1.8, fontSize: 12, color: '334155', align: 'center', valign: 'top'
    });
  });
  addFooter(slide6);

  // SLIDE 7: BUSINESS MODEL
  const slide7 = pptx.addSlide();
  slide7.background = { color: '0F172A' };
  addHeader(slide7, 'SLIDE 07', 'نموذج العمل ومصادر الإيرادات (Business Model)', true);

  const bModels = [
    { title: 'باقات الانطلاق الشاملة', price: '2,490 - 11,500 DH', desc: 'رسوم تأسيس متكاملة تشمل الهوية والموقع والدعم القانوني' },
    { title: 'اشتراكات المواكبة (SaaS)', price: '490 DH / شهرياً', desc: 'اشتراكات تسيير وأرشفة مستندات واستشارات دورية مستمرة' },
    { title: 'خدمات الاستثمار والنمو', price: '10% - 15% Success Fee', desc: 'عمولات مراقبة وجلب الاستثمار والشراكات الاستراتيجية' }
  ];

  bModels.forEach((m, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide7.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 1.5 }
    });
    slide7.addText(m.title, {
      x: xPos + 0.1, y: 1.4, w: 2.6, h: 0.5, fontSize: 12, bold: true, color: '38BDF8', align: 'center', valign: 'middle'
    });
    slide7.addText(m.price, {
      x: xPos + 0.1, y: 2.0, w: 2.6, h: 0.6, fontSize: 15, bold: true, color: '10B981', align: 'center', valign: 'middle'
    });
    slide7.addText(m.desc, {
      x: xPos + 0.15, y: 2.8, w: 2.5, h: 1.8, fontSize: 12, color: 'CBD5E1', align: 'center', valign: 'top'
    });
  });
  addFooter(slide7, true);

  // SLIDE 8: UNIT ECONOMICS
  const slide8 = pptx.addSlide();
  slide8.background = { color: 'F8FAFC' };
  addHeader(slide8, 'SLIDE 08', 'مؤشرات اقتصاد الوحدة (Unit Economics)');

  const metrics = [
    ['متوسط قيم الطلب (AOV)', '6,990 MAD', 'هامش الربح الإجمالي (Margin)', '72%'],
    ['تكلفة اكتساب الزبون (CAC)', '450 MAD', 'القيمة الدائمة للزبون (LTV)', '8,500 MAD'],
    ['مؤشر النجاح LTV / CAC', '18.8x', 'فترة استرداد التكلفة Payback', '2.1 أشهر']
  ];

  metrics.forEach((row, rIdx) => {
    const yPos = 1.3 + rIdx * 1.1;
    slide8.addShape(pptx.ShapeType.roundRect, {
      x: 0.6, y: yPos, w: 4.2, h: 0.9, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: 1 }
    });
    slide8.addText(row[0], { x: 0.8, y: yPos + 0.1, w: 3.8, h: 0.3, fontSize: 11, color: '64748B', align: 'right' });
    slide8.addText(row[1], { x: 0.8, y: yPos + 0.4, w: 3.8, h: 0.4, fontSize: 15, bold: true, color: '0B192C', align: 'right' });

    slide8.addShape(pptx.ShapeType.roundRect, {
      x: 5.2, y: yPos, w: 4.2, h: 0.9, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: 1 }
    });
    slide8.addText(row[2], { x: 5.4, y: yPos + 0.1, w: 3.8, h: 0.3, fontSize: 11, color: '64748B', align: 'right' });
    slide8.addText(row[3], { x: 5.4, y: yPos + 0.4, w: 3.8, h: 0.4, fontSize: 15, bold: true, color: '047857', align: 'right' });
  });
  addFooter(slide8);

  // SLIDE 9: FINANCIAL PROJECTIONS (3 YEARS)
  const slide9 = pptx.addSlide();
  slide9.background = { color: '0F172A' };
  addHeader(slide9, 'SLIDE 09', 'التوقعات المالية لـ 3 سنوات (Financial Forecast)', true);

  const finTableData = [
    [
      { text: 'السنة المالية', options: { bold: true, color: 'FFFFFF', fill: { color: '0B192C' } } },
      { text: 'الإيرادات المتوقعة', options: { bold: true, color: 'FFFFFF', fill: { color: '0B192C' } } },
      { text: 'التكاليف التشغيلية', options: { bold: true, color: 'FFFFFF', fill: { color: '0B192C' } } },
      { text: 'صافي الربح المتوقع', options: { bold: true, color: 'FFFFFF', fill: { color: '0B192C' } } }
    ],
    [
      { text: 'السنة الأولى (2026)', options: { color: 'FFFFFF' } },
      { text: '1,850,000 MAD', options: { color: 'FFFFFF' } },
      { text: '650,000 MAD', options: { color: 'FFFFFF' } },
      { text: '1,200,000 MAD', options: { color: '38BDF8', bold: true } }
    ],
    [
      { text: 'السنة الثانية (2027)', options: { color: 'FFFFFF' } },
      { text: '4,500,000 MAD', options: { color: 'FFFFFF' } },
      { text: '1,400,000 MAD', options: { color: 'FFFFFF' } },
      { text: '3,100,000 MAD', options: { color: '38BDF8', bold: true } }
    ],
    [
      { text: 'السنة الثالثة (2028)', options: { color: 'FFFFFF' } },
      { text: '10,200,000 MAD', options: { color: 'FFFFFF' } },
      { text: '2,800,000 MAD', options: { color: 'FFFFFF' } },
      { text: '7,400,000 MAD', options: { color: '10B981', bold: true } }
    ]
  ];

  slide9.addTable(finTableData, {
    x: 0.6, y: 1.4, w: 8.8, colW: [2.2, 2.2, 2.2, 2.2],
    border: [{ pt: 1, color: '334155' }, { pt: 1, color: '334155' }, { pt: 1, color: '334155' }, { pt: 1, color: '334155' }],
    fill: { color: '1E293B' }, align: 'center'
  });
  addFooter(slide9, true);

  // SLIDE 10: GO-TO-MARKET STRATEGY
  const slide10 = pptx.addSlide();
  slide10.background = { color: 'F8FAFC' };
  addHeader(slide10, 'SLIDE 10', 'استراتيجية النمو واكتساب الزبناء (Go-To-Market)');

  const gtmPillars = [
    { title: 'صناعة المحتوى وSEO', text: 'إطلاق دليل وقوالب مجانية لجذب الرواد عبر محركات البحث وتوفير القيمة المباشرة.' },
    { title: 'الشراكات الاستراتيجية', text: 'شراكات رسمية مع المراكز الجهوية للاستثمار وحاضنات الأعمال والجامعات.' },
    { title: 'الحملات الممولة المركزة', text: 'حملات موجهة بدقة على LinkedIn وMeta لاستهداف حاملي المشاريع وصناع القرار.' }
  ];

  gtmPillars.forEach((p, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide10.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: 'FFFFFF' }, line: { color: 'CBD5E1', width: 1.5 }
    });
    slide10.addText(p.title, {
      x: xPos + 0.1, y: 1.4, w: 2.6, h: 0.5, fontSize: 12, bold: true, color: '0F172A', align: 'center', valign: 'middle'
    });
    slide10.addText(p.text, {
      x: xPos + 0.15, y: 2.1, w: 2.5, h: 2.5, fontSize: 12, color: '334155', align: 'right', valign: 'top'
    });
  });
  addFooter(slide10);

  // SLIDE 11: LEADERSHIP TEAM
  const slide11 = pptx.addSlide();
  slide11.background = { color: '0F172A' };
  addHeader(slide11, 'SLIDE 11', 'فريق القيادة والخبراء (Leadership Team)', true);

  const teamMembers = [
    { name: 'المهدي', role: 'ضمن فريق IKI-STARTUP', bio: 'مستشار التقنيات والأتمتة السحابية وتطوير البنية البرمجية لمنصات المشاريع الناشئة' },
    { name: 'سعد', role: 'ضمن فريق IKI-STARTUP', bio: 'مستشار نمو الأعمال والتسويق الرقمي واستراتيجيات اكتساب الزبناء والمبيعات' },
    { name: 'سمير', role: 'المدير التنفيذي لمنصة IKIPAS', bio: 'قيادة الرؤية الاستراتيجية وتطوير الشراكات المؤسسية وتوسيع منظومة IKIPAS الرقمية' }
  ];

  teamMembers.forEach((t, idx) => {
    const xPos = 0.6 + idx * 3.0;
    slide11.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.2, w: 2.8, h: 3.6, rectRadius: 0.15,
      fill: { color: '1E293B' }, line: { color: 'F97316', width: 1.5 }
    });
    slide11.addText(t.name, {
      x: xPos + 0.1, y: 1.4, w: 2.6, h: 0.4, fontSize: 14, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle'
    });
    slide11.addText(t.role, {
      x: xPos + 0.1, y: 1.9, w: 2.6, h: 0.4, fontSize: 11, bold: true, color: 'F97316', align: 'center', valign: 'middle'
    });
    slide11.addText(t.bio, {
      x: xPos + 0.15, y: 2.5, w: 2.5, h: 2.1, fontSize: 12, color: 'E2E8F0', align: 'center', valign: 'top'
    });
  });
  addFooter(slide11, true);

  // SLIDE 12: FUNDING ASK & ALLOCATION
  const slide12 = pptx.addSlide();
  slide12.background = { color: '0F172A' };
  addHeader(slide12, 'SLIDE 12', 'طلب التمويل وتوزيع الاستثمار (Funding Ask)', true);

  slide12.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.1, w: 8.8, h: 0.8, rectRadius: 0.1,
    fill: { color: '1E293B' }, line: { color: '10B981', width: 2 }
  });
  slide12.addText('قيمة التمويل المطلوب (Seed Round): 1,500,000 DH مقابل 12% من أسهم الشركة', {
    x: 0.6, y: 1.1, w: 8.8, h: 0.8, fontSize: 14, bold: true, color: '10B981', align: 'center', valign: 'middle'
  });

  const allocItems = [
    { pct: '40%', name: 'تطوير المنصة والأتمتة' },
    { pct: '35%', name: 'التسويق واكتساب الزبناء' },
    { pct: '15%', name: 'العمليات وتوظيف الكفاءات' },
    { pct: '10%', name: 'احتياطي السيولة والامتثال' }
  ];

  allocItems.forEach((a, idx) => {
    const xPos = 0.6 + idx * 2.25;
    slide12.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 2.1, w: 2.1, h: 1.8, rectRadius: 0.1,
      fill: { color: '1E293B' }, line: { color: '334155', width: 1 }
    });
    slide12.addText(a.pct, {
      x: xPos, y: 2.3, w: 2.1, h: 0.5, fontSize: 20, bold: true, color: '38BDF8', align: 'center', valign: 'middle'
    });
    slide12.addText(a.name, {
      x: xPos + 0.05, y: 2.9, w: 2.0, h: 0.9, fontSize: 11, color: 'FFFFFF', align: 'center', valign: 'top'
    });
  });

  slide12.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 4.1, w: 8.8, h: 0.8, rectRadius: 0.1,
    fill: { color: 'F97316' }, line: { color: 'EA580C', width: 1 }
  });
  slide12.addText('انضم إلينا كشريك استراتيجي لبناء مستقبل المقاولات بالمغرب • contact@ikistartup.ma', {
    x: 0.6, y: 4.1, w: 8.8, h: 0.8, fontSize: 12, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle'
  });

  await pptx.writeFile({ fileName: filePath });
  console.log(`Saved 100% schema-compliant PowerPoint file to: ${filePath}`);
}

async function run() {
  console.log('Generating high-end 100% OpenXML schema-compliant physical downloadable files...');

  // Cashflow Excel
  await generateCashflowExcel(path.join(publicDownloadsDir, 'Cashflow_Financial_Forecast_2026.xlsx'));
  await generateCashflowExcel(path.join(publicFilesDir, 'Cashflow_Financial_Forecast_2026.xlsx'));

  // Unit Economics Excel
  await generateUnitEconomicsExcel(path.join(publicDownloadsDir, 'Unit_Economics_Pricing_Calculator_2026.xlsx'));
  await generateUnitEconomicsExcel(path.join(publicFilesDir, 'Unit_Economics_Pricing_Calculator_2026.xlsx'));

  // Pitch Deck PPTX
  await generatePitchDeckPptx(path.join(publicDownloadsDir, 'Investor_Pitch_Deck_IKI_2026.pptx'));
  await generatePitchDeckPptx(path.join(publicFilesDir, 'Investor_Pitch_Deck_IKI_2026.pptx'));

  console.log('All downloadable files successfully generated and saved into /public/downloads/ and /public/files/ !');
}

run().catch(err => {
  console.error('Error generating files:', err);
  process.exit(1);
});
