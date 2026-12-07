import { useEffect, useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import {
    X,
    Sparkles,
    RotateCcw,
    History,
    Trash2,
    CheckCircle2,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTitle } from '@/Components/ui/sheet';
import { computeWordDiff } from '@/lib/wordDiff';
import { formatDateId } from '@/lib/formatters';
import type { ParagraphItem } from '@/types/thesis';

interface DiffInspectorSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    paragraph: ParagraphItem | null;
    onEnableTrackChanges: () => void;
}

export function DiffInspectorSheet({
    open,
    onOpenChange,
    paragraph,
    onEnableTrackChanges,
}: DiffInspectorSheetProps) {
    const [editorText, setEditorText] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (paragraph) {
            setEditorText(paragraph.current_text);
        }
    }, [paragraph?.id, paragraph?.current_text]);

    const liveDiffTokens = useMemo(() => {
        if (!paragraph) return [];
        const baseText =
            paragraph.status === 'Revisi'
                ? paragraph.original_text
                : paragraph.previous_text || paragraph.original_text;
        return computeWordDiff(baseText, editorText);
    }, [paragraph, editorText]);

    const liveDiffStats = useMemo(() => {
        let added = 0;
        let removed = 0;
        liveDiffTokens.forEach((tok) => {
            if (tok.type === 'added') added++;
            if (tok.type === 'removed') removed++;
        });
        return { added, removed };
    }, [liveDiffTokens]);

    if (!paragraph) return null;

    const handleSaveDraft = () => {
        if (!editorText.trim()) return;
        setSubmitting(true);
        router.patch(
            route('paragraphs.draft', paragraph.id),
            { current_text: editorText.trim() },
            {
                preserveScroll: true,
                onSuccess: () => {
                    onEnableTrackChanges();
                    onOpenChange(false);
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const handleSaveAndAcc = () => {
        if (!editorText.trim()) return;
        setSubmitting(true);
        router.patch(
            route('paragraphs.acc', paragraph.id),
            {
                current_text: editorText.trim(),
                note: paragraph.revision_note || 'Perbaikan Mandiri',
            },
            {
                preserveScroll: true,
                onSuccess: () => onOpenChange(false),
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const handleDelete = () => {
        setSubmitting(true);
        router.delete(route('paragraphs.destroy', paragraph.id), {
            preserveScroll: true,
            onSuccess: () => onOpenChange(false),
            onFinish: () => setSubmitting(false),
        });
    };

    const histories = paragraph.histories || [];

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="right" className="w-full sm:max-w-lg p-0 flex flex-col overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F0F1F8] flex items-center justify-between bg-[#FAFBFD]">
                    <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6C6CE5]">
                            Panel Revisi & Live Diff
                        </span>
                        <SheetTitle className="text-sm font-extrabold text-[#191834]">
                            {paragraph.sub_chapter} — Paragraf #P{paragraph.paragraph_number} (v
                            {paragraph.version})
                        </SheetTitle>
                    </div>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        className="p-2 rounded-xl hover:bg-[#ECEEFE] text-[#6E7287] hover:text-[#191834] cursor-pointer"
                        title="Tutup Panel"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                    {/* Catatan Dosen */}
                    {paragraph.status === 'Revisi' && paragraph.revision_note && (
                        <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-extrabold text-[#B45309]">
                                    Arahan {paragraph.revision_source || 'Dosen'}
                                </span>
                                {paragraph.suggested_draft && (
                                    <button
                                        type="button"
                                        onClick={() => setEditorText(paragraph.suggested_draft || '')}
                                        className="px-2.5 py-1 rounded-lg bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                    >
                                        <Sparkles className="w-3 h-3" />
                                        <span>Isi Contoh Perbaikan</span>
                                    </button>
                                )}
                            </div>
                            <p className="text-xs text-[#92400E] leading-relaxed">
                                “{paragraph.revision_note}”
                            </p>
                        </div>
                    )}

                    {/* Editor Teks */}
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-[#191834]">
                                Edit Teks Paragraf
                            </label>
                            <button
                                type="button"
                                onClick={() => setEditorText(paragraph.original_text)}
                                className="text-[11px] font-semibold text-[#8E92A4] hover:text-[#6C6CE5] inline-flex items-center gap-1 cursor-pointer"
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>Reset ke Asli</span>
                            </button>
                        </div>
                        <textarea
                            rows={7}
                            value={editorText}
                            onChange={(e) => setEditorText(e.target.value)}
                            className="w-full text-[13.5px] text-[#191834] leading-[1.8] p-4 rounded-2xl border border-[#ECEEF6] bg-[#FAFBFD] focus:bg-white focus:border-[#6C6CE5] outline-none"
                        />
                    </div>

                    {/* Live Word-Level Diff */}
                    <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#191834]">
                                Pelacakan Perubahan Kata (Live Diff)
                            </span>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold">
                                <span className="px-2 py-0.5 rounded-md bg-[#FFE4E6] text-[#BE123C]">
                                    −{liveDiffStats.removed} dihapus
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#15803D]">
                                    +{liveDiffStats.added} ditambah
                                </span>
                            </div>
                        </div>

                        {liveDiffStats.added === 0 && liveDiffStats.removed === 0 ? (
                            <div className="p-4 rounded-2xl bg-[#F7F8FC] border border-dashed border-[#CBD0E4] text-xs text-[#6E7287] text-center leading-relaxed">
                                Belum ada kata yang diubah dari versi dasar. Ketik perbaikan di kotak
                                atas untuk langsung melihat sorotan merah (dihapus) dan hijau (ditambah).
                            </div>
                        ) : (
                            <div className="p-4 rounded-2xl bg-[#F7F8FC] border border-[#ECEEF6] text-[13.5px] leading-[2] max-h-56 overflow-y-auto">
                                {liveDiffTokens.map((tok, idx) => {
                                    if (tok.type === 'removed') {
                                        return (
                                            <span
                                                key={idx}
                                                className="bg-[#FFE4E6] text-[#BE123C] line-through decoration-2 decoration-[#E11D48] px-1 py-0.5 rounded mx-0.5"
                                            >
                                                {tok.value}
                                            </span>
                                        );
                                    }
                                    if (tok.type === 'added') {
                                        return (
                                            <span
                                                key={idx}
                                                className="bg-[#DCFCE7] text-[#15803D] font-semibold underline decoration-[#22C55E] decoration-2 underline-offset-2 px-1 py-0.5 rounded mx-0.5"
                                            >
                                                {tok.value}
                                            </span>
                                        );
                                    }
                                    return (
                                        <span key={idx} className="text-[#191834]">
                                            {tok.value}{' '}
                                        </span>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Riwayat Versi */}
                    {histories.length > 0 && (
                        <div className="pt-3 border-t border-[#F0F1F8] space-y-2.5">
                            <span className="text-[11px] font-bold text-[#8E92A4] flex items-center gap-1.5">
                                <History className="w-3.5 h-3.5" />
                                <span>Rekam Jejak Revisi Tersimpan ({histories.length})</span>
                            </span>
                            {histories.map((h) => {
                                const histTokens = computeWordDiff(h.old_text, h.new_text);
                                return (
                                    <div
                                        key={h.id}
                                        className="p-3.5 rounded-2xl bg-[#FAFBFD] border border-[#ECEEF6] text-xs space-y-1.5"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-bold text-[#191834]">
                                                v{h.version} → v{h.version + 1} • {formatDateId(h.created_at)}
                                            </p>
                                            {h.note && (
                                                <span className="text-[10px] font-semibold text-[#6C6CE5] truncate">
                                                    {h.note}
                                                </span>
                                            )}
                                        </div>
                                        <p className="leading-[1.85] text-[#475569]">
                                            {histTokens.map((tok, idx) => {
                                                if (tok.type === 'removed') {
                                                    return (
                                                        <span
                                                            key={idx}
                                                            className="bg-[#FFE4E6] text-[#BE123C] line-through px-1 rounded mx-0.5"
                                                        >
                                                            {tok.value}
                                                        </span>
                                                    );
                                                }
                                                if (tok.type === 'added') {
                                                    return (
                                                        <span
                                                            key={idx}
                                                            className="bg-[#DCFCE7] text-[#15803D] font-semibold px-1 rounded mx-0.5"
                                                        >
                                                            {tok.value}
                                                        </span>
                                                    );
                                                }
                                                return <span key={idx}>{tok.value} </span>;
                                            })}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer Action Bar */}
                <div className="px-6 py-4 border-t border-[#F0F1F8] bg-[#FAFBFD] flex flex-wrap items-center justify-between gap-2">
                    <button
                        type="button"
                        disabled={submitting}
                        onClick={handleDelete}
                        className="px-3 py-2 rounded-xl text-xs font-bold text-[#D14357] hover:bg-[#FFF1F2] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                    </button>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleSaveDraft}
                            className="px-3.5 py-2.5 rounded-xl bg-[#EFEFFD] hover:bg-[#E2E5FC] text-[#6C6CE5] text-xs font-bold cursor-pointer disabled:opacity-50"
                        >
                            Simpan Draft
                        </button>
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleSaveAndAcc}
                            className="px-4 py-2.5 rounded-xl bg-[#5BB996] hover:bg-[#4CA885] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Simpan & ACC</span>
                        </button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

