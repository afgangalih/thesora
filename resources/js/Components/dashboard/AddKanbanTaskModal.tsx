import { useForm } from '@inertiajs/react';
import { Kanban } from 'lucide-react';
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

interface AddKanbanTaskModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddKanbanTaskModal({ open, onOpenChange }: AddKanbanTaskModalProps) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        chapter: 'Bab 1',
        priority: 'High',
        column_status: 'todo',
        due_date: '2026-12-14',
        assignee: 'Dosbing 1',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('kanban.store'), {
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
                            <Kanban className="w-4 h-4 text-[#6C6CE5]" />
                            <span>Tambah Task Kanban Baru</span>
                        </DialogTitle>
                        <DialogCloseButton />
                    </DialogHeader>

                    <div className="p-6 space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#191834]">Judul Task</label>
                            <input
                                type="text"
                                required
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Contoh: Lengkapi tabel hasil uji Spearman Rank"
                                className="w-full text-xs px-4 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                            {errors.title && <p className="text-[11px] text-[#D14357]">{errors.title}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Kolom Status</label>
                                <Select
                                    value={data.column_status}
                                    onValueChange={(val) => setData('column_status', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="todo">Backlog / Todo</SelectItem>
                                        <SelectItem value="inprogress">In Progress</SelectItem>
                                        <SelectItem value="review">Review Dosen</SelectItem>
                                        <SelectItem value="done">Done / ACC</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Prioritas</label>
                                <Select
                                    value={data.priority}
                                    onValueChange={(val) => setData('priority', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="High">High</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="Low">Low</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Bab / Area</label>
                                <Select
                                    value={data.chapter}
                                    onValueChange={(val) => setData('chapter', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {['Proposal', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Administrasi', 'Presentasi'].map(
                                            (ch) => (
                                                <SelectItem key={ch} value={ch}>
                                                    {ch}
                                                </SelectItem>
                                            ),
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Penanggung Jawab</label>
                                <Select
                                    value={data.assignee}
                                    onValueChange={(val) => setData('assignee', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Dosbing 1">Dosbing 1</SelectItem>
                                        <SelectItem value="Dosbing 2">Dosbing 2</SelectItem>
                                        <SelectItem value="Mandiri">Mandiri</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Deadline</label>
                                <DatePicker
                                    value={data.due_date}
                                    onChange={(iso) => setData('due_date', iso)}
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Task'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

