import { useMemo, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, BookOpen, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { ReferenceFilterRail } from '@/Components/literature/ReferenceFilterRail';
import { ReferenceCard } from '@/Components/literature/ReferenceCard';
import { AddReferenceModal } from '@/Components/literature/AddReferenceModal';
import type { ReferenceItem } from '@/types/thesis';

interface LiteraturePageProps {
    references: ReferenceItem[];
    currentYear: number;
}

export default function LiteratureIndex({ references, currentYear }: LiteraturePageProps) {
    const [search, setSearch] = useState('');
    const [filterAge, setFilterAge] = useState('all');
    const [filterChapter, setFilterChapter] = useState('all');
    const [filterType, setFilterType] = useState('all');
    const [sortBy, setSortBy] = useState('year_desc');
    const [showAddModal, setShowAddModal] = useState(false);

    const { validCount, warnCount, expiredCount } = useMemo(() => {
        let valid = 0;
        let warn = 0;
        let expired = 0;
        references.forEach((r) => {
            const age = currentYear - Number(r.year);
            if (age > 10) expired++;
            else if (age > 5) warn++;
            else valid++;
        });
        return { validCount: valid, warnCount: warn, expiredCount: expired };
    }, [references, currentYear]);

    const filteredRefs = useMemo(
        () =>
            references
                .filter((r) => {
                    const age = currentYear - Number(r.year);
                    if (filterAge === 'valid' && age > 5) return false;
                    if (filterAge === 'warn' && (age <= 5 || age > 10)) return false;
                    if (filterAge === 'expired' && age <= 10) return false;
                    if (filterChapter !== 'all' && r.chapter !== filterChapter) return false;
                    if (filterType !== 'all' && r.type !== filterType) return false;
                    if (search.trim()) {
                        const q = search.toLowerCase();
                        const hit =
                            r.title.toLowerCase().includes(q) ||
                            r.authors.toLowerCase().includes(q) ||
                            r.journal.toLowerCase().includes(q) ||
                            (r.summary || '').toLowerCase().includes(q) ||
                            (r.tags || []).some((t) => t.toLowerCase().includes(q));
                        if (!hit) return false;
                    }
                    return true;
                })
                .sort((a, b) => {
                    if (sortBy === 'year_desc') return Number(b.year) - Number(a.year);
                    if (sortBy === 'year_asc') return Number(a.year) - Number(b.year);
                    return a.title.localeCompare(b.title);
                }),
        [references, currentYear, filterAge, filterChapter, filterType, search, sortBy],
    );

    return (
        <AppLayout globalSearch={search} onGlobalSearchChange={setSearch}>
            <Head title="Bank Jurnal & Referensi Modern" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                {/* HERO HEADER + SUMMARY KPI STRIP */}
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                                Academic Literature Repository • Patokan Tahun {currentYear}
                            </span>
                            <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834] mt-0.5">
                                Bank Jurnal &amp; Referensi Skripsi
                            </h1>
                            <p className="text-xs text-[#8E92A4] mt-0.5">
                                Kelola sitasi, validasi kemutakhiran pustaka otomatis (≤ 5 tahun),
                                dan salin format APA 7th atau BibTeX dalam sekali klik.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowAddModal(true)}
                            className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer shrink-0 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Tambah Jurnal / Pustaka</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="p-3.5 rounded-2xl bg-[#F7F8FC] border border-[#ECEEF6] flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase text-[#8E92A4]">
                                    Total Pustaka
                                </p>
                                <p className="text-xl font-extrabold text-[#191834] mt-0.5">
                                    {references.length}
                                </p>
                            </div>
                            <div className="w-9 h-9 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] flex items-center justify-center">
                                <BookOpen className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#ECFDF5]/70 border border-[#A7F3D0] flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase text-[#047857]">
                                    Valid (≤ 5 Thn)
                                </p>
                                <p className="text-xl font-extrabold text-[#047857] mt-0.5">
                                    {validCount}
                                </p>
                            </div>
                            <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#FEF3C7]/60 border border-[#FDE68A] flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase text-[#B45309]">
                                    Peringatan (6–10 Thn)
                                </p>
                                <p className="text-xl font-extrabold text-[#B45309] mt-0.5">
                                    {warnCount}
                                </p>
                            </div>
                            <Clock className="w-5 h-5 text-[#D97706]" />
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#FFE4E6]/60 border border-[#FECDD3] flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase text-[#BE123C]">
                                    Kadaluarsa (&gt; 10 Thn)
                                </p>
                                <p className="text-xl font-extrabold text-[#BE123C] mt-0.5">
                                    {expiredCount}
                                </p>
                            </div>
                            <AlertCircle className="w-5 h-5 text-[#E11D48]" />
                        </div>
                    </div>
                </section>

                {/* 2-COLUMN MODERN JOURNAL BANK WORKSPACE */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <ReferenceFilterRail
                        currentYear={currentYear}
                        totalCount={references.length}
                        validCount={validCount}
                        warnCount={warnCount}
                        expiredCount={expiredCount}
                        search={search}
                        filterAge={filterAge}
                        filterChapter={filterChapter}
                        filterType={filterType}
                        sortBy={sortBy}
                        onSearchChange={setSearch}
                        onFilterAgeChange={setFilterAge}
                        onFilterChapterChange={setFilterChapter}
                        onFilterTypeChange={setFilterType}
                        onSortByChange={setSortBy}
                        onReset={() => {
                            setFilterAge('all');
                            setFilterChapter('all');
                            setFilterType('all');
                            setSearch('');
                        }}
                    />

                    <div className="lg:col-span-9 space-y-4">
                        <p className="text-xs font-bold text-[#6E7287] px-1">
                            Menampilkan <strong className="text-[#191834]">{filteredRefs.length}</strong>{' '}
                            dari {references.length} referensi
                        </p>

                        {filteredRefs.length === 0 ? (
                            <div className="bg-white rounded-[24px] p-12 text-center shadow-sm space-y-2">
                                <BookOpen className="w-8 h-8 text-[#CBD0E4] mx-auto" />
                                <p className="text-sm font-bold text-[#191834]">
                                    Tidak ada jurnal yang cocok dengan filter
                                </p>
                                <p className="text-xs text-[#8E92A4]">
                                    Coba reset filter atau tambahkan referensi baru.
                                </p>
                            </div>
                        ) : (
                            filteredRefs.map((ref) => (
                                <ReferenceCard
                                    key={ref.id}
                                    reference={ref}
                                    currentYear={currentYear}
                                    onDelete={() =>
                                        router.delete(route('literature.destroy', ref.id), {
                                            preserveScroll: true,
                                        })
                                    }
                                />
                            ))
                        )}
                    </div>
                </section>
            </PageTransition>

            <AddReferenceModal
                open={showAddModal}
                onOpenChange={setShowAddModal}
                currentYear={currentYear}
            />
        </AppLayout>
    );
}

