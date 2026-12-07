import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Eye, EyeOff } from 'lucide-react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { QaFlashcard } from '@/Components/qa/QaFlashcard';
import type { QaCardItem } from '@/types/thesis';

interface QaPageProps {
    qaCards: QaCardItem[];
}

export default function QaIndex({ qaCards }: QaPageProps) {
    const [practiceMode, setPracticeMode] = useState(false);
    const [revealedCards, setRevealedCards] = useState<Record<number, boolean>>({});
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const { data, setData, post, processing, reset } = useForm({
        category: 'Metodologi ROC-SAW',
        question: '',
        answer: '',
    });

    const filteredCards = qaCards.filter(
        (c) =>
            !searchQuery.trim() ||
            c.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.category.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const masteredCount = qaCards.filter((c) => c.mastery === 'mastered').length;

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('qa.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('question', 'answer');
                setShowAddForm(false);
            },
        });
    };

    return (
        <AppLayout globalSearch={searchQuery} onGlobalSearchChange={setSearchQuery}>
            <Head title="Defense Q&A & Flashcard Bank" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Persiapan Sidang • {masteredCount}/{qaCards.length} Dikuasai
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834] mt-0.5">
                            Defense Q&amp;A &amp; Flashcard Bank
                        </h1>
                        <p className="text-xs text-[#8E92A4] mt-0.5">
                            Latih jawaban pertanyaan kritis dosen penguji menggunakan mode Flashcard.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => {
                                setPracticeMode((v) => !v);
                                setRevealedCards({});
                            }}
                            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                                practiceMode
                                    ? 'bg-[#191834] text-white'
                                    : 'bg-[#EFEFFD] text-[#6C6CE5] hover:bg-[#E2E5FC]'
                            }`}
                        >
                            {practiceMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            <span>{practiceMode ? 'Keluar Mode Latihan' : 'Mode Latihan Flashcard'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowAddForm((v) => !v)}
                            className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Tambah Q&amp;A</span>
                        </button>
                    </div>
                </section>

                {showAddForm && (
                    <form
                        onSubmit={handleAddSubmit}
                        className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] border border-[#ECEEF6] space-y-3"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                                type="text"
                                required
                                placeholder="Kategori (mis. Metodologi)"
                                value={data.category}
                                onChange={(e) => setData('category', e.target.value)}
                                className="text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                            <input
                                type="text"
                                required
                                placeholder="Pertanyaan kritis dosen penguji..."
                                value={data.question}
                                onChange={(e) => setData('question', e.target.value)}
                                className="sm:col-span-2 text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                            />
                        </div>
                        <textarea
                            rows={3}
                            required
                            placeholder="Jawaban ilmiah..."
                            value={data.answer}
                            onChange={(e) => setData('answer', e.target.value)}
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] outline-none focus:bg-white focus:border-[#6C6CE5]"
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="px-4 py-2 rounded-xl bg-[#F7F8FC] text-xs font-bold text-[#6E7287] cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 rounded-xl bg-[#6C6CE5] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Kartu'}
                            </button>
                        </div>
                    </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredCards.map((card, idx) => (
                        <QaFlashcard
                            key={card.id}
                            card={card}
                            index={idx}
                            practiceMode={practiceMode}
                            revealed={Boolean(revealedCards[card.id])}
                            onToggleReveal={() =>
                                setRevealedCards((prev) => ({
                                    ...prev,
                                    [card.id]: !prev[card.id],
                                }))
                            }
                            onToggleMastery={(nextMastery) =>
                                router.patch(
                                    route('qa.update', card.id),
                                    { mastery: nextMastery },
                                    { preserveScroll: true },
                                )
                            }
                            onDelete={() =>
                                router.delete(route('qa.destroy', card.id), {
                                    preserveScroll: true,
                                })
                            }
                        />
                    ))}
                </div>
            </PageTransition>
        </AppLayout>
    );
}

