import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, ChapterAccent, ChapterData } from '../data/englishGrade9Book';

interface InteractiveReaderProps {
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

function accentClasses(accent: ChapterAccent) {
  if (accent === 'denim') {
    return {
      topBar: 'bg-[#4A6FA5]',
      badgeBg: 'bg-[#4A6FA5] text-[#FFFDF9]',
      softSurface: 'bg-[#E8EFF7]',
      accentText: 'text-[#4A6FA5]',
    };
  }
  if (accent === 'yellow') {
    return {
      topBar: 'bg-[#F0CA6C]',
      badgeBg: 'bg-[#F0CA6C] text-[#23395B]',
      softSurface: 'bg-[#FCF3D6]',
      accentText: 'text-[#8C6D1F]',
    };
  }
  return {
    topBar: 'bg-[#7FA1C3]',
    badgeBg: 'bg-[#7FA1C3] text-[#FFFDF9]',
    softSurface: 'bg-[#E8EFF7]',
    accentText: 'text-[#4A6FA5]',
  };
}

export default function InteractiveReader({
  activeChapterId,
  onSelectChapter,
  completedIds,
  onToggleComplete,
}: InteractiveReaderProps) {
  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const chapter: ChapterData = CHAPTERS[activeIndex];
  const styles = accentClasses(chapter.accent);

  const [exampleMode, setExampleMode] = useState<'single' | 'all'>('all');
  const [selectedExampleIndex, setSelectedExampleIndex] = useState<number>(0);
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const handleSelectChapter = (id: string) => {
    stopSpeech();
    setSelectedExampleIndex(0);
    onSelectChapter(id);
  };

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const visibleExamples =
    exampleMode === 'all'
      ? chapter.examples
      : [chapter.examples[selectedExampleIndex] ?? chapter.examples[0]];

  const selectedQuizAnswer = quizAnswers[chapter.id];
  const isCompleted = completedIds.includes(chapter.id);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: Daftar Bab */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-5">
          <div className="flex items-center justify-between pb-4 border-b border-[#E2D9C8]">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#23395B]">Daftar Bab Materi</h2>
              <p className="text-xs text-[#51657F] mt-0.5 tabular-nums">
                {completedIds.length} dari {CHAPTERS.length} bab selesai dibaca
              </p>
            </div>
          </div>

          <div className="mt-3 h-2 w-full bg-[#F2ECE0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4A6FA5] transition-all duration-300"
              style={{ width: `${(completedIds.length / CHAPTERS.length) * 100}%` }}
            />
          </div>

          <nav aria-label="Navigasi Bab Buku" className="mt-4 space-y-1.5">
            {CHAPTERS.map((ch) => {
              const isActive = ch.id === chapter.id;
              const done = completedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A6FA5] ${
                    isActive
                      ? 'bg-[#23395B] text-[#FFFDF9]'
                      : 'hover:bg-[#FAF6EE] text-[#23395B]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums shrink-0 w-6 text-center py-0.5 rounded-md ${
                        isActive
                          ? 'bg-[#F0CA6C] text-[#23395B]'
                          : 'bg-[#E8EFF7] text-[#23395B]'
                      }`}
                    >
                      {ch.number}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{ch.title}</div>
                      <div
                        className={`text-xs truncate ${
                          isActive ? 'text-[#C9D8EA]' : 'text-[#51657F]'
                        }`}
                      >
                        {ch.category}
                      </div>
                    </div>
                  </div>
                  {done && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#F0CA6C]' : 'text-[#4A6FA5]'
                      }`}
                      aria-label="Sudah selesai"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Main Content: Digital Book Chapter Page */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-8">
          {/* Chapter Hero Header */}
          <div className="bg-[#23395B] text-[#FFFDF9] rounded-2xl overflow-hidden border border-[#344E78]">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F0CA6C]">
                    <span className="font-mono tabular-nums">BAB {chapter.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>3 Contoh Paragraf</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-bold mt-3 text-balance">
                    {chapter.title}
                  </h1>
                  <p className="text-[#DCE5F2] text-base mt-2 leading-relaxed">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#DCE5F2]">
                    <span className="text-[#F0CA6C] font-semibold">Fokus Tata Bahasa:</span>{' '}
                    <span className="font-mono">{chapter.tenseFocus}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleComplete(chapter.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                      isCompleted
                        ? 'bg-[#F0CA6C] text-[#23395B]'
                        : 'bg-white/10 text-[#FFFDF9] hover:bg-white/20'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai'}</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 bg-[#4A6FA5] min-h-[210px] relative">
                {!failedImages[chapter.id] ? (
                  <img
                    src={chapter.illustration}
                    alt={chapter.illustrationAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [chapter.id]: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#4A6FA5] to-[#23395B]">
                    <BookOpen className="w-10 h-10 text-[#F0CA6C] mb-2" />
                    <span className="font-display text-sm text-[#FFFDF9]">{chapter.title}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 h-1.5">
              <div className="bg-[#4A6FA5]" />
              <div className="bg-[#7FA1C3]" />
              <div className="bg-[#F0CA6C]" />
            </div>
          </div>

          {/* Section 1: Pengertian & Fungsi Sosial */}
          <section className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl overflow-hidden">
            <div className={`h-1.5 w-full ${styles.topBar}`} />
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#23395B]">
                  01. Pengertian &amp; Fungsi Sosial
                </h2>
                <p className="mt-3 text-[#23395B] leading-relaxed">{chapter.definition}</p>
                <div className={`mt-4 p-4 rounded-xl ${styles.softSurface} border border-[#E2D9C8]`}>
                  <div className="text-xs font-semibold text-[#23395B]">Tujuan Teks (Social Function)</div>
                  <p className="mt-1 text-sm text-[#23395B] leading-relaxed">
                    {chapter.socialFunction}
                  </p>
                </div>
              </div>

              {/* Section 2: Generic Structure */}
              <div className="pt-6 border-t border-[#E2D9C8]">
                <h2 className="font-display text-xl font-bold text-[#23395B]">
                  02. Struktur Teks (Generic Structure)
                </h2>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapter.genericStructure.map((item, idx) => (
                    <div
                      key={item.part}
                      className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E2D9C8]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md tabular-nums ${styles.badgeBg}`}>
                          0{idx + 1}
                        </span>
                        <h3 className="font-semibold text-[#23395B] text-sm">{item.part}</h3>
                      </div>
                      <p className="mt-2 text-sm text-[#51657F] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Ciri Kebahasaan & Tips Ujian */}
              <div className="pt-6 border-t border-[#E2D9C8] grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#E8EFF7]/75 border border-[#C9D8EA]">
                  <h3 className="font-display text-lg font-bold text-[#23395B]">
                    03. Ciri Kebahasaan
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#23395B]">
                    {chapter.languageFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#4A6FA5] mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#FCF3D6]/85 border border-[#E7D39B]">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-[#4A6FA5] shrink-0" />
                    <h3 className="font-display text-lg font-bold text-[#23395B]">
                      Tips Jitu Soal Ujian
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#23395B]">
                    {chapter.examTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#8C6D1F] mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Beberapa Bacaan Contoh 1 Paragraf */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#23395B]">
                  04. Bacaan Contoh 1 Paragraf ({chapter.examples.length} Teks)
                </h2>
                <p className="text-sm text-[#51657F] mt-0.5">
                  Baca setiap paragraf utuh beserta terjemahan, analisis struktur, dan kosakata pentingnya.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 p-1 bg-[#F2ECE0] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setExampleMode('all')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      exampleMode === 'all'
                        ? 'bg-[#23395B] text-[#FFFDF9]'
                        : 'text-[#23395B] hover:bg-[#FFFDF9]/60'
                    }`}
                  >
                    Semua (3)
                  </button>
                  <button
                    type="button"
                    onClick={() => setExampleMode('single')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      exampleMode === 'single'
                        ? 'bg-[#23395B] text-[#FFFDF9]'
                        : 'text-[#23395B] hover:bg-[#FFFDF9]/60'
                    }`}
                  >
                    Fokus Satu
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTranslations((v) => !v)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[#E2D9C8] bg-[#FAF6EE] text-[#23395B] hover:bg-[#F2ECE0] transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {showTranslations ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Sembunyikan Arti</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Tampilkan Arti</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {exampleMode === 'single' && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {chapter.examples.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExampleIndex(idx)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      selectedExampleIndex === idx
                        ? 'bg-[#4A6FA5] text-[#FFFDF9] border-[#4A6FA5]'
                        : 'bg-[#FFFDF9] text-[#23395B] border-[#E2D9C8] hover:bg-[#FAF6EE]'
                    }`}
                  >
                    Contoh {idx + 1}: {ex.title}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-5">
              {visibleExamples.map((ex) => {
                const actualNumber = chapter.examples.findIndex((item) => item.id === ex.id) + 1;
                const isSpeaking = speakingId === ex.id;

                return (
                  <div
                    key={ex.id}
                    className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl overflow-hidden"
                  >
                    <div className="px-6 py-4 bg-[#FAF6EE] border-b border-[#E2D9C8] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#51657F]">
                          <span className="font-mono font-bold text-[#4A6FA5] tabular-nums">
                            Contoh {actualNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ex.context}</span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#23395B] mt-0.5">
                          {ex.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSpeak(ex.id, ex.paragraph)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSpeaking
                            ? 'bg-[#23395B] text-[#FFFDF9]'
                            : 'bg-[#E8EFF7] text-[#23395B] hover:bg-[#D7E4F3]'
                        }`}
                      >
                        {isSpeaking ? (
                          <>
                            <VolumeX className="w-4 h-4" />
                            <span>Hentikan Suara</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4" />
                            <span>Dengarkan Bacaan</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-6 space-y-5">
                      <p className="text-[16px] leading-[1.75] text-[#23395B] font-normal">
                        {ex.paragraph}
                      </p>

                      {showTranslations && (
                        <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E2D9C8]">
                          <div className="text-xs font-semibold text-[#51657F]">
                            Terjemahan Ringkas Bahasa Indonesia
                          </div>
                          <p className="mt-1.5 text-sm text-[#3E526D] leading-relaxed">
                            {ex.translation}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 border-t border-[#E2D9C8]">
                        <div className="md:col-span-7">
                          <div className="text-xs font-semibold text-[#4A6FA5]">
                            Analisis Struktur Teks
                          </div>
                          <p className="mt-1 text-sm text-[#51657F] leading-relaxed">
                            {ex.structureNotes}
                          </p>
                        </div>
                        <div className="md:col-span-5">
                          <div className="text-xs font-semibold text-[#8C6D1F]">
                            Kosakata Kunci
                          </div>
                          <dl className="mt-1.5 space-y-1 text-sm">
                            {ex.vocabulary.map((v) => (
                              <div key={v.word} className="flex justify-between gap-2 text-xs sm:text-sm">
                                <dt className="font-semibold text-[#23395B]">{v.word}</dt>
                                <dd className="text-[#51657F] text-right">{v.meaning}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 5: Quick Self-Check Quiz */}
          <section className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#23395B]">
              05. Uji Pemahaman Singkat
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#23395B]">
              {chapter.quiz.question}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {chapter.quiz.options.map((opt, idx) => {
                const isSelected = selectedQuizAnswer === idx;
                const hasAnswered = selectedQuizAnswer !== undefined;
                const isCorrect = idx === chapter.quiz.correctIndex;

                let btnClass =
                  'bg-[#FAF6EE] border-[#E2D9C8] text-[#23395B] hover:bg-[#F2ECE0]';
                if (hasAnswered) {
                  if (isCorrect) {
                    btnClass = 'bg-[#E8EFF7] border-[#4A6FA5] text-[#23395B]';
                  } else if (isSelected && !isCorrect) {
                    btnClass = 'bg-[#FCF3D6] border-[#E7D39B] text-[#6B5010]';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setQuizAnswers((prev) => ({ ...prev, [chapter.id]: idx }))
                    }
                    className={`p-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${btnClass}`}
                  >
                    <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {selectedQuizAnswer !== undefined && (
              <div
                className={`mt-4 p-4 rounded-xl border flex items-start gap-3 ${
                  selectedQuizAnswer === chapter.quiz.correctIndex
                    ? 'bg-[#E8EFF7] border-[#4A6FA5] text-[#23395B]'
                    : 'bg-[#FCF3D6] border-[#E7D39B] text-[#6B5010]'
                }`}
              >
                {selectedQuizAnswer === chapter.quiz.correctIndex ? (
                  <CheckCircle2 className="w-5 h-5 text-[#4A6FA5] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#8C6D1F] shrink-0 mt-0.5" />
                )}
                <div className="text-sm">
                  <div className="font-bold">
                    {selectedQuizAnswer === chapter.quiz.correctIndex
                      ? 'Benar! Pemahamanmu tepat.'
                      : 'Belum tepat. Coba perhatikan penjelasannya:'}
                  </div>
                  <p className="mt-0.5">{chapter.quiz.explanation}</p>
                </div>
              </div>
            )}
          </section>

          {/* Bottom Chapter Navigation */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => handleSelectChapter(CHAPTERS[activeIndex - 1].id)}
              className="px-4 py-2.5 rounded-xl border border-[#E2D9C8] bg-[#FFFDF9] text-[#23395B] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F2ECE0] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Bab Sebelumnya</span>
            </button>

            <span className="text-xs font-mono text-[#51657F] tabular-nums">
              Bab {activeIndex + 1} / {CHAPTERS.length}
            </span>

            <button
              type="button"
              disabled={activeIndex === CHAPTERS.length - 1}
              onClick={() => handleSelectChapter(CHAPTERS[activeIndex + 1].id)}
              className="px-4 py-2.5 rounded-xl bg-[#4A6FA5] text-[#FFFDF9] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#38598A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Bab Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
