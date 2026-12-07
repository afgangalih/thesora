import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { KanbanTaskCard } from '@/Components/kanban/KanbanTaskCard';
import { AddKanbanTaskModal } from '@/Components/dashboard/AddKanbanTaskModal';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { KANBAN_COLUMNS, type KanbanTaskItem } from '@/types/thesis';

interface KanbanPageProps {
    tasks: KanbanTaskItem[];
}

export default function KanbanIndex({ tasks }: KanbanPageProps) {
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);

    const handleMoveTask = (taskId: number, targetCol: string) => {
        router.patch(
            route('kanban.move', taskId),
            { column_status: targetCol },
            { preserveScroll: true },
        );
    };

    const handleDeleteTask = (taskId: number) => {
        router.delete(route('kanban.destroy', taskId), { preserveScroll: true });
    };

    return (
        <AppLayout globalSearch={searchQuery} onGlobalSearchChange={setSearchQuery}>
            <Head title="Kanban Progres Skripsi" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Task Management Board
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834]">
                            Kanban Progres Skripsi
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <div className="w-44">
                            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Prioritas</SelectItem>
                                    <SelectItem value="High">High Priority</SelectItem>
                                    <SelectItem value="Medium">Medium Priority</SelectItem>
                                    <SelectItem value="Low">Low Priority</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowAddModal(true)}
                            className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Tambah Task</span>
                        </button>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
                    {KANBAN_COLUMNS.map((col, colIdx) => {
                        const colTasks = tasks.filter((t) => {
                            if (t.column_status !== col.id) return false;
                            if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
                            if (
                                searchQuery.trim() &&
                                !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
                                !t.chapter.toLowerCase().includes(searchQuery.toLowerCase())
                            ) {
                                return false;
                            }
                            return true;
                        });

                        return (
                            <div
                                key={col.id}
                                className={`${col.bg} rounded-[24px] p-4 border border-[#ECEEF6] space-y-3 min-h-[420px]`}
                            >
                                <div className="flex items-center justify-between px-1">
                                    <span className="text-xs font-extrabold text-[#191834] flex items-center gap-2">
                                        <span
                                            className="w-2.5 h-2.5 rounded-full"
                                            style={{ backgroundColor: col.dot }}
                                        />
                                        {col.label}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-lg bg-white text-[11px] font-bold text-[#6E7287] shadow-2xs">
                                        {colTasks.length}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {colTasks.map((task) => (
                                        <KanbanTaskCard
                                            key={task.id}
                                            task={task}
                                            canMovePrev={colIdx > 0}
                                            canMoveNext={colIdx < KANBAN_COLUMNS.length - 1}
                                            onMovePrev={() =>
                                                handleMoveTask(task.id, KANBAN_COLUMNS[colIdx - 1].id)
                                            }
                                            onMoveNext={() =>
                                                handleMoveTask(task.id, KANBAN_COLUMNS[colIdx + 1].id)
                                            }
                                            onDelete={() => handleDeleteTask(task.id)}
                                        />
                                    ))}
                                    {colTasks.length === 0 && (
                                        <p className="text-xs text-[#9CA0B2] text-center py-8">
                                            Belum ada task di kolom ini
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </section>
            </PageTransition>

            <AddKanbanTaskModal open={showAddModal} onOpenChange={setShowAddModal} />
        </AppLayout>
    );
}
