import { MetricRing } from '@/Components/shared/MetricRing';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { CHAPTER_SUBCHAPTERS, type ParagraphItem } from '@/types/thesis';

interface DocumentOutlineSidebarProps {
    paragraphs: ParagraphItem[];
    selectedChapter: string;
    selectedSubChapter: string;
    subReadyPct: number;
    sourceFilter: string;
    onSelectChapter: (chapter: string) => void;
    onSelectSubChapter: (chapter: string, subChapter: string) => void;
    onSourceFilterChange: (source: string) => void;
}

export function DocumentOutlineSidebar({
    paragraphs,
    selectedChapter,
    selectedSubChapter,
    subReadyPct,
    sourceFilter,
    onSelectChapter,
    onSelectSubChapter,
    onSourceFilterChange,
}: DocumentOutlineSidebarProps) {
    return (
        <aside className="hidden md:block w-60 shrink-0 bg-white rounded-[22px] p-4 shadow-[0_10px_28px_-12px_rgba(25,24,52,0.06)] sticky top-6 space-y-4">
            <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Daftar Isi Skripsi
                </span>
                <MetricRing percentage={subReadyPct} color="#5BB996" size={32} strokeWidth={3.5} />
            </div>

            <div className="space-y-3">
                {Object.entries(CHAPTER_SUBCHAPTERS).map(([chName, subs]) => {
                    const isChSelected = selectedChapter === chName;
                    return (
                        <div key={chName} className="space-y-1">
                            <button
                                type="button"
                                onClick={() => onSelectChapter(chName)}
                                className={`w-full text-left px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                                    isChSelected
                                        ? 'text-[#191834] bg-[#F7F8FC]'
                                        : 'text-[#6E7287] hover:text-[#191834]'
                                }`}
                            >
                                {chName}
                            </button>

                            <div className="pl-2.5 border-l border-[#ECEEF6] ml-2 space-y-0.5">
                                {subs.map((sub) => {
                                    const activeSub = isChSelected && selectedSubChapter === sub;
                                    const subRevs = paragraphs.filter(
                                        (p) =>
                                            p.chapter_name === chName &&
                                            p.sub_chapter === sub &&
                                            p.status === 'Revisi',
                                    ).length;

                                    return (
                                        <button
                                            type="button"
                                            key={sub}
                                            onClick={() => onSelectSubChapter(chName, sub)}
                                            className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                                activeSub
                                                    ? 'bg-[#EFEFFD] text-[#6C6CE5] font-bold'
                                                    : 'text-[#6E7287] hover:bg-[#F7F8FC] hover:text-[#191834] font-medium'
                                            }`}
                                        >
                                            <span className="truncate">{sub}</span>
                                            {subRevs > 0 && (
                                                <span className="px-1.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[9px] font-bold shrink-0">
                                                    {subRevs}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="pt-3 border-t border-[#F0F1F8] space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#8E92A4] px-1">
                    Filter Sumber Revisi
                </label>
                <Select value={sourceFilter} onValueChange={onSourceFilterChange}>
                    <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Semua Sumber</SelectItem>
                        <SelectItem value="Dosbing 1">Dosbing 1</SelectItem>
                        <SelectItem value="Dosbing 2">Dosbing 2</SelectItem>
                        <SelectItem value="Mandiri">Mandiri</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </aside>
    );
}

