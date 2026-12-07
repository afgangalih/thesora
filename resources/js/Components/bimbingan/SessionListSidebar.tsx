import { Search } from 'lucide-react';
import { formatDateId } from '@/lib/formatters';
import type { BimbinganSessionItem } from '@/types/thesis';

interface SessionListSidebarProps {
    sessions: BimbinganSessionItem[];
    activeSessionId: number | null;
    searchQuery: string;
    dosenFilter: string;
    onSearchChange: (val: string) => void;
    onDosenFilterChange: (val: string) => void;
    onSelectSession: (id: number) => void;
}

export function SessionListSidebar({
    sessions,
    activeSessionId,
    searchQuery,
    dosenFilter,
    onSearchChange,
    onDosenFilterChange,
    onSelectSession,
}: SessionListSidebarProps) {
    return (
        <aside className="lg:col-span-4 bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-4">
            <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8E92A4] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Cari sesi atau isi catatan..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#F7F8FC] border border-[#ECEEF6] text-xs outline-none focus:bg-white focus:border-[#6C6CE5]"
                />
            </div>

            <div className="flex flex-wrap gap-1.5">
                {[
                    { id: 'all', label: 'Semua' },
                    { id: 'Dosbing 1', label: 'Dosbing 1' },
                    { id: 'Dosbing 2', label: 'Dosbing 2' },
                    { id: 'Pribadi', label: 'Pribadi' },
                ].map((f) => (
                    <button
                        type="button"
                        key={f.id}
                        onClick={() => onDosenFilterChange(f.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                            dosenFilter === f.id
                                ? 'bg-[#6C6CE5] text-white'
                                : 'bg-[#F7F8FC] text-[#6E7287] hover:bg-[#EFEFFD]'
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-0.5">
                {sessions.map((ses) => {
                    const isActive = activeSessionId === ses.id;
                    const pendingCount = ses.items.filter((i) => !i.is_done).length;

                    return (
                        <button
                            type="button"
                            key={ses.id}
                            onClick={() => onSelectSession(ses.id)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                                isActive
                                    ? 'bg-[#EFEFFD] border-[#6C6CE5]/50 shadow-2xs'
                                    : 'bg-[#FAFBFD] border-[#ECEEF6] hover:bg-white'
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                        ses.dosen === 'Pribadi'
                                            ? 'bg-[#E9F8F2] text-[#2F8F6B]'
                                            : 'bg-white text-[#6C6CE5]'
                                    }`}
                                >
                                    {ses.dosen}
                                </span>
                                <span className="text-[10px] text-[#8E92A4]">
                                    {formatDateId(ses.session_date)}
                                </span>
                            </div>
                            <p className="text-xs font-extrabold text-[#191834] line-clamp-2">
                                {ses.title}
                            </p>
                            <div className="flex items-center justify-between text-[10px] text-[#8E92A4]">
                                <span className="truncate">{ses.mode}</span>
                                {pendingCount > 0 && (
                                    <span className="px-1.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] font-bold shrink-0">
                                        {pendingCount} pending
                                    </span>
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>
        </aside>
    );
}

