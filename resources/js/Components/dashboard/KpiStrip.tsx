import { Link } from '@inertiajs/react';
import { Calendar, FileUp, Flame } from 'lucide-react';
import { MetricRing } from '@/Components/shared/MetricRing';
import { formatDateId } from '@/lib/formatters';
import type { ActiveProjectShared, ChapterItem } from '@/types/thesis';

interface KpiStripProps {
    overallProgress: number;
    praSemproProgress: number;
    chapters: ChapterItem[];
    project: ActiveProjectShared;
    latestWordDocName: string | null;
}

export function KpiStrip({
    overallProgress,
    praSemproProgress,
    chapters,
    project,
    latestWordDocName,
}: KpiStripProps) {
    const accCount = chapters.filter((c) => c.status === 'ACC').length;
    const shortDosbing1 = project.dosbing_1.split(',')[0];
    const shortDosbing2 = project.dosbing_2 ? project.dosbing_2.split(',')[0] : null;

    return (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Progres Skripsi */}
            <div className="bg-white rounded-[20px] px-4 py-3.5 shadow-[0_10px_24px_-12px_rgba(25,24,52,0.06)] flex items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E92A4]">
                        Progres Skripsi
                    </p>
                    <p className="text-lg font-extrabold text-[#191834]">{overallProgress}%</p>
                    <p className="text-[10px] text-[#2F8F6B] font-semibold">
                        {accCount}/{chapters.length} Bab ACC
                    </p>
                </div>
                <MetricRing percentage={overallProgress} color="#5BB996" size={44} strokeWidth={4} />
            </div>

            {/* 2. Target Sempro Countdown */}
            <div className="bg-gradient-to-r from-[#6C6CE5] to-[#5B5BD6] text-white rounded-[20px] px-4 py-3.5 shadow-[0_10px_24px_-10px_rgba(108,108,229,0.45)] flex items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                        Target Sempro
                    </p>
                    <p className="text-lg font-extrabold">H-{project.days_left} Hari</p>
                    <p className="text-[10px] text-white/85">
                        {formatDateId(project.target_date)} • Berkas {praSemproProgress}%
                    </p>
                </div>
                <Calendar className="w-7 h-7 text-white/85 shrink-0" />
            </div>

            {/* 3. Proposal Word Aktif */}
            <Link
                href={route('documents.index')}
                className="bg-white rounded-[20px] px-4 py-3.5 shadow-[0_10px_24px_-12px_rgba(25,24,52,0.06)] hover:border-[#6C6CE5]/40 border border-transparent transition-all cursor-pointer flex items-center justify-between gap-3"
            >
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E92A4]">
                        Proposal Word
                    </p>
                    <p className="text-xs font-extrabold text-[#191834] truncate mt-0.5">
                        {latestWordDocName || 'Belum ada file .docx'}
                    </p>
                    <p className="text-[10px] text-[#6C6CE5] font-bold mt-0.5">
                        Klik untuk Preview →
                    </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] flex items-center justify-center shrink-0">
                    <FileUp className="w-4 h-4" />
                </div>
            </Link>

            {/* 4. Writing Streak */}
            <div className="bg-white rounded-[20px] px-4 py-3.5 shadow-[0_10px_24px_-12px_rgba(25,24,52,0.06)] flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E92A4]">
                        Writing Streak
                    </p>
                    <p className="text-lg font-extrabold text-[#191834]">
                        {project.streak_days} Hari
                    </p>
                    <p className="text-[10px] text-[#8E92A4] truncate">
                        P1: {shortDosbing1}
                        {shortDosbing2 ? ` • P2: ${shortDosbing2}` : ''}
                    </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                    <Flame className="w-4 h-4" />
                </div>
            </div>
        </section>
    );
}

