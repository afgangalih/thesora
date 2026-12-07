import { useEffect } from 'react';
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
import { Button } from '@/Components/ui/button';
import { CHAPTER_SUBCHAPTERS } from '@/types/thesis';

interface WordSplitModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultChapter?: string;
    defaultSubChapter?: string;
    initialText?: string;
}

export function WordSplitModal({
    open,
    onOpenChange,
    defaultChapter = 'Bab 1: Pendahuluan',
    defaultSubChapter = '1.1 Latar Belakang',
    initialText = '',
}: WordSplitModalProps) {
    const { data, setData, post, processing, reset } = useForm({
        chapter_name: defaultChapter,
        sub_chapter: defaultSubChapter,
        raw_text: initialText,
    });

    useEffect(() => {
        if (open) {
            setData({
                chapter_name: defaultChapter,
                sub_chapter: defaultSubChapter,
                raw_text: initialText,
            });
        }
    }, [open, defaultChapter, defaultSubChapter, initialText]);

    const chapters = Object.keys(CHAPTER_SUBCHAPTERS);
    const subChapters = CHAPTER_SUBCHAPTERS[data.chapter_name] || [];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.raw_text.trim()) return;

        post(route('paragraphs.bulk-split'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('raw_text');
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Pecah Teks Word Menjadi Blok Paragraf</DialogTitle>
                        <DialogCloseButton />
                    </DialogHeader>

                    <div className="p-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Target Bab</label>
                                <Select
                                    value={data.chapter_name}
                                    onValueChange={(ch) => {
                                        const firstSub = (CHAPTER_SUBCHAPTERS[ch] || [])[0] || '';
                                        setData({
                                            ...data,
                                            chapter_name: ch,
                                            sub_chapter: firstSub,
                                        });
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {chapters.map((ch) => (
                                            <SelectItem key={ch} value={ch}>
                                                {ch}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#191834]">Target Sub-Bab</label>
                                <Select
                                    value={data.sub_chapter}
                                    onValueChange={(sub) => setData('sub_chapter', sub)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subChapters.map((sub) => (
                                            <SelectItem key={sub} value={sub}>
                                                {sub}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <textarea
                            rows={7}
                            required
                            value={data.raw_text}
                            onChange={(e) => setData('raw_text', e.target.value)}
                            placeholder="Tempel teks multi-paragraf dari Microsoft Word di sini (pisahkan paragraf dengan Enter)..."
                            className="w-full text-xs sm:text-sm p-4 rounded-2xl border border-[#ECEEF6] bg-[#F7F8FC] focus:bg-white focus:border-[#6C6CE5] outline-none"
                        />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Memproses...' : 'Proses & Pecah Paragraf'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
