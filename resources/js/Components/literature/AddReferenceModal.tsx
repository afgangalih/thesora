import { useState } from 'react';
import { router } from '@inertiajs/react';
import { BookOpen } from 'lucide-react';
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
import { Button } from '@/Components/ui/button';

interface AddReferenceModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    currentYear: number;
}

export function AddReferenceModal({ open, onOpenChange, currentYear }: AddReferenceModalProps) {
    const [submitting, setSubmitting] = useState(false);
    const [form, setForm] = useState({
        title: '',
        authors: '',
        journal: '',
        year: String(currentYear - 1),
        chapter: 'Bab 2',
        type: 'Jurnal Nasional',
        index_badge: 'Sinta 2',
        doi: '',
        tags: '',
        summary: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const parsedTags = form.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

        router.post(
            route('literature.store'),
            {
                title: form.title,
                authors: form.authors,
                journal: form.journal,
                year: Number(form.year) || currentYear,
                chapter: form.chapter,
                type: form.type,
                index_badge: form.index_badge,
                doi: form.doi,
                tags: parsedTags,
                summary: form.summary,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setForm({
                        title: '',
                        authors: '',
                        journal: '',
                        year: String(currentYear - 1),
                        chapter: 'Bab 2',
                        type: 'Jurnal Nasional',
                        index_badge: 'Sinta 2',
                        doi: '',
                        tags: '',
                        summary: '',
                    });
                    onOpenChange(false);
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl max-h-[90vh] flex flex-col">
                <form onSubmit={handleSubmit} className="flex flex-col min-h-0">
                    <DialogHeader>
                        <DialogTitle>
                            <BookOpen className="w-4 h-4 text-[#6C6CE5]" />
                            <span>Tambah Jurnal / Referensi Baru</span>
                        </DialogTitle>
                        <DialogCloseButton />
                    </DialogHeader>

                    <div className="p-6 space-y-4 overflow-y-auto">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#191834]">Judul Jurnal / Buku</label>
                            <input
                                type="text"
                                required
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Masukkan judul lengkap artikel ilmiah atau buku..."
                                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] focus:bg-white focus:border-[#6C6CE5] outline-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Penulis (Format APA)</label>
                                <input
                                    type="text"
                                    required
                                    value={form.authors}
                                    onChange={(e) => setForm({ ...form, authors: e.target.value })}
                                    placeholder="Pratama, R. A., & Kusuma, D."
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] focus:bg-white focus:border-[#6C6CE5] outline-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Nama Jurnal / Penerbit</label>
                                <input
                                    type="text"
                                    value={form.journal}
                                    onChange={(e) => setForm({ ...form, journal: e.target.value })}
                                    placeholder="Jurnal Sistem Informasi (JSIT)"
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] focus:bg-white focus:border-[#6C6CE5] outline-none"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Tahun Terbit</label>
                                <input
                                    type="number"
                                    min={1950}
                                    max={currentYear + 1}
                                    required
                                    value={form.year}
                                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                                    className="w-full text-xs font-bold px-3 py-2 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC]"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Bab Terkait</label>
                                <Select
                                    value={form.chapter}
                                    onValueChange={(v) => setForm({ ...form, chapter: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Bab 1">Bab 1</SelectItem>
                                        <SelectItem value="Bab 2">Bab 2</SelectItem>
                                        <SelectItem value="Bab 3">Bab 3</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Jenis Sumber</label>
                                <Select
                                    value={form.type}
                                    onValueChange={(v) => setForm({ ...form, type: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Jurnal Nasional">Jurnal Nasional</SelectItem>
                                        <SelectItem value="Jurnal Internasional">Jurnal Internasional</SelectItem>
                                        <SelectItem value="Buku Referensi">Buku Referensi</SelectItem>
                                        <SelectItem value="Prosiding">Prosiding</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Indeks / Kuartil</label>
                                <Select
                                    value={form.index_badge}
                                    onValueChange={(v) => setForm({ ...form, index_badge: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {['Sinta 1', 'Sinta 2', 'Sinta 3', 'Scopus Q1', 'Scopus Q2', 'Scopus Q3', 'Buku Utama'].map(
                                            (idx) => (
                                                <SelectItem key={idx} value={idx}>
                                                    {idx}
                                                </SelectItem>
                                            ),
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">DOI (Opsional)</label>
                                <input
                                    type="text"
                                    value={form.doi}
                                    onChange={(e) => setForm({ ...form, doi: e.target.value })}
                                    placeholder="10.1000/xyz123"
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">
                                    Tags (pisahkan koma)
                                </label>
                                <input
                                    type="text"
                                    value={form.tags}
                                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                                    placeholder="ROC, SAW, Operational CRM"
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#191834]">
                                Ringkasan Temuan &amp; Relevansi
                            </label>
                            <textarea
                                rows={3}
                                value={form.summary}
                                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                                placeholder="Tulis inti temuan penelitian ini dan bagaimana kaitannya dengan skripsimu..."
                                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={submitting}>
                            {submitting ? 'Menyimpan...' : 'Simpan ke Bank Jurnal'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

