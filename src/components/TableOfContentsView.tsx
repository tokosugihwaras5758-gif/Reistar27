import { ArrowRight, BookOpen, CheckCircle2, FileText } from 'lucide-react';
import { CHAPTERS, ChapterAccent } from '../data/englishGrade9Book';

interface TableOfContentsViewProps {
  onOpenChapter: (id: string) => void;
  onOpenPrintPreview: () => void;
  onOpenComparisonTable: () => void;
  completedIds: string[];
}

function getBadgeStyle(accent: ChapterAccent) {
  if (accent === 'yellow') {
    return 'bg-[#F0CA6C] text-[#23395B]';
  }
  if (accent === 'denim') {
    return 'bg-[#4A6FA5] text-[#FFFDF9]';
  }
  return 'bg-[#7FA1C3] text-[#FFFDF9]';
}

export default function TableOfContentsView({
  onOpenChapter,
  onOpenPrintPreview,
  onOpenComparisonTable,
  completedIds,
}: TableOfContentsViewProps) {
  const totalPages = 2 + CHAPTERS.length * 2 + 1;

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Header */}
      <section className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-3xl overflow-hidden">
        <div className="grid grid-cols-12 h-1.5">
          <div className="col-span-5 bg-[#4A6FA5]" />
          <div className="col-span-4 bg-[#7FA1C3]" />
          <div className="col-span-3 bg-[#F0CA6C]" />
        </div>

        <div className="p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#51657F]">
              <span>Buku Digital Bahasa Inggris Kelas 9</span>
              <span aria-hidden="true">·</span>
              <span>8 Bab Utama</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalPages} Halaman PDF</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23395B] mt-2 text-balance">
              Daftar Isi Lengkap
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#51657F] max-w-2xl leading-relaxed">
              Telusuri seluruh bab materi, sub-pembahasan struktur teks, serta 24 bacaan contoh satu paragraf. Klik bab mana saja untuk langsung membacanya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPrintPreview}
              className="px-4 py-2.5 rounded-xl bg-[#E8EFF7] hover:bg-[#D7E4F3] text-[#23395B] text-xs font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#4A6FA5]" />
              <span>Buka Halaman PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Front Matter Entries */}
      <section className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="pb-4 border-b border-[#E2D9C8] flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#23395B]">
            Bagian Pembuka &amp; Peta Buku
          </h2>
          <span className="font-mono text-xs text-[#51657F] tabular-nums">Hal. 1–2</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E2D9C8] flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm text-[#23395B]">Sampul Buku Digital</div>
              <div className="text-xs text-[#51657F] mt-0.5">
                Halaman judul edisi Kelas IX SMP/MTs
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#4A6FA5] tabular-nums">
              Hal. 1
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E2D9C8] flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm text-[#23395B]">Daftar Isi Buku</div>
              <div className="text-xs text-[#51657F] mt-0.5">
                Navigasi seluruh bab dan daftar bacaan contoh
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#4A6FA5] tabular-nums">
              Hal. 2
            </span>
          </div>
        </div>

        {/* Main Chapters List */}
        <div className="pt-2 pb-3 border-b border-[#E2D9C8] flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#23395B]">
            Bab Materi Utama &amp; Contoh Bacaan
          </h2>
          <span className="font-mono text-xs text-[#51657F] tabular-nums">Hal. 3–18</span>
        </div>

        <div className="space-y-4">
          {CHAPTERS.map((ch, idx) => {
            const summaryPage = 3 + idx * 2;
            const examplePage = summaryPage + 1;
            const isDone = completedIds.includes(ch.id);

            return (
              <div
                key={ch.id}
                className="rounded-2xl border border-[#E2D9C8] bg-[#FAF6EE]/65 hover:bg-[#FAF6EE] transition-colors p-5 sm:p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-sm font-bold w-11 h-11 rounded-xl flex items-center justify-center shrink-0 tabular-nums ${getBadgeStyle(
                        ch.accent
                      )}`}
                    >
                      {ch.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#51657F]">
                        <span>{ch.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{ch.tenseFocus}</span>
                        {isDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#4A6FA5] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Selesai
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#23395B] mt-0.5">
                        {ch.title}
                      </h3>
                      <p className="text-sm text-[#51657F]">{ch.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                    <span className="font-mono text-xs font-semibold text-[#4A6FA5] tabular-nums">
                      Hal. {summaryPage}–{examplePage}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="px-4 py-2 rounded-xl bg-[#4A6FA5] hover:bg-[#38598A] text-[#FFFDF9] text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Baca Bab</span>
                    </button>
                  </div>
                </div>

                {/* Sub-sections & 3 Reading Examples inside TOC */}
                <div className="mt-4 pt-4 border-t border-[#E2D9C8] grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                  <div className="md:col-span-5 space-y-1.5">
                    <div className="font-semibold text-[#23395B]">
                      A. Ringkasan Materi (Hal. {summaryPage})
                    </div>
                    <ul className="text-[#51657F] space-y-1">
                      <li>1. Pengertian &amp; Fungsi Sosial</li>
                      <li>
                        2. Struktur Teks:{' '}
                        {ch.genericStructure.map((s) => s.part).join(', ')}
                      </li>
                      <li>3. Ciri Kebahasaan &amp; Tips Soal Ujian</li>
                    </ul>
                  </div>

                  <div className="md:col-span-7 space-y-1.5">
                    <div className="font-semibold text-[#23395B]">
                      B. Tiga Bacaan Contoh 1 Paragraf (Hal. {examplePage})
                    </div>
                    <ul className="text-[#51657F] space-y-1">
                      {ch.examples.map((ex, exIdx) => (
                        <li key={ex.id} className="flex items-center gap-2">
                          <span className="font-mono text-[#4A6FA5] font-semibold tabular-nums">
                            {ch.number}.{exIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenChapter(ch.id)}
                            className="text-left hover:text-[#23395B] hover:underline cursor-pointer"
                          >
                            {ex.title} <span className="text-[#7889A0]">({ex.context})</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Appendix Entry */}
        <div className="pt-2">
          <div className="p-5 rounded-2xl bg-[#E8EFF7] border border-[#C9D8EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#4A6FA5] font-mono tabular-nums">
                LAMPIRAN · HAL. {totalPages}
              </div>
              <h3 className="font-display text-lg font-bold text-[#23395B] mt-0.5">
                Tabel Perbandingan Cepat 8 Jenis Teks Kelas 9
              </h3>
              <p className="text-xs text-[#51657F] mt-0.5">
                Rangkuman satu halaman untuk membandingkan fungsi, struktur, dan ciri tense seluruh materi.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenComparisonTable}
              className="px-4 py-2 rounded-xl bg-[#23395B] hover:bg-[#192A45] text-[#FFFDF9] text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Tabel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
