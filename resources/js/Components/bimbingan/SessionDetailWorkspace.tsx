import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import {
    Download,
    StickyNote,
    ClipboardCheck,
    Sparkles,
    Plus,
} from 'lucide-react';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/Components/ui/tabs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { downloadTextFile, formatDateId } from '@/lib/formatters';
import type { BimbinganSessionItem } from '@/types/thesis';

const DEMO_LIVE_NOTEPAD_TEXT = `[Edukasi] Dr. Hendra menjelaskan bahwa ROC (Rank Order Centroid) bukan sekadar memberi bobot acak, melainkan konversi matematis dari urutan prioritas kriteria agar konsisten dan bebas bias subjektif user.
[Revisi] Bab 1 Paragraf 2: Tambahkan angka persentase tiket kritis yang telat SLA 24 jam selama 4 bulan observasi.
[Edukasi] Saat uji sensitivitas nanti di Bab 4, bandingkan hasil ranking SAW jika urutan kriteria C2 dan C3 ditukar untuk melihat kestabilan sistem.
[Revisi] Bab 3 Metodologi: Lengkapi tabel rubrik penilaian skala Likert 1-5 untuk keempat kriteria keluhan.`;

interface SessionDetailWorkspaceProps {
    session: BimbinganSessionItem | null;
    paragraphs: Array<{
        id: number;
        chapter_name: string;
        sub_chapter: string;
        paragraph_number: number;
    }>;
}

export function SessionDetailWorkspace({
    session,
    paragraphs,
}: SessionDetailWorkspaceProps) {
    const [activeTab, setActiveTab] = useState('notepad');
    const [notepadDraft, setNotepadDraft] = useState(session?.notepad_content || '');
    const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
    const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');
    const [newItemText, setNewItemText] = useState('');
    const [newItemType, setNewItemType] = useState('Revisi Teknis');
    const [newItemTarget, setNewItemTarget] = useState('Umum');
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setNotepadDraft(session?.notepad_content || '');
        setSaveStatus('saved');
    }, [session?.id]);

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    if (!session) {
        return (
            <div className="lg:col-span-8 bg-white rounded-[24px] p-12 text-center text-xs text-[#8E92A4] shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)]">
                Pilih sesi di sebelah kiri atau buat sesi baru.
            </div>
        );
    }

    const scheduleAutoSave = (nextContent: string) => {
        setNotepadDraft(nextContent);
        setSaveStatus('saving');

        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            router.patch(
                route('bimbingan.sessions.notepad', session.id),
                { notepad_content: nextContent },
                {
                    preserveScroll: true,
                    preserveState: true,
                    onFinish: () => setSaveStatus('saved'),
                },
            );
        }, 1500);
    };

    const handleExtract = () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        // Pastikan konten terbaru tersimpan dulu sebelum ekstrak
        router.patch(
            route('bimbingan.sessions.notepad', session.id),
            { notepad_content: notepadDraft },
            {
                preserveScroll: true,
                onSuccess: () => {
                    router.post(
                        route('bimbingan.sessions.extract', session.id),
                        {},
                        {
                            preserveScroll: true,
                            onSuccess: () => setActiveTab('checklist'),
                        },
                    );
                },
            },
        );
    };

    const handleDownload = (format: 'md' | 'txt') => {
        const safeSlug = session.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        if (format === 'md') {
            const checklistMd =
                session.items.length > 0
                    ? session.items
                          .map((item) => `- [${item.is_done ? 'x' : ' '}] **(${item.type})** ${item.text}`)
                          .join('\n')
                    : '_Belum ada poin checklist._';
            const md = `# ${session.title}\n\n- **Tanggal:** ${formatDateId(
                session.session_date,
            )}\n- **Pembimbing/Kategori:** ${session.dosen}\n- **Mode:** ${
                session.mode
            }\n\n## Catatan Notepad\n${notepadDraft.trim() || '_Kosong_'}\n\n## Action Checklist\n${checklistMd}\n`;
            downloadTextFile(`${safeSlug || 'catatan'}.md`, md, 'text/markdown;charset=utf-8');
            toast.success('Catatan diunduh sebagai file .md!');
        } else {
            const checklistTxt =
                session.items.length > 0
                    ? session.items
                          .map((item, idx) => `${idx + 1}. [${item.is_done ? 'DONE' : 'TODO'}] ${item.text}`)
                          .join('\n')
                    : 'Belum ada poin checklist.';
            const txt = `${session.title}\nTanggal: ${formatDateId(session.session_date)} | ${
                session.dosen
            }\n\n[NOTEPAD]\n${notepadDraft.trim() || 'Kosong'}\n\n[CHECKLIST]\n${checklistTxt}\n`;
            downloadTextFile(`${safeSlug || 'catatan'}.txt`, txt, 'text/plain;charset=utf-8');
            toast.success('Catatan diunduh sebagai file .txt!');
        }
    };

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newItemText.trim()) return;

        const matchedPara = paragraphs.find(
            (p) => `${p.sub_chapter} - #P${p.paragraph_number}` === newItemTarget,
        );

        router.post(
            route('bimbingan.items.store'),
            {
                bimbingan_session_id: session.id,
                paragraph_id: matchedPara?.id ?? null,
                text: newItemText.trim(),
                type: newItemType,
                target_label: newItemTarget,
            },
            {
                preserveScroll: true,
                onSuccess: () => setNewItemText(''),
            },
        );
    };

    const filteredItems = session.items.filter((item) => {
        if (statusFilter === 'pending') return !item.is_done;
        if (statusFilter === 'done') return item.is_done;
        return true;
    });

    return (
        <div className="lg:col-span-8 bg-white rounded-[24px] shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] overflow-hidden">
            {/* Session Header + Download Buttons */}
            <div className="p-5 sm:p-6 border-b border-[#F0F1F8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#6C6CE5] mb-1">
                        <span>{session.dosen}</span>
                        <span>•</span>
                        <span>{formatDateId(session.session_date)}</span>
                        <span>•</span>
                        <span className="text-[#8E92A4]">{session.mode}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#191834]">
                        {session.title}
                    </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => handleDownload('md')}
                        className="px-3 py-1.5 rounded-xl bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh .md</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleDownload('txt')}
                        className="px-3 py-1.5 rounded-xl bg-[#F7F8FC] hover:bg-[#191834] text-[#191834] hover:text-white border border-[#ECEEF6] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh .txt</span>
                    </button>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="px-5 sm:px-6 pt-3 border-b border-[#F0F1F8] flex items-center justify-between gap-2 bg-[#FAFBFD]">
                    <TabsList className="border-b-0">
                        <TabsTrigger value="notepad" className="inline-flex items-center gap-1.5">
                            <StickyNote className="w-3.5 h-3.5" />
                            <span>Notepad Catatan</span>
                        </TabsTrigger>
                        <TabsTrigger value="checklist" className="inline-flex items-center gap-1.5">
                            <ClipboardCheck className="w-3.5 h-3.5" />
                            <span>Action Checklist ({session.items.length})</span>
                        </TabsTrigger>
                    </TabsList>
                    <span className="text-[10px] font-semibold text-[#5BB996] pb-2">
                        {saveStatus === 'saving' ? '● Menyimpan...' : '● Auto-saved'}
                    </span>
                </div>

                {/* TAB 1: LIVE NOTEPAD */}
                <TabsContent value="notepad" className="p-5 sm:p-6 space-y-4 mt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {[
                                { tag: '[Edukasi] ', label: '+ [Edukasi]', cls: 'bg-[#EFEFFD] text-[#6C6CE5]' },
                                { tag: '[Revisi] ', label: '+ [Revisi]', cls: 'bg-[#FEF3C7] text-[#B45309]' },
                                { tag: '[Ide Pribadi] ', label: '+ [Ide Pribadi]', cls: 'bg-[#E9F8F2] text-[#2F8F6B]' },
                            ].map((chip) => (
                                <button
                                    key={chip.label}
                                    type="button"
                                    onClick={() =>
                                        scheduleAutoSave(
                                            `${notepadDraft ? `${notepadDraft}\n` : ''}${chip.tag}`,
                                        )
                                    }
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${chip.cls}`}
                                >
                                    {chip.label}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                scheduleAutoSave(DEMO_LIVE_NOTEPAD_TEXT);
                                toast.success('Contoh catatan bimbingan dimuat ke Notepad!');
                            }}
                            className="text-[11px] font-bold text-[#6C6CE5] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Muat Demo Notepad</span>
                        </button>
                    </div>

                    <textarea
                        rows={11}
                        value={notepadDraft}
                        onChange={(e) => scheduleAutoSave(e.target.value)}
                        placeholder="Ketik penjelasan materi dosen, poin revisi, atau catatan pribadimu di sini secara bebas..."
                        className="w-full text-[13.5px] leading-[1.85] text-[#191834] p-4 rounded-2xl border border-[#ECEEF6] bg-[#FAFBFD] focus:bg-white focus:border-[#6C6CE5] outline-none font-mono"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <p className="text-[11px] text-[#8E92A4]">
                            Baris berawalan <strong>[Edukasi]</strong> otomatis masuk ke{' '}
                            <strong>Defense Q&amp;A Bank</strong> saat diekstrak.
                        </p>
                        <button
                            type="button"
                            onClick={handleExtract}
                            className="px-4 py-2.5 rounded-xl bg-[#191834] hover:bg-[#2A2852] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Ekstrak ke Action Checklist →</span>
                        </button>
                    </div>
                </TabsContent>

                {/* TAB 2: ACTION CHECKLIST */}
                <TabsContent value="checklist" className="p-5 sm:p-6 space-y-4 mt-0">
                    <form
                        onSubmit={handleAddItem}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 rounded-2xl bg-[#F7F8FC] border border-[#ECEEF6]"
                    >
                        <input
                            type="text"
                            value={newItemText}
                            onChange={(e) => setNewItemText(e.target.value)}
                            placeholder="Tambah poin arahan / tugas baru lalu tekan Enter..."
                            className="sm:col-span-5 text-xs px-3 py-2 rounded-xl bg-white border border-[#ECEEF6] outline-none focus:border-[#6C6CE5]"
                        />
                        <div className="sm:col-span-3">
                            <Select value={newItemType} onValueChange={setNewItemType}>
                                <SelectTrigger className="bg-white h-9">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Revisi Teknis">Revisi Teknis</SelectItem>
                                    <SelectItem value="Materi & Edukasi">Materi &amp; Edukasi (Q&amp;A)</SelectItem>
                                    <SelectItem value="Catatan Pribadi">Catatan Pribadi</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="sm:col-span-3">
                            <Select value={newItemTarget} onValueChange={setNewItemTarget}>
                                <SelectTrigger className="bg-white h-9">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Umum">Umum</SelectItem>
                                    {paragraphs.map((p) => {
                                        const label = `${p.sub_chapter} - #P${p.paragraph_number}`;
                                        return (
                                            <SelectItem key={p.id} value={label}>
                                                {label}
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                        <button
                            type="submit"
                            className="sm:col-span-1 py-2 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </form>

                    <div className="flex items-center gap-2">
                        {(
                            [
                                { id: 'all', label: 'Semua' },
                                { id: 'pending', label: 'Masih Pending' },
                                { id: 'done', label: 'Sudah Selesai' },
                            ] as const
                        ).map((st) => (
                            <button
                                type="button"
                                key={st.id}
                                onClick={() => setStatusFilter(st.id)}
                                className={`px-3 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                                    statusFilter === st.id
                                        ? 'bg-[#EFEFFD] text-[#6C6CE5]'
                                        : 'bg-[#F7F8FC] text-[#6E7287]'
                                }`}
                            >
                                {st.label}
                            </button>
                        ))}
                    </div>

                    {filteredItems.length === 0 ? (
                        <div className="p-8 rounded-2xl bg-[#FAFBFD] border border-dashed border-[#CBD0E4] text-center text-xs text-[#8E92A4]">
                            Belum ada poin checklist pada sesi ini. Tambahkan di atas atau ekstrak
                            dari tab Notepad.
                        </div>
                    ) : (
                        <div className="space-y-2.5">
                            {filteredItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="p-3.5 rounded-2xl bg-[#FAFBFD] border border-[#ECEEF6] flex items-start justify-between gap-3"
                                >
                                    <label className="flex items-start gap-3 cursor-pointer flex-1">
                                        <input
                                            type="checkbox"
                                            checked={item.is_done}
                                            onChange={() =>
                                                router.patch(
                                                    route('bimbingan.items.toggle', item.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                            className="mt-1 w-4 h-4 rounded accent-[#6C6CE5]"
                                        />
                                        <div className="space-y-1">
                                            <p
                                                className={`text-xs font-bold leading-relaxed ${
                                                    item.is_done
                                                        ? 'line-through text-[#9CA0B2]'
                                                        : 'text-[#191834]'
                                                }`}
                                            >
                                                {item.text}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                                                <span className="px-2 py-0.5 rounded-md bg-white border border-[#ECEEF6] text-[#6C6CE5]">
                                                    {item.type}
                                                </span>
                                                <span className="px-2 py-0.5 rounded-md bg-[#EFEFFD] text-[#191834]">
                                                    {item.target_label}
                                                </span>
                                            </div>
                                        </div>
                                    </label>

                                    {item.paragraph_id && (
                                        <Link
                                            href={route('workspace.index', {
                                                paragraph: item.paragraph_id,
                                            })}
                                            className="px-2.5 py-1 rounded-lg bg-[#EFEFFD] hover:bg-[#6C6CE5] text-[#6C6CE5] hover:text-white text-[10px] font-bold shrink-0 transition-colors"
                                        >
                                            Buka Diff →
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}

