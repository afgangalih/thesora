import { Head } from '@inertiajs/react';
import { ExternalLink, Layers, CheckCircle2 } from 'lucide-react';
import { MetricRing } from '@/Components/shared/MetricRing';
import { formatDateId, getChapterStatusPillClass } from '@/lib/formatters';

interface PublicReportProps {
    student: { name: string; nim: string | null; prodi: string | null };
    project: {
        title: string;
        dosbing_1: string;
        dosbing_2: string | null;
        target_event: string;
        target_date: string | null;
        days_left: number;
        gdocs_url: string | null;
        overall_progress: number;
    };
    chapters: Array<{
        id: number;
        code: string;
        name: string;
        status: string;
        weight: number;
        dosen_label: string | null;
        updated_at: string | null;
    }>;
    completedRevisions: Array<{
        id: number;
        text: string;
        target_label: string;
        updated_at: string | null;
    }>;
}

export default function ShareReport({
    student,
    project,
    chapters,
    completedRevisions,
}: PublicReportProps) {
    return (
        <div className="min-h-screen bg-[#F7F8FC] text-[#191834] py-8 px-4">
            <Head title={`Laporan Progres — ${student.name}`} />
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white rounded-[24px] border border-[#ECEEF6] p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6C6CE5]">
                            <Layers className="w-4 h-4" />
                            <span>ThesisFlow • Laporan Progres Read-Only</span>
                        </div>
                        <h1 className="text-xl font-extrabold text-[#191834]">
                            {student.name} {student.nim ? `(${student.nim})` : ''}
                        </h1>
                        <p className="text-xs text-[#6E7287] leading-relaxed">{project.title}</p>
                    </div>
                    <MetricRing percentage={project.overall_progress} color="#5BB996" size={64} strokeWidth={5} />
                </div>

                <div className="bg-white rounded-[24px] border border-[#ECEEF6] p-6 space-y-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-[#191834]">Progres Per Bab</h2>
                        {project.gdocs_url && (
                            <a
                                href={project.gdocs_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C6CE5] hover:underline"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Buka Google Docs</span>
                            </a>
                        )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {chapters.map((ch) => (
                            <div
                                key={ch.id}
                                className="p-3 rounded-2xl bg-[#FAFBFD] border border-[#ECEEF6] flex items-center justify-between gap-2"
                            >
                                <div className="min-w-0">
                                    <p className="text-xs font-bold text-[#191834] truncate">
                                        {ch.code} — {ch.name}
                                    </p>
                                    <p className="text-[10px] text-[#8E92A4]">
                                        Update: {formatDateId(ch.updated_at)}
                                    </p>
                                </div>
                                <span
                                    className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold shrink-0 ${getChapterStatusPillClass(
                                        ch.status,
                                    )}`}
                                >
                                    {ch.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {completedRevisions.length > 0 && (
                    <div className="bg-white rounded-[24px] border border-[#ECEEF6] p-6 space-y-3">
                        <h2 className="text-sm font-bold text-[#191834]">Revisi Bimbingan Selesai</h2>
                        <div className="space-y-2">
                            {completedRevisions.map((item) => (
                                <div
                                    key={item.id}
                                    className="p-3 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0] flex items-start gap-2.5 text-xs"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-[#5BB996] shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-[#191834]">{item.text}</p>
                                        <p className="text-[10px] text-[#047857] mt-0.5">
                                            {item.target_label} • {formatDateId(item.updated_at)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

