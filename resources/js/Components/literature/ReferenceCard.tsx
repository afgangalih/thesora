import { Quote, Copy, Trash2, Tag, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { formatApa7, formatBibTex } from '@/lib/citations';
import { copyTextSafely } from '@/lib/formatters';
import type { ReferenceItem } from '@/types/thesis';

interface ReferenceCardProps {
    reference: ReferenceItem;
    currentYear: number;
    onDelete: () => void;
}

export function ReferenceCard({ reference, currentYear, onDelete }: ReferenceCardProps) {
    const age = currentYear - Number(reference.year);
    const ageStyle =
        age > 10
            ? 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]'
            : age > 5
            ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
            : 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]';
    const ageLabel =
        age > 10
            ? `Kadaluarsa (${age} Thn)`
            : age > 5
            ? `Peringatan (${age} Thn)`
            : `Valid (${age} Thn)`;

    const handleCopyApa = async () => {
        await copyTextSafely(formatApa7(reference));
        toast.success('Sitasi APA 7th disalin ke clipboard!');
    };

    const handleCopyBibTex = async () => {
        await copyTextSafely(formatBibTex(reference));
        toast.success('Format BibTeX disalin ke clipboard!');
    };

    return (
        <article className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(25,24,52,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(108,108,229,0.14)] border border-[#ECEEF6] transition-all space-y-4">
            {/* Top Badges Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFEFFD] text-[#6C6CE5] text-[10px] font-extrabold">
                        {reference.type || 'Jurnal'}
                    </span>
                    {reference.index_badge && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#191834] text-white text-[10px] font-bold">
                            {reference.index_badge}
                        </span>
                    )}
                    <span className="px-2.5 py-1 rounded-lg bg-[#F7F8FC] border border-[#ECEEF6] text-[#475569] text-[10px] font-bold">
                        {reference.chapter}
                    </span>
                </div>

                <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-extrabold ${ageStyle}`}>
                    {reference.year} • {ageLabel}
                </span>
            </div>

            {/* Title & Venue */}
            <div className="space-y-1">
                <h3 className="text-[15px] sm:text-base font-extrabold text-[#191834] leading-snug">
                    {reference.title}
                </h3>
                <p className="text-xs text-[#64748B]">
                    <span className="font-semibold text-[#334155]">{reference.authors}</span> —{' '}
                    <span className="italic">{reference.journal}</span> ({reference.year})
                </p>
            </div>

            {/* Summary Callout */}
            {reference.summary && (
                <div className="p-3.5 rounded-2xl bg-[#FAFBFD] border-l-[3px] border-l-[#6C6CE5] border border-[#ECEEF6]">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6C6CE5] mb-1">
                        Ringkasan Temuan &amp; Relevansi
                    </p>
                    <p className="text-xs text-[#334155] leading-relaxed">{reference.summary}</p>
                </div>
            )}

            {/* Tags + Action Bar */}
            <div className="pt-2 border-t border-[#F0F1F8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                    {(reference.tags || []).map((tag, i) => (
                        <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F7F8FC] text-[#6E7287] text-[10px] font-semibold"
                        >
                            <Tag className="w-2.5 h-2.5 text-[#8E92A4]" />
                            {tag}
                        </span>
                    ))}
                    {reference.doi && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F7F8FC] text-[#64748B] text-[10px] font-mono">
                            <Globe className="w-2.5 h-2.5" />
                            DOI: {reference.doi}
                        </span>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={handleCopyApa}
                        className="px-3 py-1.5 rounded-xl bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        <Quote className="w-3 h-3" />
                        <span>Salin APA 7th</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleCopyBibTex}
                        className="px-3 py-1.5 rounded-xl bg-[#F7F8FC] hover:bg-[#191834] text-[#191834] hover:text-white border border-[#ECEEF6] text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        <Copy className="w-3 h-3" />
                        <span>BibTeX</span>
                    </button>

                    <button
                        type="button"
                        onClick={onDelete}
                        className="p-1.5 rounded-xl text-[#9CA0B2] hover:text-[#D14357] hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                        title="Hapus Referensi"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </article>
    );
}

