import { jsPDF } from 'jspdf';
import {
  BOOK_COVER_IMAGE,
  CHAPTERS,
  ChapterAccent,
  ChapterData,
  ILLUS_PUBLIC,
  ILLUS_SCIENCE,
  ILLUS_STORIES,
} from '../data/englishGrade9Book';

const PALETTE = {
  // Deep slate denim for high-legibility headings
  deepDenim: [35, 57, 91] as [number, number, number],
  // Washed classic denim
  denim: [74, 111, 165] as [number, number, number],
  // Soft powdery sky blue
  softBlue: [127, 161, 195] as [number, number, number],
  skyTint: [232, 239, 247] as [number, number, number],
  skyBorder: [201, 216, 234] as [number, number, number],
  // Warm ivory cream
  cream: [250, 246, 238] as [number, number, number],
  creamCard: [242, 236, 224] as [number, number, number],
  creamBorder: [226, 217, 200] as [number, number, number],
  // Soft butter yellow
  softYellow: [240, 202, 108] as [number, number, number],
  butterTint: [252, 243, 214] as [number, number, number],
  // Ink & muted slate
  ink: [35, 57, 91] as [number, number, number],
  muted: [81, 101, 127] as [number, number, number],
  paper: [255, 253, 249] as [number, number, number],
};

function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00B0/g, ' deg ')
    .replace(/\u2022/g, '-')
    .replace(/\u00A0/g, ' ');
}

function getAccentRgb(accent: ChapterAccent): {
  main: [number, number, number];
  soft: [number, number, number];
  darkTextOnMain: boolean;
} {
  if (accent === 'yellow') {
    return { main: PALETTE.softYellow, soft: PALETTE.butterTint, darkTextOnMain: true };
  }
  if (accent === 'denim') {
    return { main: PALETTE.denim, soft: PALETTE.skyTint, darkTextOnMain: false };
  }
  return { main: PALETTE.softBlue, soft: PALETTE.skyTint, darkTextOnMain: false };
}

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = src;
    });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || 800;
    canvas.height = img.naturalHeight || 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.88);
  } catch {
    return null;
  }
}

function paintCreamPageBackground(doc: jsPDF) {
  doc.setFillColor(...PALETTE.cream);
  doc.rect(0, 0, 210, 297, 'F');
}

function paintHeaderFooter(doc: jsPDF, sectionLabel: string, pageNum: number, totalPages: number) {
  // Top thin soft tri-color editorial rule: Denim, Soft Blue, Soft Butter Yellow
  doc.setFillColor(...PALETTE.denim);
  doc.rect(14, 11, 90, 1.4, 'F');
  doc.setFillColor(...PALETTE.softBlue);
  doc.rect(104, 11, 52, 1.4, 'F');
  doc.setFillColor(...PALETTE.softYellow);
  doc.rect(156, 11, 40, 1.4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.muted);
  doc.text(sanitizePdfText(sectionLabel), 14, 9);
  doc.text('BUKU DIGITAL BAHASA INGGRIS KELAS 9', 196, 9, { align: 'right' });

  // Bottom hairline & page number
  doc.setDrawColor(...PALETTE.creamBorder);
  doc.setLineWidth(0.3);
  doc.line(14, 283, 196, 283);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.muted);
  doc.text('Ringkasan Materi & Contoh Bacaan 1 Paragraf', 14, 288);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text(`Halaman ${pageNum} / ${totalPages}`, 196, 288, { align: 'right' });
}

function drawChapterSummaryPage(
  doc: jsPDF,
  chapter: ChapterData,
  pageNum: number,
  totalPages: number,
  chapterIllusDataUrl: string | null
) {
  paintCreamPageBackground(doc);
  paintHeaderFooter(doc, `BAB ${chapter.number} - ${chapter.title.toUpperCase()}`, pageNum, totalPages);

  const { main, soft, darkTextOnMain } = getAccentRgb(chapter.accent);

  // Hero banner card in soft washed denim
  doc.setFillColor(...PALETTE.deepDenim);
  doc.roundedRect(14, 17, 182, 34, 3, 3, 'F');

  // Accent corner block
  doc.setFillColor(...main);
  doc.roundedRect(18, 22, 18, 18, 2.5, 2.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...(darkTextOnMain ? PALETTE.deepDenim : PALETTE.paper));
  doc.text(chapter.number, 27, 33.5, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.softYellow);
  doc.text(sanitizePdfText(`${chapter.category.toUpperCase()}  |  FOKUS: ${chapter.tenseFocus}`), 41, 26);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...PALETTE.paper);
  doc.text(sanitizePdfText(chapter.title), 41, 35.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(224, 232, 243);
  doc.text(sanitizePdfText(chapter.subtitle), 41, 43);

  let y = 57;

  const hasIllus = Boolean(chapterIllusDataUrl);
  const leftWidth = hasIllus ? 114 : 182;

  if (chapterIllusDataUrl) {
    doc.setFillColor(...PALETTE.paper);
    doc.setDrawColor(...PALETTE.creamBorder);
    doc.roundedRect(132, y, 64, 38, 2.5, 2.5, 'FD');
    doc.addImage(chapterIllusDataUrl, 'JPEG', 133.5, y + 1.5, 61, 35);
  }

  // Definition box
  doc.setFillColor(...PALETTE.paper);
  doc.setDrawColor(...PALETTE.creamBorder);
  doc.roundedRect(14, y, leftWidth, 38, 2.5, 2.5, 'FD');
  doc.setFillColor(...main);
  doc.rect(14, y, leftWidth, 2.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Pengertian & Fungsi Sosial', 18, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...PALETTE.ink);
  const defLines = doc.splitTextToSize(
    sanitizePdfText(`${chapter.definition} Tujuan: ${chapter.socialFunction}`),
    leftWidth - 8
  );
  doc.text(defLines, 18, y + 14);

  y += 44;

  // Generic Structure
  doc.setFillColor(...soft);
  doc.setDrawColor(...PALETTE.creamBorder);
  const structItems = chapter.genericStructure;
  const structHeight = 14 + structItems.length * 14.5;
  doc.roundedRect(14, y, 182, structHeight, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Struktur Teks (Generic Structure)', 18, y + 7.5);

  let sy = y + 13;
  structItems.forEach((item, idx) => {
    doc.setFillColor(...PALETTE.denim);
    doc.roundedRect(18, sy - 3.5, 6, 5.5, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...PALETTE.paper);
    doc.text(String(idx + 1), 21, sy + 0.5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PALETTE.deepDenim);
    doc.text(sanitizePdfText(item.part), 27, sy + 0.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.ink);
    const descLines = doc.splitTextToSize(sanitizePdfText(item.description), 164);
    doc.text(descLines, 27, sy + 5.2);
    sy += 14;
  });

  y += structHeight + 6;

  // Two columns: Language Features (left) & Exam Tips (right)
  const colW = 88.5;
  const boxH = Math.min(92, 276 - y);

  // Left: Language Features
  doc.setFillColor(...PALETTE.paper);
  doc.setDrawColor(...PALETTE.skyBorder);
  doc.roundedRect(14, y, colW, boxH, 2.5, 2.5, 'FD');
  doc.setFillColor(...PALETTE.denim);
  doc.rect(14, y, colW, 2.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Ciri Kebahasaan (Language Features)', 18, y + 8.5);

  let ly = y + 15;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...PALETTE.ink);
  chapter.languageFeatures.forEach((feat) => {
    const lines = doc.splitTextToSize(sanitizePdfText(`- ${feat}`), colW - 8);
    if (ly + lines.length * 4.2 < y + boxH - 3) {
      doc.text(lines, 18, ly);
      ly += lines.length * 4.3 + 2.5;
    }
  });

  // Right: Exam Tips
  doc.setFillColor(...PALETTE.butterTint);
  doc.setDrawColor(...PALETTE.creamBorder);
  doc.roundedRect(107.5, y, colW, boxH, 2.5, 2.5, 'FD');
  doc.setFillColor(...PALETTE.softYellow);
  doc.rect(107.5, y, colW, 2.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Tips Jitu Menjawab Soal Ujian', 111.5, y + 8.5);

  let ry = y + 15;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...PALETTE.ink);
  chapter.examTips.forEach((tip) => {
    const lines = doc.splitTextToSize(sanitizePdfText(`- ${tip}`), colW - 8);
    if (ry + lines.length * 4.2 < y + boxH - 3) {
      doc.text(lines, 111.5, ry);
      ry += lines.length * 4.3 + 2.5;
    }
  });
}

function drawChapterExamplesPage(
  doc: jsPDF,
  chapter: ChapterData,
  pageNum: number,
  totalPages: number
) {
  paintCreamPageBackground(doc);
  paintHeaderFooter(doc, `BAB ${chapter.number} - CONTOH BACAAN 1 PARAGRAF`, pageNum, totalPages);

  const { main } = getAccentRgb(chapter.accent);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text(sanitizePdfText(`Contoh Bacaan 1 Paragraf: ${chapter.title}`), 14, 21);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.muted);
  doc.text('Setiap contoh terdiri atas satu paragraf utuh, terjemahan ringkas, analisis struktur, dan kosakata kunci.', 14, 26.5);

  let y = 31;

  chapter.examples.forEach((ex, idx) => {
    const paraLines = doc.splitTextToSize(sanitizePdfText(ex.paragraph), 172);
    const transLines = doc.splitTextToSize(sanitizePdfText(`Terjemahan: ${ex.translation}`), 172);
    const noteLines = doc.splitTextToSize(sanitizePdfText(`Analisis: ${ex.structureNotes}`), 172);
    const vocabLine = sanitizePdfText(
      `Kosakata: ${ex.vocabulary.map((v) => `${v.word} (${v.meaning})`).join('  |  ')}`
    );
    const vocabLines = doc.splitTextToSize(vocabLine, 172);

    const cardHeight =
      14 +
      paraLines.length * 3.85 +
      transLines.length * 3.55 +
      noteLines.length * 3.55 +
      vocabLines.length * 3.55 +
      10;

    doc.setFillColor(...PALETTE.paper);
    doc.setDrawColor(...PALETTE.creamBorder);
    doc.roundedRect(14, y, 182, cardHeight, 2.5, 2.5, 'FD');

    doc.setFillColor(...main);
    doc.rect(14, y, 182, 1.8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...PALETTE.deepDenim);
    doc.text(sanitizePdfText(`Contoh ${idx + 1}: ${ex.title}`), 18, y + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.denim);
    doc.text(sanitizePdfText(ex.context), 192, y + 7.5, { align: 'right' });

    let cy = y + 13;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.ink);
    doc.text(paraLines, 18, cy);
    cy += paraLines.length * 3.85 + 2.5;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.muted);
    doc.text(transLines, 18, cy);
    cy += transLines.length * 3.55 + 2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.denim);
    doc.text(noteLines, 18, cy);
    cy += noteLines.length * 3.55 + 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.7);
    doc.setTextColor(...PALETTE.deepDenim);
    doc.text(vocabLines, 18, cy);

    y += cardHeight + 4.5;
  });
}

export async function generateGrade9EnglishPdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const [coverUrl, storiesUrl, scienceUrl, publicUrl] = await Promise.all([
    loadImageAsDataUrl(BOOK_COVER_IMAGE),
    loadImageAsDataUrl(ILLUS_STORIES),
    loadImageAsDataUrl(ILLUS_SCIENCE),
    loadImageAsDataUrl(ILLUS_PUBLIC),
  ]);

  const illusMap = new Map<string, string | null>([
    [ILLUS_STORIES, storiesUrl],
    [ILLUS_SCIENCE, scienceUrl],
    [ILLUS_PUBLIC, publicUrl],
  ]);

  const totalPages = 2 + CHAPTERS.length * 2 + 1;

  // ================= PAGE 1: COVER =================
  paintCreamPageBackground(doc);
  doc.setFillColor(...PALETTE.deepDenim);
  doc.rect(0, 0, 210, 22, 'F');
  doc.setFillColor(...PALETTE.softBlue);
  doc.rect(0, 22, 120, 4, 'F');
  doc.setFillColor(...PALETTE.softYellow);
  doc.rect(120, 22, 90, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PALETTE.softYellow);
  doc.text('BUKU DIGITAL & PANDUAN BELAJAR SMP / MTs', 18, 13.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Ringkasan Materi', 18, 44);
  doc.text('Bahasa Inggris Kelas 9', 18, 56);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...PALETTE.muted);
  doc.text(
    'Recount  |  Report  |  Announcement  |  Narrative  |  Procedure  |  Advertisement  |  Label  |  Notice',
    18,
    66
  );

  if (coverUrl) {
    doc.setFillColor(...PALETTE.paper);
    doc.setDrawColor(...PALETTE.creamBorder);
    doc.roundedRect(36, 75, 138, 178, 4, 4, 'FD');
    doc.addImage(coverUrl, 'JPEG', 39, 78, 132, 172);
  } else {
    doc.setFillColor(...PALETTE.skyTint);
    doc.roundedRect(36, 75, 138, 178, 4, 4, 'F');
  }

  doc.setFillColor(...PALETTE.deepDenim);
  doc.rect(0, 266, 210, 31, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PALETTE.paper);
  doc.text('8 Bab Materi Inti  -  24 Bacaan Contoh 1 Paragraf  -  Struktur & Kosakata', 105, 279, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.softYellow);
  doc.text('Disusun untuk persiapan ulangan harian, asesmen sumatif, dan ujian sekolah kelas IX', 105, 287, {
    align: 'center',
  });

  // ================= PAGE 2: DETAILED TABLE OF CONTENTS =================
  doc.addPage();
  paintCreamPageBackground(doc);
  paintHeaderFooter(doc, 'DAFTAR ISI BUKU DIGITAL', 2, totalPages);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Daftar Isi Materi & Bacaan', 14, 26);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.muted);
  doc.text(
    'Memuat 8 bab ringkasan materi, 24 judul bacaan contoh 1 paragraf, serta tabel perbandingan cepat.',
    14,
    32
  );

  let ty = 38;
  CHAPTERS.forEach((ch, index) => {
    const pageStart = 3 + index * 2;
    const { main, darkTextOnMain } = getAccentRgb(ch.accent);

    doc.setFillColor(...PALETTE.paper);
    doc.setDrawColor(...PALETTE.creamBorder);
    doc.roundedRect(14, ty, 182, 25, 2.5, 2.5, 'FD');

    doc.setFillColor(...main);
    doc.roundedRect(17.5, ty + 4.5, 13, 16, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...(darkTextOnMain ? PALETTE.deepDenim : PALETTE.paper));
    doc.text(ch.number, 24, ty + 14, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...PALETTE.deepDenim);
    doc.text(sanitizePdfText(`${ch.title} - ${ch.subtitle}`), 34, ty + 9.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.muted);
    const exampleListText = ch.examples.map((ex, i) => `${i + 1}. ${ex.title}`).join('   |   ');
    const exLines = doc.splitTextToSize(sanitizePdfText(`Bacaan: ${exampleListText}`), 132);
    doc.text(exLines, 34, ty + 15.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PALETTE.denim);
    doc.text(`Hal. ${pageStart}-${pageStart + 1}`, 192, ty + 13.5, { align: 'right' });

    ty += 27.5;
  });

  // Lampiran entry in TOC
  doc.setFillColor(...PALETTE.skyTint);
  doc.setDrawColor(...PALETTE.skyBorder);
  doc.roundedRect(14, ty, 182, 16, 2.5, 2.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Lampiran: Tabel Perbandingan Cepat 8 Jenis Teks Kelas 9', 18, ty + 10);
  doc.setTextColor(...PALETTE.denim);
  doc.text(`Hal. ${totalPages}`, 192, ty + 10, { align: 'right' });

  // ================= CHAPTER PAGES (3..18) =================
  CHAPTERS.forEach((chapter, idx) => {
    const summaryPage = 3 + idx * 2;
    const examplesPage = summaryPage + 1;

    doc.addPage();
    drawChapterSummaryPage(
      doc,
      chapter,
      summaryPage,
      totalPages,
      illusMap.get(chapter.illustration) ?? null
    );

    doc.addPage();
    drawChapterExamplesPage(doc, chapter, examplesPage, totalPages);
  });

  // ================= LAST PAGE: QUICK COMPARISON CHEAT SHEET =================
  doc.addPage();
  paintCreamPageBackground(doc);
  paintHeaderFooter(doc, 'TABEL PERBANDINGAN CEPAT', totalPages, totalPages);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...PALETTE.deepDenim);
  doc.text('Tabel Ringkas Perbandingan 8 Materi', 14, 24);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.muted);
  doc.text('Gunakan tabel ini untuk membedakan fungsi, struktur utama, dan ciri tense tiap jenis teks sebelum ujian.', 14, 30);

  let cy = 36;
  doc.setFillColor(...PALETTE.deepDenim);
  doc.roundedRect(14, cy, 182, 10, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.paper);
  doc.text('Jenis Teks', 17, cy + 6.5);
  doc.text('Tujuan Utama', 52, cy + 6.5);
  doc.text('Struktur Inti', 112, cy + 6.5);
  doc.text('Ciri Tense / Kata Kunci', 158, cy + 6.5);
  cy += 11;

  CHAPTERS.forEach((ch, idx) => {
    const rowH = 28;
    doc.setFillColor(...(idx % 2 === 0 ? PALETTE.paper : PALETTE.creamCard));
    doc.setDrawColor(...PALETTE.creamBorder);
    doc.roundedRect(14, cy, 182, rowH, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PALETTE.deepDenim);
    doc.text(sanitizePdfText(`${ch.number}. ${ch.title}`), 17, cy + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...PALETTE.ink);
    const goalLines = doc.splitTextToSize(sanitizePdfText(ch.socialFunction), 56);
    doc.text(goalLines, 52, cy + 6.5);

    const structSummary = ch.genericStructure.map((s) => s.part).join(' -> ');
    const structLines = doc.splitTextToSize(sanitizePdfText(structSummary), 42);
    doc.text(structLines, 112, cy + 6.5);

    const tenseLines = doc.splitTextToSize(sanitizePdfText(ch.tenseFocus), 35);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...PALETTE.denim);
    doc.text(tenseLines, 158, cy + 6.5);

    cy += rowH + 2;
  });

  doc.save('Buku_Digital_Bahasa_Inggris_Kelas_9.pdf');
}
