import { useState } from 'react';
import { router } from '@inertiajs/react';
import { FileText, Plus } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { computeWordDiff } from '@/lib/wordDiff';
import type { ParagraphItem } from '@/types/thesis';

interface FlowingDocumentSheetProps {
    selectedChapter: string;
    selectedSubChapter: string;
    paragraphs: ParagraphItem[];
    activeParagraphId: number | null;
    diffDrawerOpen: boolean;
    trackChangesMode: boolean;
    hasActiveFilter: boolean;
    onSelectParagraph: (paragraph: ParagraphItem) => void;
    onAddInlineParagraph: () => void;
    onResetFilters: () => void;
    onOpenWordSplit: () => void;
}

export function FlowingDocumentSheet({
    selectedChapter,
    selectedSubChapter,
    paragraphs,
    activeParagraphId,
    diffDrawerOpen,
    trackChangesMode,
    hasActiveFilter,
    onSelectParagraph,
    onAddInlineParagraph,
    onResetFilters,
    onOpenWordSplit,
}: FlowingDocumentSheetProps) {
    const [markingId, setMarkingId] = useState<number | null>(null);
    const [revSource, setRevSource] = useState<'Dosbing 1' | 'Dosbing 2' | 'Mandiri'>('Dosbing 1');
    const [revNote, setRevNote] = useState('');

    const handleConfirmMarkRevision = (paragraphId: number) => {
        if (!revNote.trim()) return;
        router.patch(
            route('paragraphs.mark-revision', paragraphId),
            {
                revision_source: revSource,
                revision_note: revNote.trim(),
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setMarkingId(null);
                    setRevNote('');
                },
            },
        );
    };

    return (
        <main className="flex-1 min-w-0">
            <div className="bg-white rounded-[26px] shadow-[0_14px_40px_-14px_rgba(25,24,52,0.08)] border border-[#ECEEF6] max-w-[820px] mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-12 min-h-[680px]">
                {/* Document Header inside Paper */}
                <div className="pb-6 mb-7 border-b border-[#F0F1F8] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-[#6C6CE5] mb-1">
                            {selectedChapter}
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#191834] tracking-tight">
                            {selectedSubChapter}
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        {trackChangesMode ? (
                            <>
                                <span className="px-2 py-0.5 rounded-md bg-[#FFE4E6] text-[#BE123C] line-through font-semibold">
                                    Dihapus
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#15803D] font-semibold">
                                    Ditambahkan
                                </span>
                            </>
                        ) : (
                            <span className="text-[#8E92A4]">
                                Mode Baca Bersih • Klik paragraf untuk edit
                            </span>
                        )}
                    </div>
                </div>

                {/* Flowing Paragraphs */}
                {paragraphs.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                        <FileText className="w-9 h-9 text-[#CBD0E4] mx-auto" />
                        <p className="text-sm font-bold text-[#191834]">
                            Sub-bab ini belum memiliki paragraf
                        </p>
                        <p className="text-xs text-[#8E92A4] max-w-sm mx-auto">
                            Kamu bisa langsung unggah file <strong>.docx</strong>, tempel teks dari
                            Word, atau mulai menulis paragraf baru di bawah ini.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 pt-2">
                            <button
                                type="button"
                                onClick={onOpenWordSplit}
                                className="px-4 py-2 rounded-xl bg-[#6C6CE5] text-white text-xs font-bold cursor-pointer"
                            >
                                Tempel Teks Word
                            </button>
                            <button
                                type="button"
                                onClick={onAddInlineParagraph}
                                className="px-4 py-2 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] text-xs font-bold cursor-pointer"
                            >
                                + Tulis Paragraf Baru
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {paragraphs.map((para) => {
                            const isRev = para.status === 'Revisi';
                            const isSelected = diffDrawerOpen && activeParagraphId === para.id;
                            const isMarking = markingId === para.id;

                            const compareBase = isRev
                                ? para.original_text
                                : para.previous_text || para.original_text;
                            const paraTokens = computeWordDiff(compareBase, para.current_text);
                            const paraAdded = paraTokens.filter((t) => t.type === 'added').length;
                            const paraRemoved = paraTokens.filter((t) => t.type === 'removed').length;
                            const hasTrackedChanges = paraAdded > 0 || paraRemoved > 0;

                            return (
                                <div
                                    key={para.id}
                                    onClick={() => onSelectParagraph(para)}
                                    className={`group relative rounded-2xl px-4 sm:px-5 py-3.5 transition-all cursor-pointer border-l-[3px] ${
                                        isSelected
                                            ? 'bg-[#EFEFFD]/75 border-l-[#6C6CE5] ring-1 ring-[#6C6CE5]/25'
                                            : isRev
                                            ? 'bg-[#FFFBEB] border-l-[#D97706] hover:bg-[#FEF3C7]/60'
                                            : hasTrackedChanges && trackChangesMode
                                            ? 'bg-[#F8FAFC] border-l-[#10B981] hover:bg-[#F1F5F9]'
                                            : 'bg-transparent border-l-transparent hover:bg-[#F7F8FC] hover:border-l-[#CBD0E4]'
                                    }`}
                                >
                                    {/* Floating Meta Bar */}
                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-2 mb-1.5 transition-opacity ${
                                            isRev || isSelected || (hasTrackedChanges && trackChangesMode)
                                                ? 'opacity-100'
                                                : 'opacity-0 group-hover:opacity-100'
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                                            <span className="text-[#8E92A4]">#P{para.paragraph_number}</span>
                                            <span className="text-[#CBD0E4]">•</span>
                                            <span className="text-[#8E92A4]">v{para.version}</span>
                                            {isRev ? (
                                                <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309]">
                                                    Revisi • {para.revision_source || 'Mandiri'}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 rounded-full bg-[#E9F8F2] text-[#2F8F6B]">
                                                    ACC
                                                </span>
                                            )}
                                            {hasTrackedChanges && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[10px]">
                                                    <span className="text-[#15803D]">+{paraAdded}</span>
                                                    <span className="text-[#CBD0E4]">/</span>
                                                    <span className="text-[#BE123C]">-{paraRemoved} kata</span>
                                                </span>
                                            )}
                                        </div>

                                        <div
                                            className="flex items-center gap-1.5"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            {!isRev && (
                                                <button
                                                    type="button"
                                                    onClick={() => setMarkingId(isMarking ? null : para.id)}
                                                    className="px-2 py-0.5 rounded-lg bg-white border border-[#ECEEF6] hover:border-[#D97706] text-[10px] font-bold text-[#6E7287] hover:text-[#B45309] cursor-pointer"
                                                >
                                                    Tandai Revisi
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => onSelectParagraph(para)}
                                                className="px-2 py-0.5 rounded-lg bg-[#6C6CE5] text-white text-[10px] font-bold cursor-pointer"
                                            >
                                                {isRev ? 'Perbaiki & Diff' : 'Edit & Riwayat'}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Academic Flowing Text with Escaped React Track Changes Nodes */}
                                    {trackChangesMode && hasTrackedChanges ? (
                                        <p className="text-[15px] text-[#1E293B] leading-[2] text-justify indent-8">
                                            {paraTokens.map((tok, tIdx) => {
                                                if (tok.type === 'removed') {
                                                    return (
                                                        <span
                                                            key={tIdx}
                                                            className="bg-[#FFE4E6] text-[#BE123C] line-through decoration-2 decoration-[#E11D48] px-1 py-0.5 rounded mx-0.5"
                                                        >
                                                            {tok.value}
                                                        </span>
                                                    );
                                                }
                                                if (tok.type === 'added') {
                                                    return (
                                                        <span
                                                            key={tIdx}
                                                            className="bg-[#DCFCE7] text-[#15803D] font-semibold underline decoration-[#22C55E] decoration-2 underline-offset-2 px-1 py-0.5 rounded mx-0.5"
                                                        >
                                                            {tok.value}
                                                        </span>
                                                    );
                                                }
                                                return (
                                                    <span key={tIdx} className="text-[#1E293B]">
                                                        {tok.value}{' '}
                                                    </span>
                                                );
                                            })}
                                        </p>
                                    ) : (
                                        <p className="text-[15px] text-[#1E293B] leading-[1.95] text-justify indent-8">
                                            {para.current_text}
                                        </p>
                                    )}

                                    {/* Inline Comment Chip for Revisions */}
                                    {isRev && para.revision_note && (
                                        <div className="mt-3 pl-3 border-l-2 border-[#D97706]/60 text-xs text-[#92400E] flex items-start justify-between gap-3">
                                            <p className="leading-relaxed">
                                                <strong className="font-bold">
                                                    Catatan {para.revision_source || 'Revisi'}:
                                                </strong>{' '}
                                                “{para.revision_note}”
                                            </p>
                                            <span className="text-[11px] font-bold text-[#6C6CE5] shrink-0 underline">
                                                Buka Diff →
                                            </span>
                                        </div>
                                    )}

                                    {/* Inline Mark Revision Form */}
                                    {isMarking && (
                                        <div
                                            onClick={(e) => e.stopPropagation()}
                                            className="mt-3 p-3.5 rounded-2xl bg-white border border-[#ECEEF6] shadow-sm space-y-2.5"
                                        >
                                            <div className="flex flex-col sm:flex-row gap-2">
                                                <div className="w-36 shrink-0">
                                                    <Select
                                                        value={revSource}
                                                        onValueChange={(v) =>
                                                            setRevSource(
                                                                v as 'Dosbing 1' | 'Dosbing 2' | 'Mandiri',
                                                            )
                                                        }
                                                    >
                                                        <SelectTrigger className="h-9 text-xs">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="Dosbing 1">Dosbing 1</SelectItem>
                                                            <SelectItem value="Dosbing 2">Dosbing 2</SelectItem>
                                                            <SelectItem value="Mandiri">Mandiri</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <input
                                                    type="text"
                                                    value={revNote}
                                                    onChange={(e) => setRevNote(e.target.value)}
                                                    placeholder="Tulis catatan revisi dosen untuk paragraf ini..."
                                                    className="flex-1 text-xs px-3 py-2 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                                                />
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setMarkingId(null)}
                                                    className="px-3 py-1.5 rounded-xl bg-[#F7F8FC] text-xs font-bold text-[#6E7287] cursor-pointer"
                                                >
                                                    Batal
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleConfirmMarkRevision(para.id)}
                                                    className="px-3.5 py-1.5 rounded-xl bg-[#D97706] text-white text-xs font-bold cursor-pointer"
                                                >
                                                    Simpan Catatan Revisi
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {/* Bottom Inline Add Paragraph Bar */}
                        <div className="pt-6 mt-6 border-t border-dashed border-[#ECEEF6] flex items-center justify-between">
                            <button
                                type="button"
                                onClick={onAddInlineParagraph}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#6C6CE5] hover:bg-[#EFEFFD] flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Tambah Paragraf Baru di {selectedSubChapter}</span>
                            </button>

                            {hasActiveFilter && (
                                <button
                                    type="button"
                                    onClick={onResetFilters}
                                    className="text-xs font-bold text-[#8E92A4] hover:text-[#191834] cursor-pointer"
                                >
                                    Reset Filter
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

