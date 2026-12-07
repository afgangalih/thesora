import { useRef } from 'react';
import {
    Menu,
    ChevronRight,
    GitCompare,
    Search,
    Upload,
    Split,
} from 'lucide-react';

interface WorkspaceToolbarProps {
    selectedChapter: string;
    selectedSubChapter: string;
    totalParagraphs: number;
    totalWords: number;
    revisionCount: number;
    docOutlineOpen: boolean;
    onToggleOutline: () => void;
    trackChangesMode: boolean;
    onToggleTrackChanges: () => void;
    paraSearch: string;
    onParaSearchChange: (val: string) => void;
    paraStatusFilter: 'all' | 'Revisi' | 'ACC';
    onParaStatusFilterChange: (val: 'all' | 'Revisi' | 'ACC') => void;
    isParsingWord: boolean;
    onDirectDocxUpload: (file: File) => void;
    onOpenWordSplit: () => void;
}

export function WorkspaceToolbar({
    selectedChapter,
    selectedSubChapter,
    totalParagraphs,
    totalWords,
    revisionCount,
    docOutlineOpen,
    onToggleOutline,
    trackChangesMode,
    onToggleTrackChanges,
    paraSearch,
    onParaSearchChange,
    paraStatusFilter,
    onParaStatusFilterChange,
    isParsingWord,
    onDirectDocxUpload,
    onOpenWordSplit,
}: WorkspaceToolbarProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <section className="bg-white rounded-[22px] px-4 sm:px-5 py-3.5 shadow-[0_10px_28px_-12px_rgba(25,24,52,0.06)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onToggleOutline}
                    className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                        docOutlineOpen
                            ? 'bg-[#EFEFFD] border-[#D7DAFB] text-[#6C6CE5]'
                            : 'bg-[#F7F8FC] border-[#ECEEF6] text-[#6E7287] hover:text-[#191834]'
                    }`}
                    title="Tampilkan / Sembunyikan Daftar Bab"
                >
                    <Menu className="w-4 h-4" />
                    <span className="hidden sm:inline">Outline</span>
                </button>

                <div className="h-6 w-px bg-[#ECEEF6] hidden sm:block" />

                <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8E92A4]">
                        <span>{selectedChapter}</span>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-[#6C6CE5]">{selectedSubChapter}</span>
                    </div>
                    <div className="flex items-center gap-2.5 mt-0.5 text-[11px] text-[#6E7287]">
                        <span>
                            <strong className="text-[#191834]">{totalParagraphs}</strong> paragraf
                        </span>
                        <span>•</span>
                        <span>
                            <strong className="text-[#191834]">{totalWords}</strong> kata
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={onToggleTrackChanges}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        trackChangesMode
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                            : 'bg-[#F7F8FC] border-[#ECEEF6] text-[#6E7287] hover:text-[#191834]'
                    }`}
                    title="Tampilkan kata yang dihapus (merah dicoret) & ditambah (hijau) langsung di dokumen"
                >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>Track Changes: {trackChangesMode ? 'ON' : 'OFF'}</span>
                </button>

                <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#8E92A4] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={paraSearch}
                        onChange={(e) => onParaSearchChange(e.target.value)}
                        placeholder="Cari dalam dokumen..."
                        className="pl-8 pr-3 py-1.5 rounded-xl bg-[#F7F8FC] border border-[#ECEEF6] text-xs outline-none focus:bg-white focus:border-[#6C6CE5] w-36 sm:w-44"
                    />
                </div>

                <div className="flex items-center bg-[#F7F8FC] border border-[#ECEEF6] p-0.5 rounded-xl">
                    {(
                        [
                            { id: 'all', label: 'Semua' },
                            { id: 'Revisi', label: `Revisi (${revisionCount})` },
                            { id: 'ACC', label: 'ACC' },
                        ] as const
                    ).map((st) => (
                        <button
                            type="button"
                            key={st.id}
                            onClick={() => onParaStatusFilterChange(st.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                                paraStatusFilter === st.id
                                    ? 'bg-white text-[#6C6CE5] shadow-2xs'
                                    : 'text-[#6E7287] hover:text-[#191834]'
                            }`}
                        >
                            {st.label}
                        </button>
                    ))}
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".docx,.txt"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            onDirectDocxUpload(file);
                            e.target.value = '';
                        }
                    }}
                    className="hidden"
                />

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isParsingWord}
                    className="px-3 py-1.5 rounded-xl bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                    title="Upload file .docx langsung masuk ke sub-bab ini"
                >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isParsingWord ? 'Memuat...' : 'Import .docx'}</span>
                </button>

                <button
                    type="button"
                    onClick={onOpenWordSplit}
                    className="px-3 py-1.5 rounded-xl bg-[#191834] hover:bg-[#2A2852] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                    <Split className="w-3.5 h-3.5" />
                    <span>Tempel Teks</span>
                </button>
            </div>
        </section>
    );
}

