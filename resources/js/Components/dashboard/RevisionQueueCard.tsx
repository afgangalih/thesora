import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { ParagraphItem } from '@/types/thesis';

interface RevisionQueueCardProps {
    revisionParagraphs: ParagraphItem[];
}

export function RevisionQueueCard({ revisionParagraphs }: RevisionQueueCardProps) {
    return (
        <div className="xl:col-span-5 bg-white rounded-[24px] p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)]">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-[#191834]">
                    Antrean Paragraf Bermasalah
                </h3>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF1F2] text-[#D14357] text-xs font-bold">
                    {revisionParagraphs.length} Revisi
                </span>
            </div>

            {revisionParagraphs.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#E9F8F2] text-center text-xs font-bold text-[#2F8F6B]">
                    Semua paragraf telah diperbaiki dan berstatus ACC!
                </div>
            ) : (
                <div className="space-y-3">
                    {revisionParagraphs.map((para) => (
                        <Link
                            key={para.id}
                            href={route('workspace.index', { paragraph: para.id })}
                            className="block p-4 rounded-2xl bg-[#FFFDF5] border border-[#F6D88C] hover:border-[#6C6CE5] cursor-pointer transition-all space-y-2"
                        >
                            <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-[#191834]">
                                    {para.sub_chapter} • #P{para.paragraph_number}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] font-bold">
                                    {para.revision_source || 'Revisi'}
                                </span>
                            </div>
                            <p className="text-xs text-[#6E7287] line-clamp-2 leading-relaxed">
                                “{para.revision_note || 'Perlu peninjauan dan perbaikan paragraf.'}”
                            </p>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6C6CE5]">
                                <span>Perbaiki & Bandingkan Diff</span>
                                <ArrowRight className="w-3 h-3" />
                            </span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

