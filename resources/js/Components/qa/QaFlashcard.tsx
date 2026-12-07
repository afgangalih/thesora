import { motion } from 'framer-motion';
import { Trash2, CheckCircle2, RotateCcw } from 'lucide-react';
import type { QaCardItem } from '@/types/thesis';

interface QaFlashcardProps {
    card: QaCardItem;
    index: number;
    practiceMode: boolean;
    revealed: boolean;
    onToggleReveal: () => void;
    onToggleMastery: (nextMastery: 'mastered' | 'review') => void;
    onDelete: () => void;
}

export function QaFlashcard({
    card,
    index,
    practiceMode,
    revealed,
    onToggleReveal,
    onToggleMastery,
    onDelete,
}: QaFlashcardProps) {
    const isHidden = practiceMode && !revealed;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
                if (practiceMode) onToggleReveal();
            }}
            className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] border border-[#ECEEF6] flex flex-col justify-between gap-4 cursor-pointer"
        >
            <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-[#EFEFFD] text-[#6C6CE5]">
                        Q#{index + 1} • {card.category}
                    </span>
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                                card.mastery === 'mastered'
                                    ? 'bg-[#E9F8F2] text-[#2F8F6B]'
                                    : 'bg-[#FFF1F2] text-[#D14357]'
                            }`}
                        >
                            {card.mastery === 'mastered' ? 'Sudah Hafal ✓' : 'Perlu Diulang'}
                        </span>
                        <button
                            type="button"
                            onClick={onDelete}
                            className="p-1 text-[#9CA0B2] hover:text-[#D14357] cursor-pointer"
                            title="Hapus Kartu"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <h3 className="text-sm font-bold text-[#191834] mb-3 leading-snug">
                    “{card.question}”
                </h3>

                <div className="relative rounded-2xl bg-[#F7F8FC] p-4 min-h-[100px]">
                    <p
                        className={`text-xs text-[#191834] leading-relaxed transition-all duration-300 ${
                            isHidden ? 'blur-md select-none opacity-40' : ''
                        }`}
                    >
                        {card.answer}
                    </p>
                    {isHidden && (
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#6C6CE5]">
                            Klik untuk membuka jawaban
                        </div>
                    )}
                </div>
            </div>

            <div
                className="flex items-center justify-end gap-2 pt-2 border-t border-[#F0F1F8]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={() => onToggleMastery('review')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        card.mastery === 'review'
                            ? 'bg-[#FFE4E6] text-[#BE123C]'
                            : 'bg-[#F7F8FC] text-[#6E7287] hover:bg-[#FFE4E6] hover:text-[#BE123C]'
                    }`}
                >
                    <RotateCcw className="w-3 h-3" />
                    <span>Perlu Diulang</span>
                </button>
                <button
                    type="button"
                    onClick={() => onToggleMastery('mastered')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        card.mastery === 'mastered'
                            ? 'bg-[#5BB996] text-white'
                            : 'bg-[#E9F8F2] text-[#2F8F6B] hover:bg-[#5BB996] hover:text-white'
                    }`}
                >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Sudah Hafal</span>
                </button>
            </div>
        </motion.div>
    );
}

