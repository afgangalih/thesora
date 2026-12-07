import { router } from '@inertiajs/react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { formatDateId, getChapterStatusPillClass } from '@/lib/formatters';
import { CHAPTER_STATUS_SCORE_MAP, type ChapterItem } from '@/types/thesis';

interface ChapterStatusMatrixCardProps {
    chapters: ChapterItem[];
    overallProgress: number;
    globalSearch: string;
}

const STATUS_OPTIONS = Object.keys(CHAPTER_STATUS_SCORE_MAP) as Array<ChapterItem['status']>;

export function ChapterStatusMatrixCard({
    chapters,
    overallProgress,
    globalSearch,
}: ChapterStatusMatrixCardProps) {
    const filteredChapters = chapters.filter(
        (ch) =>
            !globalSearch.trim() ||
            ch.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
            ch.code.toLowerCase().includes(globalSearch.toLowerCase()),
    );

    const handleStatusChange = (chapterId: number, status: string) => {
        router.patch(
            route('chapters.status', chapterId),
            { status },
            { preserveScroll: true },
        );
    };

    return (
        <div className="xl:col-span-7 bg-white rounded-[24px] p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)]">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-[#191834]">Matrix Status Per Bab</h3>
                <span className="px-3 py-1 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] text-xs font-bold">
                    Total {overallProgress}%
                </span>
            </div>

            <div className="space-y-2.5">
                {filteredChapters.map((ch) => {
                    const pct = CHAPTER_STATUS_SCORE_MAP[ch.status] ?? 0;
                    const barColor =
                        ch.status === 'ACC'
                            ? '#5BB996'
                            : ch.status === 'Revisi'
                            ? '#E05263'
                            : '#6C6CE5';

                    return (
                        <div
                            key={ch.id}
                            className="rounded-2xl px-4 py-3 bg-[#FAFBFD] hover:bg-white border border-[#ECEEF6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                        >
                            <div className="min-w-[180px]">
                                <p className="text-xs font-bold text-[#191834]">
                                    {ch.code} — {ch.name}
                                </p>
                                <p className="text-[10px] text-[#8E92A4]">
                                    {ch.dosen_label || 'Dosbing 1 & 2'} •{' '}
                                    {ch.status === 'Not Started'
                                        ? 'Belum dimulai'
                                        : formatDateId(ch.updated_at)}
                                </p>
                            </div>

                            <div className="flex items-center gap-2.5 flex-1 max-w-[170px]">
                                <span className="text-[11px] font-bold text-[#191834] w-8 text-right">
                                    {pct}%
                                </span>
                                <div className="flex-1 h-1.5 rounded-full bg-[#ECEEFE] overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{ width: `${pct}%`, backgroundColor: barColor }}
                                    />
                                </div>
                            </div>

                            <div className="w-36 shrink-0">
                                <Select
                                    value={ch.status}
                                    onValueChange={(val) => handleStatusChange(ch.id, val)}
                                >
                                    <SelectTrigger
                                        className={`h-8 text-[11px] font-bold px-2.5 py-1 rounded-xl border ${getChapterStatusPillClass(
                                            ch.status,
                                        )}`}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {STATUS_OPTIONS.map((st) => (
                                            <SelectItem key={st} value={st}>
                                                {st}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

