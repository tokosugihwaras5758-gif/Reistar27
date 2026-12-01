import { useState } from 'react';
import { ArrowRight, BookOpen, FileText, ListOrdered } from 'lucide-react';
import { BOOK_COVER_IMAGE, CHAPTERS, ChapterAccent } from '../data/englishGrade9Book';

interface CoverAndOverviewProps {
  onOpenChapter: (id: string) => void;
  onOpenTableOfContents: () => void;
  onOpenPrintPreview: () => void;
  completedIds: string[];
}

function accentTopBar(accent: ChapterAccent) {
  if (accent === 'denim') return 'bg-[#4A6FA5]';
  if (accent === 'yellow') return 'bg-[#F0CA6C]';
  return 'bg-[#7FA1C3]';
}

function accentNumberBg(accent: ChapterAccent) {
  if (accent === 'denim') return 'bg-[#4A6FA5] text-[#FFFDF9]';
  if (accent === 'yellow') return 'bg-[#F0CA6C] text-[#23395B]';
  return 'bg-[#7FA1C3] text-[#FFFDF9]';
}

export default function CoverAndOverview({
  onOpenChapter,
  onOpenTableOfContents,
  onOpenPrintPreview,
  completedIds,
}: CoverAndOverviewProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      {/* Hero Split */}
      <section className="bg-[#23395B] text-[#FFFDF9] rounded-3xl overflow-hidden border border-[#344E78]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F0CA6C]">
                <span>Buku Digital SMP / MTs</span>
                <span aria-hidden="true">·</span>
                <span>Kelas IX</span>
                <span aria-hidden="true">·</span>
                <span>Edisi Siap Cetak PDF</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-[1.12] text-balance">
                Ringkasan Materi Bahasa Inggris Kelas 9
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#DCE5F2] leading-relaxed max-w-2xl">
                Panduan belajar ringkas bernuansa tenang yang mencakup delapan jenis teks utama—Recount, Report, Announcement, Narrative, Procedure, Advertisement, Label, dan Notice—masing-masing dilengkapi tiga bacaan contoh satu paragraf beserta terjemahan dan analisis struktur.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChapter(CHAPTERS[0].id)}
                  className="px-5 py-3 rounded-xl bg-[#F0CA6C] hover:bg-[#E7BD56] text-[#23395B] text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Mulai Baca Buku</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenTableOfContents}
                  className="px-5 py-3 rounded-xl bg-[#4A6FA5] hover:bg-[#5B81B8] text-[#FFFDF9] text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <ListOrdered className="w-4 h-4" />
                  <span>Lihat Daftar Isi</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenPrintPreview}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFFDF9] text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Pratinjau PDF (19 Hal.)</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-3 gap-6">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#F0CA6C] tabular-nums">
                  8 Bab
                </div>
                <div className="text-xs text-[#C9D8EA] mt-0.5">Materi Inti Kelas 9</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#FFFDF9] tabular-nums">
                  24 Teks
                </div>
                <div className="text-xs text-[#C9D8EA] mt-0.5">Contoh Bacaan 1 Paragraf</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#A5C4E3] tabular-nums">
                  19 Hal.
                </div>
                <div className="text-xs text-[#C9D8EA] mt-0.5">Siap Cetak &amp; Unduh PDF</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF6EE] p-6 sm:p-10 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-[#E2D9C8]">
            <div className="w-full max-w-[340px] aspect-[3/4] bg-[#FFFDF9] p-3 rounded-2xl border border-[#E2D9C8] shadow-md">
              {!coverFailed ? (
                <img
                  src={BOOK_COVER_IMAGE}
                  alt="Ilustrasi Sampul Buku Digital Bahasa Inggris Kelas 9"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#23395B] via-[#4A6FA5] to-[#7FA1C3] flex flex-col items-center justify-center p-6 text-center text-[#FFFDF9]">
                  <BookOpen className="w-12 h-12 text-[#F0CA6C] mb-3" />
                  <span className="font-display text-2xl font-bold">English Grade 9</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 h-2">
          <div className="col-span-5 bg-[#4A6FA5]" />
          <div className="col-span-4 bg-[#7FA1C3]" />
          <div className="col-span-3 bg-[#F0CA6C]" />
        </div>
      </section>

      {/* Chapter Directory Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23395B]">
              Daftar Isi Ringkas
            </h2>
            <p className="text-sm text-[#51657F] mt-1">
              Pilih salah satu bab di bawah ini untuk membaca ringkasan materi dan tiga bacaan contoh 1 paragraf.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-[#51657F] tabular-nums">
              Progres belajar: {completedIds.length} / {CHAPTERS.length} bab selesai
            </span>
            <button
              type="button"
              onClick={onOpenTableOfContents}
              className="text-xs font-semibold text-[#4A6FA5] hover:underline whitespace-nowrap cursor-pointer"
            >
              Daftar Isi Lengkap →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CHAPTERS.map((ch) => {
            const done = completedIds.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                className="group text-left bg-[#FFFDF9] border border-[#E2D9C8] hover:border-[#4A6FA5] rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A6FA5]"
              >
                <div>
                  <div className={`h-1.5 w-full ${accentTopBar(ch.accent)}`} />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md tabular-nums ${accentNumberBg(
                          ch.accent
                        )}`}
                      >
                        BAB {ch.number}
                      </span>
                      <span className="text-xs text-[#51657F]">
                        {done ? 'Selesai' : '3 Paragraf'}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#23395B] mt-4 group-hover:text-[#4A6FA5] transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs font-medium text-[#4A6FA5] mt-1">{ch.subtitle}</p>
                    <p className="text-sm text-[#51657F] mt-3 line-clamp-3 leading-relaxed">
                      {ch.definition}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#FAF6EE] border-t border-[#E2D9C8] flex items-center justify-between text-xs font-semibold text-[#23395B]">
                  <span className="truncate pr-2">{ch.tenseFocus}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#4A6FA5] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
