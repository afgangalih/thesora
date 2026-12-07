import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { ShareReportModal } from '@/Components/shared/ShareReportModal';
import { WordSplitModal } from '@/Components/workspace/WordSplitModal';
import { HeroActionRow } from '@/Components/dashboard/HeroActionRow';
import { KpiStrip } from '@/Components/dashboard/KpiStrip';
import { MiniKanbanCard } from '@/Components/dashboard/MiniKanbanCard';
import { CalendarReminderCard } from '@/Components/dashboard/CalendarReminderCard';
import { ChapterStatusMatrixCard } from '@/Components/dashboard/ChapterStatusMatrixCard';
import { RevisionQueueCard } from '@/Components/dashboard/RevisionQueueCard';
import { AddKanbanTaskModal } from '@/Components/dashboard/AddKanbanTaskModal';
import { AddReminderModal } from '@/Components/dashboard/AddReminderModal';
import type {
    ChapterItem,
    KanbanTaskItem,
    ParagraphItem,
    ReminderItem,
    SharedPageProps,
} from '@/types/thesis';

interface DashboardPageProps extends SharedPageProps {
    overallProgress: number;
    praSemproProgress: number;
    chapters: ChapterItem[];
    revisionParagraphs: ParagraphItem[];
    kanbanTasks: KanbanTaskItem[];
    reminders: ReminderItem[];
    latestWordDoc: {
        id: number;
        file_name: string;
        file_size_kb: number;
        version_label: string;
        created_at: string;
    } | null;
}

export default function Dashboard({
    overallProgress,
    praSemproProgress,
    chapters,
    revisionParagraphs,
    kanbanTasks,
    reminders,
    latestWordDoc,
}: DashboardPageProps) {
    const { auth, activeProject, sidebarBadges } = usePage<SharedPageProps>().props;
    const [globalSearch, setGlobalSearch] = useState('');
    const [selectedCalDate, setSelectedCalDate] = useState(
        reminders[0]?.event_date || '2026-12-09',
    );
    const [showKanbanModal, setShowKanbanModal] = useState(false);
    const [showReminderModal, setShowReminderModal] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [showWordSplitModal, setShowWordSplitModal] = useState(false);

    if (!auth.user || !activeProject) return null;

    return (
        <AppLayout
            globalSearch={globalSearch}
            onGlobalSearchChange={setGlobalSearch}
            onOpenReminderModal={() => setShowReminderModal(true)}
        >
            <Head title="Dashboard" />
            <PageTransition className="space-y-6 pt-3 lg:pt-2">
                <HeroActionRow
                    user={auth.user}
                    project={activeProject}
                    revisionsCount={revisionParagraphs.length}
                    pendingBimbinganCount={sidebarBadges.bimbinganPending}
                    onOpenWordSplit={() => setShowWordSplitModal(true)}
                    onOpenShare={() => setShowShareModal(true)}
                />

                <KpiStrip
                    overallProgress={overallProgress}
                    praSemproProgress={praSemproProgress}
                    chapters={chapters}
                    project={activeProject}
                    latestWordDocName={latestWordDoc?.file_name ?? null}
                />

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                    <MiniKanbanCard
                        tasks={kanbanTasks}
                        onOpenNewTask={() => setShowKanbanModal(true)}
                    />
                    <CalendarReminderCard
                        reminders={reminders}
                        selectedDate={selectedCalDate}
                        onSelectDate={setSelectedCalDate}
                        onOpenNewReminder={(date) => {
                            setSelectedCalDate(date);
                            setShowReminderModal(true);
                        }}
                    />
                </section>

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    <ChapterStatusMatrixCard
                        chapters={chapters}
                        overallProgress={overallProgress}
                        globalSearch={globalSearch}
                    />
                    <RevisionQueueCard revisionParagraphs={revisionParagraphs} />
                </section>
            </PageTransition>

            <AddKanbanTaskModal open={showKanbanModal} onOpenChange={setShowKanbanModal} />
            <AddReminderModal
                open={showReminderModal}
                onOpenChange={setShowReminderModal}
                defaultDate={selectedCalDate}
            />
            <ShareReportModal open={showShareModal} onOpenChange={setShowShareModal} />
            <WordSplitModal open={showWordSplitModal} onOpenChange={setShowWordSplitModal} />
        </AppLayout>
    );
}

