import { Link, router } from '@inertiajs/react';
import { FolderOpen, Trash2 } from 'lucide-react';
import { formatDateId } from '@/lib/formatters';
import type { WordBlock, WordDocumentItem } from '@/types/thesis';

interface DocumentSummary {
    id: number;
    file_name: string;
    file_size_kb: number;
    version_label: string;
    blocks_count: number;
    created_at: string;
}

interface DocumentMetadataSidebarProps {
    activeDocument: WordDocumentItem | null;
    documents: DocumentSummary[];
    totalWords: number;
    headingBlocks: WordBlock[];
    onTriggerUpload: () => void;
}

export function DocumentMetadataSidebar({
    activeDocument,
    documents,
    totalWords,
    headingBlocks,
    onTriggerUpload,
}: DocumentMetadataSidebarProps) {
    const handleDeleteDoc = (id: number) => {
        router.delete(route('documents.destroy', id), { preserveScroll: true });
    };

    return (
        <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-4">
                {activeDocument ? (
                    <>
                        <div className="flex items-start gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-[#2B579A] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                                W
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#191834] break-all">
                                    {activeDocument.file_name}
                                </p>
                                <p className="text-[11px] text-[#8E92A4] mt-0.5">
                                    {activeDocument.file_size_kb} KB • {activeDocument.version_label}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 text-center">
                            <div className="p-3 rounded-2xl bg-[#F7F8FC]">
                                <p className="text-lg font-extrabold text-[#191834]">{totalWords}</p>
                                <p className="text-[10px] font-semibold text-[#8E92A4]">Total Kata</p>
                            </div>
                            <div className="p-3 rounded-2xl bg-[#F7F8FC]">
                                <p className="text-lg font-extrabold text-[#6C6CE5]">
                                    {activeDocument.parsed_blocks.length}
                                </p>
                                <p className="text-[10px] font-semibold text-[#8E92A4]">Blok Paragraf</p>
                            </div>
                        </div>
                    </>
                ) : (
                    <p className="text-xs text-[#8E92A4] text-center py-2">
                        Belum ada dokumen Word tersimpan.
                    </p>
                )}

                <div
                    onClick={onTriggerUpload}
                    className="p-5 rounded-2xl border-2 border-dashed border-[#D6D9F5] bg-[#FAFBFD] hover:bg-[#EFEFFD]/50 text-center cursor-pointer transition-colors"
                >
                    <FolderOpen className="w-6 h-6 text-[#6C6CE5] mx-auto mb-1.5" />
                    <p className="text-xs font-bold text-[#191834]">
                        Klik untuk pilih file Word (.docx)
                    </p>
                    <p className="text-[10px] text-[#8E92A4] mt-0.5">
                        Maks. 10 MB • Tersimpan aman di private storage
                    </p>
                </div>
            </div>

            {/* Navigasi Heading Dokumen */}
            <div className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Navigasi Heading Dokumen
                </h3>
                {headingBlocks.length === 0 ? (
                    <p className="text-xs text-[#8E92A4]">Tidak ada heading terdeteksi.</p>
                ) : (
                    <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                        {headingBlocks.map((h, i) => (
                            <div
                                key={i}
                                className="px-3 py-2 rounded-xl bg-[#F7F8FC] text-xs font-semibold text-[#191834] line-clamp-2"
                            >
                                {h.text}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Riwayat Dokumen Diunggah */}
            {documents.length > 1 && (
                <div className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-2.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8E92A4]">
                        Arsip Versi ({documents.length})
                    </h3>
                    <div className="space-y-1.5">
                        {documents.map((doc) => {
                            const isActive = activeDocument?.id === doc.id;
                            return (
                                <div
                                    key={doc.id}
                                    className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 ${
                                        isActive
                                            ? 'bg-[#EFEFFD] border-[#D7DAFB]'
                                            : 'bg-[#FAFBFD] border-[#ECEEF6]'
                                    }`}
                                >
                                    <Link
                                        href={route('documents.index', { doc: doc.id })}
                                        className="min-w-0 flex-1"
                                    >
                                        <p className="text-xs font-bold text-[#191834] truncate">
                                            {doc.file_name}
                                        </p>
                                        <p className="text-[10px] text-[#8E92A4]">
                                            {formatDateId(doc.created_at)} • {doc.file_size_kb} KB
                                        </p>
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteDoc(doc.id)}
                                        className="p-1 text-[#9CA0B2] hover:text-[#D14357] cursor-pointer"
                                        title="Hapus Dokumen"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </aside>
    );
}

