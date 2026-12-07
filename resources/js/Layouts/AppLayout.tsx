import { useEffect, useState, type ReactNode } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    FileText,
    Kanban,
    FileUp,
    ClipboardCheck,
    BrainCircuit,
    BookOpen,
    GitCompare,
    Presentation,
    CheckSquare,
    Share2,
    Layers,
    Workflow,
    Search,
    Bell,
    Settings,
    Download,
    Menu,
    X,
    LogOut,
} from 'lucide-react';
import { toast } from 'sonner';
import { Sheet, SheetContent, SheetTitle } from '@/Components/ui/sheet';
import { Toaster } from '@/Components/ui/sonner';
import { ShareReportModal } from '@/Components/shared/ShareReportModal';
import { WordSplitModal } from '@/Components/workspace/WordSplitModal';
import type { SharedPageProps } from '@/types/thesis';

interface AppLayoutProps {
    children: ReactNode;
    globalSearch?: string;
    onGlobalSearchChange?: (val: string) => void;
    onOpenReminderModal?: () => void;
    onOpenShareModal?: () => void;
    onOpenWordSplitModal?: () => void;
}

export function AppLayout({
    children,
    globalSearch = '',
    onGlobalSearchChange,
    onOpenReminderModal,
}: AppLayoutProps) {
    const { sidebarBadges, flash } = usePage<SharedPageProps>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [wordSplitModalOpen, setWordSplitModalOpen] = useState(false);

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.warning) toast.warning(flash.warning);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    const navItems = [
        { routeName: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 0 },
        { routeName: 'workspace.index', label: 'Chapter & Paragraph', icon: FileText, badge: sidebarBadges.revisions },
        { routeName: 'kanban.index', label: 'Kanban Task Progres', icon: Kanban, badge: sidebarBadges.kanbanPending },
        { routeName: 'documents.index', label: 'Upload & Preview Word', icon: FileUp, badge: 0 },
        { routeName: 'bimbingan.index', label: 'Bimbingan & Notepad', icon: ClipboardCheck, badge: sidebarBadges.bimbinganPending },
        { routeName: 'qa.index', label: 'Defense Q&A Bank', icon: BrainCircuit, badge: 0 },
        { routeName: 'literature.index', label: 'Literature & Ref', icon: BookOpen, badge: 0 },
        { routeName: 'red-thread.index', label: 'Red-Thread Checker', icon: GitCompare, badge: 0 },
        { routeName: 'deck.index', label: 'Defense Deck PPT', icon: Presentation, badge: 0 },
        { routeName: 'milestones.index', label: 'Milestone & Berkas', icon: CheckSquare, badge: 0 },
    ];

    const isRouteActive = (name: string) => {
        try {
            return Boolean(route().current(name));
        } catch {
            return false;
        }
    };

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-[#F7F8FC] text-[#191834] font-sans antialiased selection:bg-[#6C6CE5]/20 selection:text-[#191834]">
            {/* MOBILE TOP BAR */}
            <div className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECEEF6] px-4 py-3 flex items-center justify-between">
                <Link href={route('dashboard')} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#6C6CE5] text-white flex items-center justify-center shadow-sm">
                        <Layers className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm text-[#191834]">ThesisFlow</span>
                </Link>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setShareModalOpen(true)}
                        className="px-3 py-1.5 rounded-xl bg-[#191834] text-white text-xs font-semibold cursor-pointer"
                    >
                        Share
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        className="p-2 rounded-xl bg-[#F2F3FD] text-[#6C6CE5] cursor-pointer"
                        aria-label="Menu"
                    >
                        <Menu className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* MOBILE NAVIGATION DRAWER (shadcn Sheet) */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetContent
                    side="left"
                    className="w-64 bg-[#6C6CE5] text-white p-5 flex flex-col justify-between border-none"
                >
                    <SheetTitle className="sr-only">Navigasi ThesisFlow</SheetTitle>
                    <div className="space-y-1 overflow-y-auto">
                        <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/15">
                            <span className="font-bold text-base">ThesisFlow</span>
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-1 text-white/80 hover:text-white cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = isRouteActive(item.routeName);
                            return (
                                <Link
                                    key={item.routeName}
                                    href={route(item.routeName)}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                                        active
                                            ? 'bg-white text-[#6C6CE5]'
                                            : 'text-white/85 hover:bg-white/10'
                                    }`}
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon className="w-4 h-4" />
                                        <span>{item.label}</span>
                                    </span>
                                    {item.badge > 0 && (
                                        <span
                                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                                                active
                                                    ? 'bg-[#6C6CE5] text-white'
                                                    : 'bg-[#5BB996] text-white'
                                            }`}
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="space-y-2 pt-3 border-t border-white/15">
                        <button
                            type="button"
                            onClick={() => {
                                setMobileMenuOpen(false);
                                setShareModalOpen(true);
                            }}
                            className="w-full py-2.5 rounded-xl bg-[#191834] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share ke Dospem</span>
                        </button>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Keluar</span>
                        </button>
                    </div>
                </SheetContent>
            </Sheet>

            {/* CURVED PERIWINKLE LEFT ICON RAIL */}
            <aside className="hidden lg:flex fixed left-0 top-1/2 -translate-y-1/2 z-40 w-[68px] py-5 bg-gradient-to-b from-[#6C6CE5] to-[#7474EC] rounded-r-[34px] flex-col items-center gap-2.5 shadow-[8px_12px_32px_-8px_rgba(108,108,229,0.42)]">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isRouteActive(item.routeName);
                    return (
                        <div key={item.routeName} className="relative group">
                            <Link
                                href={route(item.routeName)}
                                className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all cursor-pointer relative ${
                                    active
                                        ? 'bg-white text-[#6C6CE5] shadow-[0_6px_16px_rgba(25,24,52,0.18)] scale-105'
                                        : 'text-white/80 hover:bg-white/15 hover:text-white'
                                }`}
                                aria-label={item.label}
                            >
                                <Icon className="w-[17px] h-[17px]" strokeWidth={active ? 2.2 : 1.9} />
                                {item.badge > 0 && (
                                    <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#5BB996] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-[#6C6CE5]">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                            <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#191834] text-white text-[11px] font-semibold px-3 py-1.5 rounded-xl shadow-lg z-50">
                                {item.label}
                            </div>
                        </div>
                    );
                })}
            </aside>

            {/* MAIN PAGE CONTAINER */}
            <div className="lg:pl-[92px] pr-4 sm:pr-6 lg:pr-8 pl-4 sm:pl-6 max-w-[1440px] mx-auto pb-12">
                {/* TOP COMMAND BAR */}
                <header className="hidden lg:flex items-center justify-between gap-4 py-5 mb-2">
                    <nav className="flex items-center gap-7">
                        {[
                            { routeName: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                            { routeName: 'workspace.index', label: 'Workspace', icon: Workflow },
                            { routeName: 'bimbingan.index', label: 'Bimbingan', icon: Layers },
                        ].map((tab) => {
                            const Icon = tab.icon;
                            const active = isRouteActive(tab.routeName);
                            return (
                                <Link
                                    key={tab.routeName}
                                    href={route(tab.routeName)}
                                    className={`flex items-center gap-2 text-[13px] pb-1.5 border-b-2 transition-colors cursor-pointer ${
                                        active
                                            ? 'border-[#6C6CE5] text-[#191834] font-bold'
                                            : 'border-transparent text-[#8E92A4] hover:text-[#191834] font-medium'
                                    }`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    <span>{tab.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="relative w-72 xl:w-80">
                        <Search className="w-3.5 h-3.5 text-[#8E92A4] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={globalSearch}
                            onChange={(e) => onGlobalSearchChange?.(e.target.value)}
                            placeholder="Cari bab, revisi, atau pustaka..."
                            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white border border-[#ECEEF6] text-[#191834] placeholder:text-[#9CA0B2] outline-none focus:border-[#6C6CE5]"
                        />
                    </div>

                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => {
                                if (onOpenReminderModal) {
                                    onOpenReminderModal();
                                } else {
                                    router.visit(route('dashboard'));
                                }
                            }}
                            className="w-9 h-9 rounded-xl bg-transparent hover:bg-white text-[#6E7287] hover:text-[#191834] flex items-center justify-center relative transition-colors cursor-pointer"
                            title="Tambah Reminder Kalender"
                        >
                            <Bell className="w-4 h-4" />
                            {sidebarBadges.remindersPending > 0 && (
                                <span className="w-2 h-2 rounded-full bg-[#E05263] absolute top-2 right-2" />
                            )}
                        </button>

                        <Link
                            href={route('milestones.index')}
                            className="w-9 h-9 rounded-xl bg-transparent hover:bg-white text-[#6E7287] hover:text-[#191834] flex items-center justify-center transition-colors cursor-pointer"
                            title="Milestone & Pengaturan Berkas"
                        >
                            <Settings className="w-4 h-4" />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setShareModalOpen(true)}
                            className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl bg-[#ECEEFE] hover:bg-[#E2E5FC] text-[#191834] text-xs font-semibold transition-colors cursor-pointer"
                        >
                            <Download className="w-3.5 h-3.5 text-[#6C6CE5]" />
                            <span>Export</span>
                            <span className="px-2 py-0.5 rounded-lg bg-[#6C6CE5] text-white text-[10px] font-bold">
                                WA
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setWordSplitModalOpen(true)}
                            className="px-4 py-2 rounded-xl bg-[#191834] hover:bg-[#27254D] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                        >
                            + Pecah Word
                        </button>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-9 h-9 rounded-xl bg-transparent hover:bg-[#FFE4E6] text-[#8E92A4] hover:text-[#BE123C] flex items-center justify-center transition-colors cursor-pointer"
                            title="Keluar"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </header>

                <main>{children}</main>
            </div>

            <ShareReportModal open={shareModalOpen} onOpenChange={setShareModalOpen} />
            <WordSplitModal open={wordSplitModalOpen} onOpenChange={setWordSplitModalOpen} />
            <Toaster />
        </div>
    );
}

