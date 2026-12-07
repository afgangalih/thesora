import { ZoomIn, ZoomOut } from 'lucide-react';
import type { WordDocumentItem } from '@/types/thesis';

interface WordA4PreviewerProps {
    document: WordDocumentItem | null;
    zoom: number;
    onZoomOut: () => void;
    onZoomIn: () => void;
}

export function WordA4Previewer({
    document,
    zoom,
    onZoomOut,
    onZoomIn,
}: WordA4PreviewerProps) {
    return (
        <div className="lg:col-span-8 bg-[#E9ECF4] rounded-[24px] p-4 sm:p-6 space-y-4">
            {/* Viewer Toolbar */}
            <div className="bg-white rounded-2xl px-4 py-2.5 flex items-center justify-between shadow-2xs gap-3">
                <span className="text-xs font-bold text-[#191834] truncate">
                    Pratinjau Kertas A4 — {document?.file_name || 'Belum ada file'}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                    <button
                        type="button"
                        onClick={onZoomOut}
                        className="p-1.5 rounded-lg bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#191834] cursor-pointer"
                        title="Perkecil"
                    >
                        <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-[#6C6CE5] w-11 text-center">
                        {zoom}%
                    </span>
                    <button
                        type="button"
                        onClick={onZoomIn}
                        className="p-1.5 rounded-lg bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#191834] cursor-pointer"
                        title="Perbesar"
                    >
                        <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Simulated A4 Paper */}
            <div className="overflow-x-auto pb-2">
                <article
                    style={{ fontSize: `${(zoom / 100) * 14}px` }}
                    className="bg-white mx-auto max-w-[740px] min-h-[680px] rounded-lg shadow-[0_14px_40px_-10px_rgba(25,24,52,0.18)] px-8 sm:px-14 py-12 space-y-4 font-serif text-[#1E293B]"
                >
                    {document && document.parsed_blocks.length > 0 ? (
                        document.parsed_blocks.map((block, idx) =>
                            block.type === 'heading' ? (
                                <h2
                                    key={idx}
                                    className={`font-bold text-[#0F172A] leading-snug ${
                                        idx <= 1
                                            ? 'text-center text-[1.15em] uppercase'
                                            : 'text-[1.05em] pt-3'
                                    }`}
                                >
                                    {block.text}
                                </h2>
                            ) : (
                                <p key={idx} className="leading-[1.85] text-justify indent-8">
                                    {block.text}
                                </p>
                            ),
                        )
                    ) : (
                        <div className="py-24 text-center font-sans text-xs text-[#8E92A4]">
                            Unggah file <strong>.docx</strong> atau <strong>.txt</strong> untuk melihat pratinjau dokumen di kertas A4.
                        </div>
                    )}
                </article>
            </div>
        </div>
    );
}

