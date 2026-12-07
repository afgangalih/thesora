import { useMemo, useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { Share2, ExternalLink, Copy, Check, Send, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogCloseButton,
} from '@/Components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/Components/ui/tabs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { copyTextSafely, formatDateId, getChapterStatusPillClass } from '@/lib/formatters';
import type { SharedPageProps } from '@/types/thesis';

interface ShareReportModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ShareReportModal({ open, onOpenChange }: ShareReportModalProps) {
    const { auth, activeProject } = usePage<SharedPageProps>().props;
    const [selectedWaRecipient, setSelectedWaRecipient] = useState<'dosbing1' | 'dosbing2'>('dosbing1');
    const [linkCopied, setLinkCopied] = useState(false);
    const [waCopied, setWaCopied] = useState(false);
    const [regenerating, setRegenerating] = useState(false);

    const user = auth.user;

    const generatedWaMessage = useMemo(() => {
        if (!activeProject || !user) return '';
        const recipientName =
            selectedWaRecipient === 'dosbing1'
                ? `Bapak/Ibu ${activeProject.dosbing_1}`
                : `Bapak/Ibu ${activeProject.dosbing_2 || activeProject.dosbing_1}`;

        const doneItems = activeProject.completed_bimbingan || [];
        const doneBullets =
            doneItems.length > 0
                ? doneItems.map((item, i) => `${i + 1}. ${item.text}`).join('\n')
                : '1. Finalisasi draf Bab 1–3 dan validasi pustaka terbaru.';

        const targetDateText = activeProject.target_date
            ? formatDateId(activeProject.target_date)
            : 'jadwal target';

        return `Assalamu'alaikum Wr. Wb. / Selamat pagi ${recipientName},\n\nMohon maaf mengganggu waktunya. Saya ${user.name}${user.nim ? ` (NIM: ${user.nim})` : ''}, mahasiswa bimbingan skripsi dengan judul "${activeProject.title}".\n\nIzin melaporkan progres penulisan skripsi saat ini telah mencapai ${activeProject.overall_progress}%. Berikut beberapa poin perbaikan yang telah saya selesaikan:\n${doneBullets}\n\nLaporan progres lengkap beserta perbandingan revisi dapat Bapak/Ibu tinjau melalui tautan berikut:\n${activeProject.public_report_url}\n\nApabila Bapak/Ibu berkenan, mohon arahan untuk jadwal bimbingan selanjutnya sebelum ${activeProject.target_event} (${targetDateText}). Terima kasih banyak atas bimbingan dan waktunya.\n\nHormat saya,\n${user.name}`;
    }, [activeProject, user, selectedWaRecipient]);

    if (!activeProject || !user) return null;

    const handleCopyLink = async () => {
        await copyTextSafely(activeProject.public_report_url);
        setLinkCopied(true);
        toast.success('Link laporan progres disalin!');
        setTimeout(() => setLinkCopied(false), 2000);
    };

    const handleCopyWa = async () => {
        await copyTextSafely(generatedWaMessage);
        setWaCopied(true);
        toast.success('Pesan WhatsApp sopan disalin ke clipboard!');
        setTimeout(() => setWaCopied(false), 2000);
    };

    const handleRegenerateToken = () => {
        setRegenerating(true);
        router.post(
            route('project.share.regenerate'),
            {},
            {
                preserveScroll: true,
                onFinish: () => setRegenerating(false),
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl flex flex-col max-h-[90vh]">
                <DialogHeader>
                    <DialogTitle>
                        <Share2 className="w-4 h-4 text-[#6C6CE5]" />
                        <span>Share Progress ke Dosen Pembimbing</span>
                    </DialogTitle>
                    <DialogCloseButton />
                </DialogHeader>

                <Tabs defaultValue="report" className="flex flex-col flex-1 min-h-0">
                    <div className="px-6 pt-3 bg-[#FAFBFD] border-b border-[#F0F1F8]">
                        <TabsList className="border-b-0">
                            <TabsTrigger value="report">1. Link Laporan Publik (Read-Only)</TabsTrigger>
                            <TabsTrigger value="wa">2. Generator Pesan WhatsApp Sopan</TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-4">
                        <TabsContent value="report" className="space-y-4 mt-0">
                            <div className="p-4 rounded-2xl bg-[#F7F8FC] border border-[#ECEEF6] space-y-3">
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-xs font-extrabold text-[#191834]">
                                            {user.name} {user.nim ? `(${user.nim})` : ''}
                                        </p>
                                        <p className="text-[11px] text-[#6E7287] line-clamp-1">
                                            {activeProject.title}
                                        </p>
                                    </div>
                                    <span className="px-3 py-1 rounded-xl bg-[#EFEFFD] text-[#6C6CE5] text-xs font-extrabold shrink-0">
                                        Progres {activeProject.overall_progress}%
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    {(activeProject.chapters || []).map((ch) => (
                                        <div
                                            key={ch.id}
                                            className="p-2.5 rounded-xl bg-white border border-[#ECEEF6] flex items-center justify-between text-[11px]"
                                        >
                                            <span className="font-bold text-[#191834]">{ch.code}</span>
                                            <span
                                                className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${getChapterStatusPillClass(
                                                    ch.status,
                                                )}`}
                                            >
                                                {ch.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {activeProject.gdocs_url && (
                                    <a
                                        href={activeProject.gdocs_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C6CE5] hover:underline"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                        <span>Buka Draf Google Docs Terbaru</span>
                                    </a>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold text-[#191834]">
                                        URL Laporan Read-Only (Tanpa Login)
                                    </label>
                                    <button
                                        type="button"
                                        disabled={regenerating}
                                        onClick={handleRegenerateToken}
                                        className="text-[11px] font-bold text-[#6E7287] hover:text-[#6C6CE5] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                    >
                                        <RefreshCw className={`w-3 h-3 ${regenerating ? 'animate-spin' : ''}`} />
                                        <span>Reset Token</span>
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        readOnly
                                        value={activeProject.public_report_url}
                                        className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] font-mono text-[#191834]"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleCopyLink}
                                        className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                                    >
                                        {linkCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                        <span>{linkCopied ? 'Tersalin!' : 'Salin Link'}</span>
                                    </button>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="wa" className="space-y-4 mt-0">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-[#191834]">Pilih Dosen Tujuan</label>
                                <Select
                                    value={selectedWaRecipient}
                                    onValueChange={(v) => setSelectedWaRecipient(v as 'dosbing1' | 'dosbing2')}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="dosbing1">
                                            Dosbing 1 — {activeProject.dosbing_1}
                                        </SelectItem>
                                        {activeProject.dosbing_2 && (
                                            <SelectItem value="dosbing2">
                                                Dosbing 2 — {activeProject.dosbing_2}
                                            </SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            <textarea
                                rows={10}
                                readOnly
                                value={generatedWaMessage}
                                className="w-full text-xs leading-relaxed p-4 rounded-2xl border border-[#ECEEF6] bg-[#FAFBFD] text-[#191834] outline-none"
                            />

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={handleCopyWa}
                                    className="px-5 py-2.5 rounded-xl bg-[#5BB996] hover:bg-[#4CA885] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                                >
                                    {waCopied ? <Check className="w-4 h-4" /> : <Send className="w-3.5 h-3.5" />}
                                    <span>{waCopied ? 'Tersalin!' : 'Salin Pesan WhatsApp'}</span>
                                </button>
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}

