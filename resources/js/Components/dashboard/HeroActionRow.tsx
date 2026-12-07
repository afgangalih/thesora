import { Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { getInitials, getProdiInitials } from '@/lib/formatters';
import type { ActiveProjectShared, AuthUser } from '@/types/thesis';

interface HeroActionRowProps {
    user: AuthUser;
    project: ActiveProjectShared;
    revisionsCount: number;
    pendingBimbinganCount: number;
    onOpenWordSplit: () => void;
    onOpenShare: () => void;
}

export function HeroActionRow({
    user,
    project,
    revisionsCount,
    pendingBimbinganCount,
    onOpenWordSplit,
    onOpenShare,
}: HeroActionRowProps) {
    return (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
            <div className="xl:col-span-4 space-y-3 pr-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-3xl sm:text-[34px] font-extrabold text-[#191834] tracking-tight leading-none">
                        Hi, {user.first_name}!
                    </h1>
                    <div className="flex items-center -space-x-1.5">
                        <span className="w-8 h-8 rounded-full bg-[#6C6CE5] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-[#F7F8FC]">
                            {getInitials(user.name)}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#EFEFFD] text-[#6C6CE5] text-[11px] font-bold flex items-center justify-center ring-2 ring-[#F7F8FC]">
                            {getProdiInitials(user.prodi)}
                        </span>
                    </div>
                </div>

                <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#191834] tracking-tight leading-[1.2]">
                    Fokus skripsimu hari ini apa?
                </h2>

                <p className="text-xs sm:text-[13px] text-[#8E92A4] leading-relaxed">
                    {project.title}
                </p>
            </div>

            <div className="xl:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {/* Card 1: Lavender + Tempel Teks Word */}
                <button
                    type="button"
                    onClick={onOpenWordSplit}
                    className="bg-[#F0F0FD] hover:bg-[#E7E7FC] rounded-[24px] p-5 min-h-[168px] flex flex-col items-center justify-center gap-3.5 transition-all cursor-pointer group"
                >
                    <div className="w-11 h-11 rounded-2xl bg-[#6C6CE5] group-hover:scale-105 text-white flex items-center justify-center shadow-[0_10px_20px_-6px_rgba(108,108,229,0.55)] transition-transform">
                        <Plus className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#6C6CE5]">Tempel Teks Word</span>
                </button>

                {/* Card 2: Lanjut Bab 1 */}
                <Link
                    href={route('workspace.index')}
                    className="bg-white hover:-translate-y-0.5 rounded-[24px] p-5 min-h-[168px] shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] hover:shadow-[0_16px_36px_-12px_rgba(108,108,229,0.18)] flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer"
                >
                    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
                        <rect x="14" y="12" width="32" height="38" rx="6" stroke="#191834" strokeWidth="2.2" />
                        <path d="M14 21H46" stroke="#191834" strokeWidth="2.2" />
                        <path d="M14 17C14 13.7 16.7 12 20 12H40C43.3 12 46 13.7 46 17V21H14V17Z" fill="#B6B6F7" />
                        <path d="M22 9V14M30 9V14M38 9V14" stroke="#191834" strokeWidth="2.2" strokeLinecap="round" />
                        <rect x="20" y="27" width="7" height="7" rx="1.5" stroke="#191834" strokeWidth="1.8" />
                        <rect x="20" y="38" width="7" height="7" rx="1.5" fill="#6C6CE5" stroke="#191834" strokeWidth="1.8" />
                        <path d="M31 30.5H40M31 41.5H36" stroke="#191834" strokeWidth="2" strokeLinecap="round" />
                        <path d="M40 39L49 44L44.5 46L42.5 50.5L40 39Z" fill="white" stroke="#191834" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                    <div>
                        <p className="text-[13px] font-bold text-[#191834]">Lanjut Bab 1</p>
                        <p className="text-[11px] text-[#8E92A4] mt-0.5">
                            {revisionsCount} paragraf butuh diff
                        </p>
                    </div>
                </Link>

                {/* Card 3: Log Bimbingan */}
                <Link
                    href={route('bimbingan.index')}
                    className="bg-white hover:-translate-y-0.5 rounded-[24px] p-5 min-h-[168px] shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] hover:shadow-[0_16px_36px_-12px_rgba(108,108,229,0.18)] flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer"
                >
                    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
                        <path d="M10 18C22 25 42 25 54 16" stroke="#191834" strokeWidth="2" strokeLinecap="round" />
                        <g transform="rotate(-8 24 34)">
                            <rect x="16" y="22" width="17" height="22" rx="3" fill="white" stroke="#191834" strokeWidth="2" />
                            <path d="M20 28H29M20 33H29M20 38H26" stroke="#8E92A4" strokeWidth="1.8" strokeLinecap="round" />
                        </g>
                        <g transform="rotate(8 38 38)">
                            <rect x="30" y="26" width="18" height="23" rx="3" fill="#EFEFFD" stroke="#191834" strokeWidth="2" />
                            <path d="M34 33H44M34 38H44M34 43H40" stroke="#6C6CE5" strokeWidth="1.8" strokeLinecap="round" />
                        </g>
                    </svg>
                    <div>
                        <p className="text-[13px] font-bold text-[#191834]">Log Bimbingan</p>
                        <p className="text-[11px] text-[#8E92A4] mt-0.5">
                            {pendingBimbinganCount} arahan belum selesai
                        </p>
                    </div>
                </Link>

                {/* Card 4: Share ke Dospem */}
                <button
                    type="button"
                    onClick={onOpenShare}
                    className="bg-white hover:-translate-y-0.5 rounded-[24px] p-5 min-h-[168px] shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] hover:shadow-[0_16px_36px_-12px_rgba(108,108,229,0.18)] flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer"
                >
                    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
                        <rect x="12" y="18" width="38" height="28" rx="6" fill="white" stroke="#191834" strokeWidth="2.2" />
                        <path d="M12 26H50" stroke="#191834" strokeWidth="2" />
                        <circle cx="18" cy="22" r="1.4" fill="#6C6CE5" />
                        <circle cx="23" cy="22" r="1.4" fill="#191834" />
                        <rect x="18" y="31" width="16" height="5" rx="2" fill="#B6B6F7" />
                        <path d="M18 40H32" stroke="#191834" strokeWidth="2" strokeLinecap="round" />
                        <rect x="35" y="42" width="17" height="6" rx="3" fill="#6C6CE5" />
                        <path d="M40 12H50M50 12L46 8M50 12L46 16" stroke="#6C6CE5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                        <p className="text-[13px] font-bold text-[#191834]">Share ke Dospem</p>
                        <p className="text-[11px] text-[#8E92A4] mt-0.5">Link laporan & chat WA</p>
                    </div>
                </button>
            </div>
        </section>
    );
}

