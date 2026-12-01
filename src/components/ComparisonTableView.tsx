import { ArrowRight } from 'lucide-react';
import { CHAPTERS } from '../data/englishGrade9Book';

interface ComparisonTableViewProps {
  onOpenChapter: (id: string) => void;
}

export default function ComparisonTableView({ onOpenChapter }: ComparisonTableViewProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#FFFDF9] border border-[#E2D9C8] rounded-2xl p-6 sm:p-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#23395B]">
          Tabel Perbandingan Cepat 8 Materi Kelas 9
        </h1>
        <p className="text-sm text-[#51657F] mt-1.5 max-w-3xl">
          Gunakan ringkasan komparatif ini untuk membedakan fungsi sosial, susunan struktur teks, serta ciri tata bahasa masing-masing jenis bacaan sebelum menghadapi ujian.
        </p>

        <div className="mt-6 overflow-x-auto border border-[#E2D9C8] rounded-xl">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#23395B] text-[#FFFDF9] text-xs font-semibold">
                <th className="py-3.5 px-4">Bab &amp; Jenis Teks</th>
                <th className="py-3.5 px-4">Fungsi Sosial (Tujuan)</th>
                <th className="py-3.5 px-4">Struktur Teks (Generic Structure)</th>
                <th className="py-3.5 px-4">Fokus Tense &amp; Kata Kunci</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {CHAPTERS.map((ch, idx) => (
                <tr
                  key={ch.id}
                  className={idx % 2 === 0 ? 'bg-[#FFFDF9]' : 'bg-[#FAF6EE]'}
                >
                  <td className="py-4 px-4 align-top border-t border-[#E2D9C8]">
                    <div className="font-mono text-xs font-bold text-[#4A6FA5] tabular-nums">
                      BAB {ch.number}
                    </div>
                    <div className="font-display text-base font-bold text-[#23395B] mt-0.5">
                      {ch.title}
                    </div>
                    <div className="text-xs text-[#51657F] mt-0.5">{ch.category}</div>
                  </td>
                  <td className="py-4 px-4 align-top border-t border-[#E2D9C8] text-[#23395B] leading-relaxed max-w-xs">
                    {ch.socialFunction}
                  </td>
                  <td className="py-4 px-4 align-top border-t border-[#E2D9C8] text-[#51657F]">
                    <ol className="space-y-1 text-xs">
                      {ch.genericStructure.map((s, sIdx) => (
                        <li key={s.part}>
                          <span className="font-mono font-semibold text-[#23395B] tabular-nums mr-1">
                            {sIdx + 1}.
                          </span>
                          <span className="font-medium text-[#23395B]">{s.part}</span>
                        </li>
                      ))}
                    </ol>
                  </td>
                  <td className="py-4 px-4 align-top border-t border-[#E2D9C8]">
                    <div className="text-xs font-semibold text-[#4A6FA5]">
                      {ch.tenseFocus}
                    </div>
                    <div className="text-xs text-[#51657F] mt-1.5 leading-relaxed">
                      {ch.examTips[0]}
                    </div>
                  </td>
                  <td className="py-4 px-4 align-top border-t border-[#E2D9C8] text-right">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8EFF7] hover:bg-[#4A6FA5] text-[#23395B] hover:text-[#FFFDF9] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Buka Bab</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
