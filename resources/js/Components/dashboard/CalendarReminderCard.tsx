import { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDateId } from '@/lib/formatters';
import type { ReminderItem } from '@/types/thesis';

interface CalendarReminderCardProps {
    reminders: ReminderItem[];
    selectedDate: string;
    onSelectDate: (isoDate: string) => void;
    onOpenNewReminder: (defaultDate: string) => void;
}

const MONTH_LABELS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

export function CalendarReminderCard({
    reminders,
    selectedDate,
    onSelectDate,
    onOpenNewReminder,
}: CalendarReminderCardProps) {
    const initialYear = Number(selectedDate.slice(0, 4)) || new Date().getFullYear();
    const initialMonth = (Number(selectedDate.slice(5, 7)) || new Date().getMonth() + 1) - 1;

    const [viewYear, setViewYear] = useState(initialYear);
    const [viewMonth, setViewMonth] = useState(initialMonth);

    const todayIso = useMemo(() => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
            now.getDate(),
        ).padStart(2, '0')}`;
    }, []);

    const calendarDays = useMemo(() => {
        const firstDay = new Date(viewYear, viewMonth, 1);
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        // Monday-first offset: JS getDay() returns 0 (Sun) .. 6 (Sat)
        const mondayOffset = (firstDay.getDay() + 6) % 7;

        const cells: Array<string | null> = [];
        for (let i = 0; i < mondayOffset; i++) cells.push(null);
        for (let d = 1; d <= daysInMonth; d++) {
            cells.push(
                `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
            );
        }
        return cells;
    }, [viewYear, viewMonth]);

    const reminderDatesSet = useMemo(() => {
        const set = new Set<string>();
        reminders.forEach((r) => set.add(r.event_date));
        return set;
    }, [reminders]);

    const handlePrevMonth = () => {
        if (viewMonth === 0) {
            setViewMonth(11);
            setViewYear((y) => y - 1);
        } else {
            setViewMonth((m) => m - 1);
        }
    };

    const handleNextMonth = () => {
        if (viewMonth === 11) {
            setViewMonth(0);
            setViewYear((y) => y + 1);
        } else {
            setViewMonth((m) => m + 1);
        }
    };

    const handleToggle = (rem: ReminderItem) => {
        router.patch(
            route('reminders.update', rem.id),
            { is_done: !rem.is_done },
            { preserveScroll: true },
        );
    };

    const handleDelete = (id: number) => {
        router.delete(route('reminders.destroy', id), { preserveScroll: true });
    };

    return (
        <div className="xl:col-span-5 bg-white rounded-[24px] p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col justify-between space-y-4">
            <div>
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-[#191834]">
                                Kalender & Reminder ({MONTH_LABELS[viewMonth]} {viewYear})
                            </h3>
                            <div className="inline-flex items-center gap-0.5">
                                <button
                                    type="button"
                                    onClick={handlePrevMonth}
                                    className="p-1 rounded-lg hover:bg-[#F7F8FC] text-[#8E92A4] hover:text-[#191834] cursor-pointer"
                                    aria-label="Bulan sebelumnya"
                                >
                                    <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNextMonth}
                                    className="p-1 rounded-lg hover:bg-[#F7F8FC] text-[#8E92A4] hover:text-[#191834] cursor-pointer"
                                    aria-label="Bulan berikutnya"
                                >
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                        <p className="text-[11px] text-[#8E92A4]">
                            Klik tanggal untuk melihat atau tambah jadwal
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => onOpenNewReminder(selectedDate)}
                        className="px-3 py-1.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Reminder</span>
                    </button>
                </div>

                {/* Mini Month Calendar Grid */}
                <div className="bg-[#F7F8FC] rounded-2xl p-3 border border-[#ECEEF6] mb-3.5">
                    <div className="grid grid-cols-7 text-center text-[10px] font-bold text-[#8E92A4] mb-1.5">
                        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
                            <span key={d}>{d}</span>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {calendarDays.map((iso, idx) => {
                            if (!iso) return <span key={`empty-${idx}`} />;
                            const dayNum = Number(iso.split('-')[2]);
                            const isSelected = selectedDate === iso;
                            const hasEvent = reminderDatesSet.has(iso);
                            const isToday = iso === todayIso;

                            return (
                                <button
                                    type="button"
                                    key={iso}
                                    onClick={() => onSelectDate(iso)}
                                    className={`relative h-7 rounded-lg text-[11px] font-bold flex items-center justify-center transition-all cursor-pointer ${
                                        isSelected
                                            ? 'bg-[#6C6CE5] text-white shadow-xs'
                                            : isToday
                                            ? 'bg-[#EFEFFD] text-[#6C6CE5] ring-1 ring-[#6C6CE5]'
                                            : 'text-[#191834] hover:bg-white'
                                    }`}
                                >
                                    {dayNum}
                                    {hasEvent && (
                                        <span
                                            className={`w-1 h-1 rounded-full absolute bottom-0.5 ${
                                                isSelected ? 'bg-white' : 'bg-[#E05263]'
                                            }`}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Daftar Reminder */}
                <div className="space-y-2 max-h-44 overflow-y-auto pr-0.5">
                    {reminders.length === 0 ? (
                        <p className="text-xs text-[#9CA0B2] text-center py-5">
                            Belum ada jadwal reminder.
                        </p>
                    ) : (
                        reminders.map((rem) => {
                            const isMatchDate = rem.event_date === selectedDate;
                            return (
                                <div
                                    key={rem.id}
                                    className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                                        isMatchDate
                                            ? 'bg-[#EFEFFD]/70 border-[#6C6CE5]/40'
                                            : 'bg-[#FAFBFD] border-[#ECEEF6]'
                                    }`}
                                >
                                    <label className="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
                                        <input
                                            type="checkbox"
                                            checked={rem.is_done}
                                            onChange={() => handleToggle(rem)}
                                            className="mt-0.5 w-3.5 h-3.5 rounded accent-[#6C6CE5] shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <p
                                                className={`text-xs font-bold truncate ${
                                                    rem.is_done
                                                        ? 'line-through text-[#9CA0B2]'
                                                        : 'text-[#191834]'
                                                }`}
                                            >
                                                {rem.title}
                                            </p>
                                            <p className="text-[10px] text-[#8E92A4]">
                                                {formatDateId(rem.event_date)} • {rem.event_time} WIB •{' '}
                                                {rem.category}
                                            </p>
                                        </div>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(rem.id)}
                                        className="p-1.5 rounded-lg text-[#9CA0B2] hover:text-[#D14357] hover:bg-[#FFF1F2] cursor-pointer"
                                        title="Hapus Reminder"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}

