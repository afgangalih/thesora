import { useMemo, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { formatDateId } from '@/lib/formatters';
import type { MilestoneItem } from '@/types/thesis';

interface MilestonesPageProps {
    milestones: MilestoneItem[];
}

const PHASES = [
    '1. Pra-Sempro',
    '2. Pasca-Sempro',
    '3. Pra-Sidang Akhir',
    '4. Yudisium',
];

export default function MilestonesIndex({ milestones }: MilestonesPageProps) {
    const [activePhase, setActivePhase] = useState(PHASES[0]);

    const phaseItems = useMemo(
        () => milestones.filter((m) => m.phase === activePhase),
        [milestones, activePhase],
    );

    const doneCount = phaseItems.filter((m) => m.is_done).length;
    const progressPct =
        phaseItems.length > 0 ? Math.round((doneCount / phaseItems.length) * 100) : 0;

    return (
        <AppLayout>
            <Head title="Milestone & Berkas Administrasi" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                                Checklist Administrasi Kampus
                            </span>
                            <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834]">
                                Administrative &amp; Milestone Checklist
                            </h1>
                        </div>
                        <span className="px-3.5 py-1.5 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] text-xs font-extrabold self-start sm:self-auto">
                            {activePhase}: {progressPct}% ({doneCount}/{phaseItems.length})
                        </span>
                    </div>

                    {/* Progress bar fase aktif */}
                    <div className="h-2 rounded-full bg-[#ECEEFE] overflow-hidden">
                        <div
                            className="h-full rounded-full bg-[#5BB996] transition-all duration-500"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {PHASES.map((phase) => (
                            <button
                                type="button"
                                key={phase}
                                onClick={() => setActivePhase(phase)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                                    activePhase === phase
                                        ? 'bg-[#6C6CE5] text-white shadow-xs'
                                        : 'bg-[#F7F8FC] text-[#6E7287] hover:bg-[#EFEFFD] hover:text-[#6C6CE5]'
                                }`}
                            >
                                {phase}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] divide-y divide-[#F0F1F8]">
                    {phaseItems.length === 0 ? (
                        <p className="text-xs text-[#8E92A4] text-center py-8">
                            Belum ada berkas di fase ini.
                        </p>
                    ) : (
                        phaseItems.map((ms) => (
                            <label
                                key={ms.id}
                                className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-3 cursor-pointer"
                            >
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        checked={ms.is_done}
                                        onChange={() =>
                                            router.patch(
                                                route('milestones.toggle', ms.id),
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                        className="mt-1 w-4 h-4 rounded accent-[#6C6CE5]"
                                    />
                                    <div>
                                        <p
                                            className={`text-sm font-bold ${
                                                ms.is_done
                                                    ? 'line-through text-[#9CA0B2]'
                                                    : 'text-[#191834]'
                                            }`}
                                        >
                                            {ms.title}
                                        </p>
                                        <p className="text-xs text-[#8E92A4] mt-0.5">
                                            Target: {formatDateId(ms.target_date)}
                                            {ms.completed_at
                                                ? ` • Selesai pada ${formatDateId(ms.completed_at)}`
                                                : ''}
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0 ${
                                        ms.is_done
                                            ? 'bg-[#E9F8F2] text-[#2F8F6B]'
                                            : 'bg-[#FFF1F2] text-[#D14357]'
                                    }`}
                                >
                                    {ms.is_done ? 'Selesai' : 'Belum'}
                                </span>
                            </label>
                        ))
                    )}
                </section>
            </PageTransition>
        </AppLayout>
    );
}

