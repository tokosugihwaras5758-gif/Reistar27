import { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { CHAPTERS } from './data/englishGrade9Book';
import CoverAndOverview from './components/CoverAndOverview';
import TableOfContentsView from './components/TableOfContentsView';
import InteractiveReader from './components/InteractiveReader';
import BookPageView from './components/BookPageView';
import ComparisonTableView from './components/ComparisonTableView';
import { generateGrade9EnglishPdf } from './utils/pdfExport';

type AppTab = 'cover' | 'toc' | 'reader' | 'print' | 'table';

const STORAGE_KEY = 'english_grade9_completed_chapters_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('cover');
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const handleOpenChapter = (id: string) => {
    setActiveChapterId(id);
    setActiveTab('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfNotice(null);
    try {
      await generateGrade9EnglishPdf();
      setPdfNotice('File PDF berhasil dibuat dan diunduh.');
    } catch {
      setPdfNotice('Gagal membuat PDF otomatis. Gunakan tombol Cetak / Print PDF di menu Pratinjau PDF.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'cover', label: 'Sampul' },
    { id: 'toc', label: 'Daftar Isi' },
    { id: 'reader', label: 'Mode Baca' },
    { id: 'print', label: 'Pratinjau PDF' },
    { id: 'table', label: 'Tabel Ringkas' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#23395B] flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-sm border-b border-[#E2D9C8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavigateTab('cover')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#23395B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            English 9 Digital Book
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#4A6FA5] text-[#23395B] font-semibold'
                      : 'border-transparent text-[#51657F] hover:text-[#23395B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="px-4 py-2 text-xs font-semibold text-[#FFFDF9] bg-[#4A6FA5] hover:bg-[#38598A] rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isGeneratingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isGeneratingPdf ? 'Memproses...' : 'Unduh PDF'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Secondary Tab Bar */}
        <div className="md:hidden border-t border-[#E2D9C8] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto bg-[#FAF6EE]">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#23395B] text-[#FFFDF9]'
                    : 'text-[#51657F]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Feedback banner after PDF export */}
      {pdfNotice && (
        <div className="no-print bg-[#E8EFF7] border-b border-[#C9D8EA] px-4 py-2.5 text-center text-xs sm:text-sm font-medium text-[#23395B]">
          <span>{pdfNotice}</span>
          <button
            type="button"
            onClick={() => setPdfNotice(null)}
            className="ml-3 underline text-[#4A6FA5] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Main Stage */}
      <main className="flex-1">
        {activeTab === 'cover' && (
          <CoverAndOverview
            onOpenChapter={handleOpenChapter}
            onOpenTableOfContents={() => handleNavigateTab('toc')}
            onOpenPrintPreview={() => handleNavigateTab('print')}
            completedIds={completedIds}
          />
        )}

        {activeTab === 'toc' && (
          <TableOfContentsView
            onOpenChapter={handleOpenChapter}
            onOpenPrintPreview={() => handleNavigateTab('print')}
            onOpenComparisonTable={() => handleNavigateTab('table')}
            completedIds={completedIds}
          />
        )}

        {activeTab === 'reader' && (
          <InteractiveReader
            activeChapterId={activeChapterId}
            onSelectChapter={setActiveChapterId}
            completedIds={completedIds}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {activeTab === 'print' && (
          <BookPageView
            onDownloadPdf={handleDownloadPdf}
            isGeneratingPdf={isGeneratingPdf}
          />
        )}

        {activeTab === 'table' && (
          <ComparisonTableView onOpenChapter={handleOpenChapter} />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-[#E2D9C8] bg-[#FFFDF9] mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#51657F]">
          <span>
            Buku Digital Ringkasan Materi Bahasa Inggris Kelas 9 · 8 Bab Materi &amp; 24 Contoh Paragraf
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigateTab('toc')}
              className="hover:text-[#23395B] transition-colors cursor-pointer"
            >
              Daftar Isi
            </button>
            <button
              type="button"
              onClick={() => handleNavigateTab('print')}
              className="hover:text-[#23395B] transition-colors cursor-pointer"
            >
              Pratinjau Cetak A4
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="text-[#4A6FA5] font-semibold hover:underline cursor-pointer"
            >
              Unduh PDF Lengkap
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
