import { Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Kanban, Plus, ArrowRight } from 'lucide-react';
import { formatDateId, getPriorityBadgeClass } from '@/lib/formatters';
import { KANBAN_COLUMNS, type KanbanTaskItem } from '@/types/thesis';

interface MiniKanbanCardProps {
    tasks: KanbanTaskItem[];
    onOpenNewTask: () => void;
}

export function MiniKanbanCard({ tasks, onOpenNewTask }: MiniKanbanCardProps) {
    const handleMoveNext = (task: KanbanTaskItem) => {
        const nextCol =
            task.column_status === 'todo'
                ? 'inprogress'
                : task.column_status === 'inprogress'
                ? 'review'
                : 'done';

        router.patch(
            route('kanban.move', task.id),
            { column_status: nextCol },
            { preserveScroll: true },
        );
    };

    return (
        <div className="xl:col-span-7 bg-white rounded-[24px] p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col justify-between">
            <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 className="text-base font-bold text-[#191834] flex items-center gap-2">
                            <Kanban className="w-4 h-4 text-[#6C6CE5]" />
                            <span>Kanban Progres Task Skripsi</span>
                        </h3>
                        <p className="text-[11px] text-[#8E92A4]">
                            Pindahkan status task langsung atau buka papan lengkap
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onOpenNewTask}
                            className="px-3 py-1.5 rounded-xl bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Task Baru</span>
                        </button>
                        <Link
                            href={route('kanban.index')}
                            className="px-3 py-1.5 rounded-xl bg-[#F7F8FC] hover:bg-[#ECEEFE] text-[#191834] text-[11px] font-bold cursor-pointer transition-colors"
                        >
                            Buka Full Board →
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {KANBAN_COLUMNS.slice(0, 3).map((col) => {
                        const colTasks = tasks.filter((t) => t.column_status === col.id);
                        return (
                            <div
                                key={col.id}
                                className={`${col.bg} rounded-2xl p-3 border border-[#ECEEF6] space-y-2.5`}
                            >
                                <div className="flex items-center justify-between px-1">
                                    <span className="text-[11px] font-bold text-[#191834] flex items-center gap-1.5">
                                        <span
                                            className="w-2 h-2 rounded-full"
                                            style={{ backgroundColor: col.dot }}
                                        />
                                        {col.label}
                                    </span>
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white text-[#6E7287]">
                                        {colTasks.length}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {colTasks.slice(0, 2).map((task) => (
                                        <motion.div
                                            layout
                                            key={task.id}
                                            className="bg-white rounded-xl p-3 border border-[#ECEEF6] shadow-2xs space-y-2"
                                        >
                                            <div className="flex items-center justify-between gap-1">
                                                <span
                                                    className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${getPriorityBadgeClass(
                                                        task.priority,
                                                    )}`}
                                                >
                                                    {task.priority}
                                                </span>
                                                <span className="text-[10px] font-semibold text-[#8E92A4]">
                                                    {task.chapter}
                                                </span>
                                            </div>
                                            <p className="text-xs font-bold text-[#191834] leading-snug line-clamp-2">
                                                {task.title}
                                            </p>
                                            <div className="flex items-center justify-between pt-1 border-t border-[#F5F6FA] text-[10px] text-[#8E92A4]">
                                                <span>{formatDateId(task.due_date)}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleMoveNext(task)}
                                                    className="text-[#6C6CE5] font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                                                >
                                                    <span>Lanjut</span>
                                                    <ArrowRight className="w-2.5 h-2.5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {colTasks.length === 0 && (
                                        <p className="text-[11px] text-[#9CA0B2] text-center py-4">
                                            Kosong
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

