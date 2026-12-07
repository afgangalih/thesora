import { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { MetricRing } from '@/Components/shared/MetricRing';
import { SessionListSidebar } from '@/Components/bimbingan/SessionListSidebar';
import { SessionDetailWorkspace } from '@/Components/bimbingan/SessionDetailWorkspace';
import { NewSessionModal } from '@/Components/bimbingan/NewSessionModal';
import type { BimbinganSessionItem } from '@/types/thesis';

interface BimbinganPageProps {
    sessions: BimbinganSessionItem[];
    paragraphs: Array<{
        id: number;
        chapter_name: string;
        sub_chapter: string;
        paragraph_number: number;
    }>;
}

export default function BimbinganIndex({ sessions, paragraphs }: BimbinganPageProps) {
    const [activeSessionId, setActiveSessionId] = useState<number | null>(
        sessions[0]?.id ?? null,
    );
    const [searchQuery, setSearchQuery] = useState('');
    const [dosenFilter, setDosenFilter] = useState('all');
    const [showNewSessionModal, setShowNewSessionModal] = useState(false);

    const filteredSessions = useMemo(
        () =>
            sessions.filter((ses) => {
                if (dosenFilter !== 'all' && ses.dosen !== dosenFilter) return false;
                if (searchQuery.trim()) {
                    const q = searchQuery.toLowerCase();
                    if (
                        !ses.title.toLowerCase().includes(q) &&
                        !(ses.notepad_content || '').toLowerCase().includes(q)
                    ) {
                        return false;
                    }
                }
                return true;
            }),
        [sessions, dosenFilter, searchQuery],
    );

    const activeSession = useMemo(
        () => sessions.find((s) => s.id === activeSessionId) || sessions[0] || null,
        [sessions, activeSessionId],
    );

    const allItems = useMemo(() => sessions.flatMap((s) => s.items), [sessions]);
    const totalDone = allItems.filter((i) => i.is_done).length;
    const pct = allItems.length > 0 ? Math.round((totalDone / allItems.length) * 100) : 0;

    return (
        <AppLayout globalSearch={searchQuery} onGlobalSearchChange={setSearchQuery}>
            <Head title="Bimbingan Log & Live Notepad" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Log Bimbingan & Live Notepad
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834] mt-0.5">
                            Catatan Bimbingan & Pribadi
                        </h1>
                        <p className="text-xs text-[#8E92A4] mt-0.5">
                            Catat materi edukasi dosen maupun ide pribadi secara bebas, ekstrak ke
                            checklist, lalu unduh sebagai <strong>.md</strong> atau{' '}
                            <strong>.txt</strong>.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F7F8FC] border border-[#ECEEF6]">
                            <MetricRing percentage={pct} color="#5BB996" size={38} strokeWidth={4} />
                            <div>
                                <p className="text-[10px] font-bold uppercase text-[#8E92A4]">
                                    Checklist
                                </p>
                                <p className="text-xs font-extrabold text-[#191834]">
                                    {totalDone}/{allItems.length} Tuntas
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowNewSessionModal(true)}
                            className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Sesi / Catatan Pribadi</span>
                        </button>
                    </div>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <SessionListSidebar
                        sessions={filteredSessions}
                        activeSessionId={activeSession?.id ?? null}
                        searchQuery={searchQuery}
                        dosenFilter={dosenFilter}
                        onSearchChange={setSearchQuery}
                        onDosenFilterChange={setDosenFilter}
                        onSelectSession={setActiveSessionId}
                    />
                    <SessionDetailWorkspace session={activeSession} paragraphs={paragraphs} />
                </section>
            </PageTransition>

            <NewSessionModal open={showNewSessionModal} onOpenChange={setShowNewSessionModal} />
        </AppLayout>
    );
}

