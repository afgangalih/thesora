import { Head } from '@inertiajs/react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { RedThreadRowCard } from '@/Components/red-thread/RedThreadRowCard';
import type { RedThreadItem } from '@/types/thesis';

interface RedThreadPageProps {
    redThreads: RedThreadItem[];
}

export default function RedThreadIndex({ redThreads }: RedThreadPageProps) {
    const alignedCount = redThreads.filter((r) => r.is_aligned).length;

    return (
        <AppLayout>
            <Head title="Consistency & Red-Thread Checker" />
            <PageTransition className="space-y-4 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Validasi Konsistensi Bab 1 ↔ Bab 3/4 ↔ Bab 5
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834]">
                            Consistency &amp; Red-Thread Checker
                        </h1>
                        <p className="text-xs text-[#8E92A4]">
                            Penyelarasan Rumusan Masalah, Metode, &amp; Kesimpulan
                        </p>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] text-xs font-extrabold self-start sm:self-auto">
                        {alignedCount}/{redThreads.length} Selaras
                    </span>
                </section>

                <div className="space-y-4">
                    {redThreads.map((row) => (
                        <RedThreadRowCard key={row.id} row={row} />
                    ))}
                </div>
            </PageTransition>
        </AppLayout>
    );
}

