import { useState } from 'react';
import { router } from '@inertiajs/react';
import type { RedThreadItem } from '@/types/thesis';

interface RedThreadRowCardProps {
    row: RedThreadItem;
}

export function RedThreadRowCard({ row }: RedThreadRowCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState({
        rumusan: row.rumusan,
        metode: row.metode,
        kesimpulan: row.kesimpulan,
    });

    const handleToggleAlign = () => {
        router.patch(
            route('red-thread.update', row.id),
            { is_aligned: !row.is_aligned },
            { preserveScroll: true },
        );
    };

    const handleSave = () => {
        router.patch(route('red-thread.update', row.id), draft, {
            preserveScroll: true,
            onSuccess: () => setIsEditing(false),
        });
    };

    const columns: Array<{ key: 'rumusan' | 'metode' | 'kesimpulan'; label: string }> = [
        { key: 'rumusan', label: '1. Rumusan Masalah' },
        { key: 'metode', label: '2. Metode & Pengujian' },
        { key: 'kesimpulan', label: '3. Kesimpulan' },
    ];

    return (
        <div className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] border border-[#ECEEF6] space-y-3">
            <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-xl bg-[#6C6CE5] text-white text-xs font-bold">
                    {row.code}
                </span>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={handleToggleAlign}
                        className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                            row.is_aligned
                                ? 'bg-[#E9F8F2] text-[#2F8F6B]'
                                : 'bg-[#FFF1F2] text-[#D14357]'
                        }`}
                    >
                        {row.is_aligned ? 'Selaras ✓' : 'Belum Terjawab !'}
                    </button>
                    {!isEditing ? (
                        <button
                            type="button"
                            onClick={() => {
                                setDraft({
                                    rumusan: row.rumusan,
                                    metode: row.metode,
                                    kesimpulan: row.kesimpulan,
                                });
                                setIsEditing(true);
                            }}
                            className="px-3 py-1 rounded-xl bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#191834] text-xs font-bold cursor-pointer"
                        >
                            Edit
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSave}
                            className="px-3 py-1 rounded-xl bg-[#5BB996] hover:bg-[#4CA885] text-white text-xs font-bold cursor-pointer"
                        >
                            Simpan
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {columns.map((col) => (
                    <div key={col.key} className="p-3.5 rounded-2xl bg-[#F7F8FC]">
                        <span className="block text-[10px] font-bold uppercase text-[#6C6CE5] mb-1">
                            {col.label}
                        </span>
                        {isEditing ? (
                            <textarea
                                rows={3}
                                value={draft[col.key]}
                                onChange={(e) => setDraft({ ...draft, [col.key]: e.target.value })}
                                className="w-full text-xs p-2 rounded-xl border border-[#ECEEF6] bg-white outline-none focus:border-[#6C6CE5]"
                            />
                        ) : (
                            <p className="text-xs text-[#191834] leading-relaxed">{row[col.key]}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

