import { Search, SlidersHorizontal } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';

interface ReferenceFilterRailProps {
    currentYear: number;
    totalCount: number;
    validCount: number;
    warnCount: number;
    expiredCount: number;
    search: string;
    filterAge: string;
    filterChapter: string;
    filterType: string;
    sortBy: string;
    onSearchChange: (v: string) => void;
    onFilterAgeChange: (v: string) => void;
    onFilterChapterChange: (v: string) => void;
    onFilterTypeChange: (v: string) => void;
    onSortByChange: (v: string) => void;
    onReset: () => void;
}

export function ReferenceFilterRail({
    currentYear,
    totalCount,
    validCount,
    warnCount,
    expiredCount,
    search,
    filterAge,
    filterChapter,
    filterType,
    sortBy,
    onSearchChange,
    onFilterAgeChange,
    onFilterChapterChange,
    onFilterTypeChange,
    onSortByChange,
    onReset,
}: ReferenceFilterRailProps) {
    const hasFilter =
        filterAge !== 'all' || filterChapter !== 'all' || filterType !== 'all' || Boolean(search);

    return (
        <aside className="lg:col-span-3 bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-5 lg:sticky lg:top-6">
            <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#191834] flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#6C6CE5]" />
                    <span>Filter Pustaka</span>
                </span>
                {hasFilter && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="text-[11px] font-bold text-[#6C6CE5] hover:underline cursor-pointer"
                    >
                        Reset
                    </button>
                )}
            </div>

            <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8E92A4] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Judul, penulis, tag..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#F7F8FC] border border-[#ECEEF6] text-xs outline-none focus:bg-white focus:border-[#6C6CE5]"
                />
            </div>

            <div className="space-y-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Kemutakhiran (Patokan {currentYear})
                </p>
                <div className="space-y-1">
                    {[
                        { id: 'all', label: 'Semua Tahun', count: totalCount },
                        { id: 'valid', label: 'Valid (≤ 5 Thn)', count: validCount },
                        { id: 'warn', label: 'Peringatan (6–10 Thn)', count: warnCount },
                        { id: 'expired', label: 'Kadaluarsa (> 10 Thn)', count: expiredCount },
                    ].map((opt) => (
                        <button
                            type="button"
                            key={opt.id}
                            onClick={() => onFilterAgeChange(opt.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                filterAge === opt.id
                                    ? 'bg-[#EFEFFD] text-[#6C6CE5]'
                                    : 'text-[#6E7287] hover:bg-[#F7F8FC]'
                            }`}
                        >
                            <span>{opt.label}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white text-[#191834]">
                                {opt.count}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Bab Terkait
                </label>
                <Select value={filterChapter} onValueChange={onFilterChapterChange}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Semua Bab</SelectItem>
                        <SelectItem value="Bab 1">Bab 1</SelectItem>
                        <SelectItem value="Bab 2">Bab 2</SelectItem>
                        <SelectItem value="Bab 3">Bab 3</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Jenis Pustaka
                </label>
                <Select value={filterType} onValueChange={onFilterTypeChange}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Semua Jenis</SelectItem>
                        <SelectItem value="Jurnal Internasional">Jurnal Internasional</SelectItem>
                        <SelectItem value="Jurnal Nasional">Jurnal Nasional</SelectItem>
                        <SelectItem value="Buku Referensi">Buku Referensi</SelectItem>
                        <SelectItem value="Prosiding">Prosiding</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#8E92A4]">
                    Urutkan
                </label>
                <Select value={sortBy} onValueChange={onSortByChange}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="year_desc">Tahun Terbaru ↓</SelectItem>
                        <SelectItem value="year_asc">Tahun Terlama ↑</SelectItem>
                        <SelectItem value="title_asc">Judul (A–Z)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </aside>
    );
}

