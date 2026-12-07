import { motion } from 'framer-motion';
import { Flag, Trash2, Calendar, ArrowLeft, ArrowRight } from 'lucide-react';
import { formatDateId, getPriorityBadgeClass } from '@/lib/formatters';
import type { KanbanTaskItem } from '@/types/thesis';

interface KanbanTaskCardProps {
    task: KanbanTaskItem;
    canMovePrev: boolean;
    canMoveNext: boolean;
    onMovePrev: () => void;
    onMoveNext: () => void;
    onDelete: () => void;
}

export function KanbanTaskCard({
    task,
    canMovePrev,
    canMoveNext,
    onMovePrev,
    onMoveNext,
    onDelete,
}: KanbanTaskCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="bg-white rounded-2xl p-4 border border-[#ECEEF6] shadow-[0_8px_20px_-12px_rgba(25,24,52,0.08)] space-y-3"
        >
            <div className="flex items-center justify-between gap-2">
                <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold inline-flex items-center gap-1 ${getPriorityBadgeClass(
                        task.priority,
                    )}`}
                >
                    <Flag className="w-2.5 h-2.5" />
                    {task.priority}
                </span>
                <button
                    type="button"
                    onClick={onDelete}
                    className="text-[#9CA0B2] hover:text-[#D14357] cursor-pointer transition-colors"
                    title="Hapus Task"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                </button>
            </div>

            <p className="text-[13px] font-bold text-[#191834] leading-snug">{task.title}</p>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#8E92A4]">
                <span className="px-2 py-0.5 rounded-md bg-[#F7F8FC] font-bold text-[#6C6CE5]">
                    {task.chapter}
                </span>
                <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDateId(task.due_date)}
                </span>
            </div>

            <div className="pt-2.5 border-t border-[#F0F1F8] flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-[#6E7287]">{task.assignee}</span>
                <div className="flex items-center gap-1">
                    {canMovePrev && (
                        <button
                            type="button"
                            onClick={onMovePrev}
                            className="p-1.5 rounded-lg bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#6E7287] hover:text-[#6C6CE5] cursor-pointer transition-colors"
                            title="Pindah ke kolom sebelumnya"
                        >
                            <ArrowLeft className="w-3 h-3" />
                        </button>
                    )}
                    {canMoveNext && (
                        <button
                            type="button"
                            onClick={onMoveNext}
                            className="p-1.5 rounded-lg bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white cursor-pointer transition-colors"
                            title="Pindah ke kolom berikutnya"
                        >
                            <ArrowRight className="w-3 h-3" />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

