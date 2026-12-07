import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogCloseButton,
} from '@/Components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
import { DatePicker } from '@/Components/ui/date-picker';
import { Button } from '@/Components/ui/button';

interface NewSessionModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function NewSessionModal({ open, onOpenChange }: NewSessionModalProps) {
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        dosen: 'Pribadi',
        mode: 'Catatan Mandiri',
        session_date: new Date().toISOString().slice(0, 10),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('bimbingan.sessions.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('title');
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Buat Sesi Bimbingan / Catatan Pribadi</DialogTitle>
                        <DialogCloseButton />
                    </DialogHeader>

                    <div className="p-6 space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#191834]">
                                Judul Sesi / Topik
                            </label>
                            <input
                                type="text"
                                required
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Contoh: Catatan Pribadi — Persiapan Sempro"
                                className="w-full text-xs px-4 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">
                                    Pembimbing / Tipe
                                </label>
                                <Select
                                    value={data.dosen}
                                    onValueChange={(v) => setData('dosen', v)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Pribadi">Pribadi / Mandiri</SelectItem>
                                        <SelectItem value="Dosbing 1">Dosbing 1</SelectItem>
                                        <SelectItem value="Dosbing 2">Dosbing 2</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">
                                    Mode Pertemuan
                                </label>
                                <Select
                                    value={data.mode}
                                    onValueChange={(v) => setData('mode', v)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Catatan Mandiri">Catatan Mandiri</SelectItem>
                                        <SelectItem value="Offline • Ruang Dosen">Offline • Ruang Dosen</SelectItem>
                                        <SelectItem value="Online • Google Meet">Online • Google Meet</SelectItem>
                                        <SelectItem value="Chat WhatsApp">Chat WhatsApp</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Tanggal</label>
                                <DatePicker
                                    value={data.session_date}
                                    onChange={(iso) => setData('session_date', iso)}
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Membuat...' : 'Buat & Buka Notepad'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

