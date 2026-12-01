import { useState } from 'react';
import { Printer, Download, Loader2 } from 'lucide-react';
import {
  BOOK_COVER_IMAGE,
  CHAPTERS,
  ChapterAccent,
  ChapterData,
} from '../data/englishGrade9Book';

interface BookPageViewProps {
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

function getAccentHex(accent: ChapterAccent) {
  if (accent === 'denim') return { bar: '#4A6FA5', soft: '#E8EFF7', text: '#4A6FA5' };
  if (accent === 'yellow') return { bar: '#F0CA6C', soft: '#FCF3D6', text: '#8C6D1F' };
  return { bar: '#7FA1C3', soft: '#E8EFF7', text: '#4A6FA5' };
}

function PageFrame({
  pageNumber,
  totalPages,
  sectionTitle,
  children,
}: {
  pageNumber: number;
  totalPages: number;
  sectionTitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="a4-page book-sheet mx-auto w-full max-w-[794px] min-h-[1123px] bg-[#FFFDF9] border border-[#E2D9C8] rounded-xl overflow-hidden flex flex-col justify-between p-8 sm:p-10 text-[#23395B]">
      <div>
        {/* Running Header */}
        <header className="pb-3 mb-5">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide text-[#51657F]">
            <span>{sectionTitle}</span>
            <span>BUKU DIGITAL BAHASA INGGRIS KELAS 9</span>
          </div>
          <div className="mt-2 grid grid-cols-12 h-1">
            <div className="col-span-5 bg-[#4A6FA5]" />
            <div className="col-span-4 bg-[#7FA1C3]" />
            <div className="col-span-3 bg-[#F0CA6C]" />
          </div>
        </header>

        {children}
      </div>

      {/* Running Footer */}
      <footer className="pt-4 mt-6 border-t border-[#E2D9C8] flex items-center justify-between text-[11px] text-[#51657F]">
        <span>Ringkasan Materi &amp; Contoh Bacaan 1 Paragraf</span>
        <span className="font-mono font-semibold text-[#23395B] tabular-nums">
          Halaman {pageNumber} / {totalPages}
        </span>
      </footer>
    </section>
  );
}

export default function BookPageView({
  onDownloadPdf,
  isGeneratingPdf,
}: BookPageViewProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const totalPages = 2 + CHAPTERS.length * 2 + 1;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-8 px-4 sm:px-6">
      {/* Toolbar (hidden during print) */}
      <div className="no-print max-w-[794px] mx-auto mb-8 bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#23395B]">
            Pratinjau Halaman Buku Cetak (A4 · {totalPages} Halaman)
          </h2>
          <p className="text-sm text-[#51657F] mt-0.5">
            Tata letak siap cetak dengan perpaduan lembut Biru, Kuning, Krem, dan Denim.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl border border-[#4A6FA5] text-[#23395B] hover:bg-[#E8EFF7] text-xs font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Print PDF</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="px-4 py-2 rounded-xl bg-[#4A6FA5] hover:bg-[#38598A] text-[#FFFDF9] text-xs font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{isGeneratingPdf ? 'Menyusun PDF...' : 'Unduh File PDF'}</span>
          </button>
        </div>
      </div>

      {/* A4 Pages Stack */}
      <div className="print-only-container space-y-10">
        {/* PAGE 1: COVER */}
        <section className="a4-page book-sheet mx-auto w-full max-w-[794px] min-h-[1123px] bg-[#FAF6EE] border border-[#E2D9C8] rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-[#23395B] px-10 py-6 text-[#FFFDF9]">
              <p className="text-xs font-semibold tracking-wider text-[#F0CA6C]">
                BUKU DIGITAL PANDUAN BELAJAR SMP / MTs
              </p>
            </div>
            <div className="grid grid-cols-12 h-2">
              <div className="col-span-5 bg-[#4A6FA5]" />
              <div className="col-span-4 bg-[#7FA1C3]" />
              <div className="col-span-3 bg-[#F0CA6C]" />
            </div>

            <div className="px-10 pt-10 pb-6">
              <h1 className="font-display text-5xl font-bold text-[#23395B] leading-[1.12] text-balance">
                Ringkasan Materi Bahasa Inggris Kelas 9
              </h1>
              <p className="mt-4 text-sm font-medium text-[#51657F]">
                Recount · Report · Announcement · Narrative · Procedure · Advertisement · Label · Notice
              </p>

              <div className="mt-8 mx-auto max-w-[430px] aspect-[3/4] bg-[#FFFDF9] p-3 rounded-2xl border border-[#E2D9C8] shadow-sm">
                {!failedImages['cover'] ? (
                  <img
                    src={BOOK_COVER_IMAGE}
                    alt="Sampul Buku Digital Bahasa Inggris Kelas 9"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, cover: true }))}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#23395B] via-[#4A6FA5] to-[#7FA1C3] flex items-center justify-center p-8 text-center text-[#FFFDF9]">
                    <span className="font-display text-3xl font-bold">English Grade 9 Handbook</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-[#23395B] px-10 py-6 text-center text-[#FFFDF9]">
            <p className="text-sm font-semibold">
              8 Bab Materi Inti · 24 Bacaan Contoh 1 Paragraf · Struktur &amp; Kosakata
            </p>
            <p className="text-xs text-[#F0CA6C] mt-1">
              Disusun khusus untuk persiapan ulangan harian, asesmen sumatif, dan ujian akhir SMP/MTs
            </p>
          </div>
        </section>

        {/* PAGE 2: DETAILED TABLE OF CONTENTS */}
        <PageFrame pageNumber={2} totalPages={totalPages} sectionTitle="DAFTAR ISI">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#23395B]">
              Daftar Isi Materi &amp; Bacaan
            </h2>
            <p className="text-sm text-[#51657F] mt-1">
              Memuat 8 bab ringkasan materi, 24 judul bacaan contoh 1 paragraf, serta lampiran tabel perbandingan.
            </p>

            <div className="mt-5 space-y-2.5">
              {CHAPTERS.map((ch, idx) => {
                const startPage = 3 + idx * 2;
                const accent = getAccentHex(ch.accent);
                return (
                  <div
                    key={ch.id}
                    className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E2D9C8]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className="font-mono text-xs font-bold w-9 h-9 rounded-lg flex items-center justify-center shrink-0 tabular-nums mt-0.5"
                        style={{
                          backgroundColor: accent.bar,
                          color: ch.accent === 'yellow' ? '#23395B' : '#FFFDF9',
                        }}
                      >
                        {ch.number}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#23395B]">
                          {ch.title} — <span className="font-sans font-normal text-[#51657F]">{ch.subtitle}</span>
                        </h3>
                        <p className="text-[11px] text-[#51657F] mt-0.5">
                          Bacaan: {ch.examples.map((ex, i) => `${i + 1}. ${ex.title}`).join(' · ')}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#4A6FA5] tabular-nums shrink-0 mt-1">
                      Hal. {startPage}–{startPage + 1}
                    </span>
                  </div>
                );
              })}

              <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#E8EFF7] border border-[#C9D8EA]">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#23395B]">
                    Lampiran: Tabel Perbandingan Cepat 8 Jenis Teks
                  </h3>
                  <p className="text-[11px] text-[#51657F]">
                    Ringkasan komparatif tujuan, struktur, dan kata kunci seluruh materi
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#4A6FA5] tabular-nums shrink-0">
                  Hal. {totalPages}
                </span>
              </div>
            </div>
          </div>
        </PageFrame>

        {/* CHAPTER PAGES (2 PAGES PER CHAPTER) */}
        {CHAPTERS.map((chapter: ChapterData, idx: number) => {
          const summaryPageNum = 3 + idx * 2;
          const examplesPageNum = summaryPageNum + 1;
          const accent = getAccentHex(chapter.accent);

          return (
            <div key={chapter.id} className="space-y-10">
              {/* Chapter Page A: Summary */}
              <PageFrame
                pageNumber={summaryPageNum}
                totalPages={totalPages}
                sectionTitle={`BAB ${chapter.number} · ${chapter.title.toUpperCase()}`}
              >
                <div className="space-y-5">
                  {/* Banner */}
                  <div className="bg-[#23395B] text-[#FFFDF9] rounded-xl p-5 flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-lg font-mono text-lg font-bold flex items-center justify-center shrink-0 tabular-nums"
                      style={{
                        backgroundColor: accent.bar,
                        color: chapter.accent === 'yellow' ? '#23395B' : '#FFFDF9',
                      }}
                    >
                      {chapter.number}
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-[#F0CA6C]">
                        {chapter.category} · {chapter.tenseFocus}
                      </div>
                      <h2 className="font-display text-2xl font-bold mt-0.5">{chapter.title}</h2>
                      <p className="text-xs text-[#DCE5F2]">{chapter.subtitle}</p>
                    </div>
                  </div>

                  {/* Definition + Illustration */}
                  <div className="grid grid-cols-12 gap-4 items-stretch">
                    <div className="col-span-7 bg-[#FAF6EE] border border-[#E2D9C8] rounded-xl p-4">
                      <h3 className="font-display text-sm font-bold text-[#23395B]">
                        Pengertian &amp; Fungsi Sosial
                      </h3>
                      <p className="mt-1.5 text-xs text-[#23395B] leading-relaxed">
                        {chapter.definition}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#4A6FA5] leading-relaxed">
                        Tujuan: {chapter.socialFunction}
                      </p>
                    </div>

                    <div className="col-span-5 bg-[#FAF6EE] border border-[#E2D9C8] rounded-xl p-2 flex items-center justify-center">
                      {!failedImages[chapter.id] ? (
                        <img
                          src={chapter.illustration}
                          alt={chapter.illustrationAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((p) => ({ ...p, [chapter.id]: true }))
                          }
                          className="w-full h-36 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-36 rounded-lg bg-[#E8EFF7] flex items-center justify-center text-xs font-semibold text-[#23395B]">
                          {chapter.title}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Generic Structure */}
                  <div
                    className="rounded-xl p-4 border border-[#E2D9C8]"
                    style={{ backgroundColor: accent.soft }}
                  >
                    <h3 className="font-display text-sm font-bold text-[#23395B] mb-2.5">
                      Struktur Teks (Generic Structure)
                    </h3>
                    <div className="space-y-2">
                      {chapter.genericStructure.map((s, sIdx) => (
                        <div key={s.part} className="flex items-start gap-2.5 text-xs">
                          <span className="font-mono font-bold bg-[#4A6FA5] text-[#FFFDF9] w-5 h-5 rounded flex items-center justify-center shrink-0 tabular-nums">
                            {sIdx + 1}
                          </span>
                          <div>
                            <span className="font-bold text-[#23395B]">{s.part}: </span>
                            <span className="text-[#23395B]">{s.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Language Features & Exam Tips */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#E8EFF7]/75 border border-[#C9D8EA]">
                      <h3 className="font-display text-sm font-bold text-[#23395B] mb-2">
                        Ciri Kebahasaan
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#23395B]">
                        {chapter.languageFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5">
                            <span className="font-mono font-bold text-[#4A6FA5] tabular-nums">
                              {fIdx + 1}.
                            </span>
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FCF3D6]/85 border border-[#E7D39B]">
                      <h3 className="font-display text-sm font-bold text-[#23395B] mb-2">
                        Tips Menjawab Soal
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#23395B]">
                        {chapter.examTips.map((tip, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-1.5">
                            <span className="font-mono font-bold text-[#8C6D1F] tabular-nums">
                              {tIdx + 1}.
                            </span>
                            <span className="leading-snug">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </PageFrame>

              {/* Chapter Page B: 3 One-Paragraph Examples */}
              <PageFrame
                pageNumber={examplesPageNum}
                totalPages={totalPages}
                sectionTitle={`BAB ${chapter.number} · CONTOH BACAAN 1 PARAGRAF`}
              >
                <div className="space-y-3.5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#23395B]">
                      Contoh Bacaan 1 Paragraf: {chapter.title}
                    </h2>
                    <p className="text-xs text-[#51657F]">
                      Tiga bacaan singkat satu paragraf dilengkapi terjemahan, catatan struktur, dan kosakata kunci.
                    </p>
                  </div>

                  {chapter.examples.map((ex, exIdx) => (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-[#E2D9C8] bg-[#FAF6EE]/65 overflow-hidden"
                    >
                      <div
                        className="h-1 w-full"
                        style={{ backgroundColor: accent.bar }}
                      />
                      <div className="p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-bold text-[#23395B]">
                            Contoh {exIdx + 1}: {ex.title}
                          </h3>
                          <span className="text-[11px] font-medium text-[#4A6FA5] shrink-0">
                            {ex.context}
                          </span>
                        </div>

                        <p className="text-[11.5px] leading-[1.55] text-[#23395B]">
                          {ex.paragraph}
                        </p>

                        <p className="text-[10.5px] leading-[1.45] text-[#51657F] italic">
                          Arti: {ex.translation}
                        </p>

                        <div className="pt-1.5 border-t border-[#E2D9C8] flex flex-col gap-1 text-[10.5px]">
                          <div className="text-[#4A6FA5]">
                            <span className="font-bold">Struktur: </span>
                            {ex.structureNotes}
                          </div>
                          <div className="text-[#8C6D1F]">
                            <span className="font-bold">Kosakata: </span>
                            {ex.vocabulary.map((v) => `${v.word} (${v.meaning})`).join(' · ')}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </PageFrame>
            </div>
          );
        })}

        {/* LAST PAGE: COMPARISON CHEAT SHEET */}
        <PageFrame
          pageNumber={totalPages}
          totalPages={totalPages}
          sectionTitle="LAMPIRAN · TABEL PERBANDINGAN"
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23395B]">
              Tabel Ringkas Perbandingan 8 Materi
            </h2>
            <p className="text-xs text-[#51657F] mt-1 mb-5">
              Rangkuman cepat untuk membedakan fungsi sosial, struktur utama, dan ciri tense tiap teks sebelum ujian.
            </p>

            <div className="border border-[#E2D9C8] rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#23395B] text-[#FFFDF9]">
                    <th className="py-2.5 px-3 font-semibold">Materi</th>
                    <th className="py-2.5 px-3 font-semibold">Fungsi Sosial</th>
                    <th className="py-2.5 px-3 font-semibold">Struktur Utama</th>
                    <th className="py-2.5 px-3 font-semibold">Fokus Tense</th>
                  </tr>
                </thead>
                <tbody>
                  {CHAPTERS.map((ch, idx) => (
                    <tr
                      key={ch.id}
                      className={idx % 2 === 0 ? 'bg-[#FFFDF9]' : 'bg-[#FAF6EE]'}
                    >
                      <td className="py-2.5 px-3 font-bold text-[#23395B] align-top border-t border-[#E2D9C8]">
                        <span className="font-mono text-[#4A6FA5] tabular-nums mr-1">
                          {ch.number}.
                        </span>
                        {ch.title}
                      </td>
                      <td className="py-2.5 px-3 text-[#23395B] align-top border-t border-[#E2D9C8]">
                        {ch.socialFunction}
                      </td>
                      <td className="py-2.5 px-3 text-[#51657F] align-top border-t border-[#E2D9C8]">
                        {ch.genericStructure.map((s) => s.part).join(' → ')}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#4A6FA5] align-top border-t border-[#E2D9C8]">
                        {ch.tenseFocus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </PageFrame>
      </div>
    </div>
  );
}
