import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Bell } from 'lucide-react';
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

interface AddReminderModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultDate: string;
}

export function AddReminderModal({ open, onOpenChange, defaultDate }: AddReminderModalProps) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        event_date: defaultDate,
        event_time: '09:30',
        category: 'Bimbingan',
        dosen: 'Dosbing 1',
    });

    useEffect(() => {
        if (defaultDate) {
            setData('event_date', defaultDate);
        }
    }, [defaultDate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('reminders.store'), {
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
                        <DialogTitle>
                            <Bell className="w-4 h-4 text-[#6C6CE5]" />
                            <span>Tambah Jadwal & Reminder Kalender</span>
                        </DialogTitle>
                        <DialogCloseButton />
                    </DialogHeader>

                    <div className="p-6 space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#191834]">Judul Jadwal</label>
                            <input
                                type="text"
                                required
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Contoh: Bimbingan Offline Review Bab 2"
                                className="w-full text-xs px-4 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                            {errors.title && <p className="text-[11px] text-[#D14357]">{errors.title}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Tanggal</label>
                                <DatePicker
                                    value={data.event_date}
                                    onChange={(iso) => setData('event_date', iso)}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Jam (WIB)</label>
                                <input
                                    type="time"
                                    required
                                    value={data.event_time}
                                    onChange={(e) => setData('event_time', e.target.value)}
                                    className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:border-[#6C6CE5]"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Kategori</label>
                                <Select
                                    value={data.category}
                                    onValueChange={(val) => setData('category', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Bimbingan">Bimbingan</SelectItem>
                                        <SelectItem value="Berkas">Berkas</SelectItem>
                                        <SelectItem value="Deadline">Deadline</SelectItem>
                                        <SelectItem value="Sidang">Sidang</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Terkait</label>
                                <Select
                                    value={data.dosen}
                                    onValueChange={(val) => setData('dosen', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Dosbing 1">Dosbing 1</SelectItem>
                                        <SelectItem value="Dosbing 2">Dosbing 2</SelectItem>
                                        <SelectItem value="Dosbing 1 & 2">Dosbing 1 & 2</SelectItem>
                                        <SelectItem value="Mandiri">Mandiri</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Reminder'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

