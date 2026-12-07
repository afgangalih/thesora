import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { SlidePreviewCard } from '@/Components/deck/SlidePreviewCard';
import { copyTextSafely } from '@/lib/formatters';
import type { DefenseSlideItem } from '@/types/thesis';

interface DeckPageProps {
    slides: DefenseSlideItem[];
}

export default function DeckIndex({ slides }: DeckPageProps) {
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const activeSlide = slides[activeSlideIndex] || slides[0];

    const handleCopyAll = async () => {
        const outline = slides
            .map(
                (s) =>
                    `SLIDE ${s.slide_number}: ${s.title}\n${(s.bullets || [])
                        .map((b) => `- ${b}`)
                        .join('\n')}\nSpeaker Notes: ${s.speaker_notes || '-'}`,
            )
            .join('\n\n');
        await copyTextSafely(outline);
        toast.success('Seluruh kerangka 6 slide PPT disalin!');
    };

    return (
        <AppLayout>
            <Head title="Auto-Extracted Defense Deck" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Kerangka Presentasi Sidang
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834]">
                            Auto-Extracted Defense Deck (PPT Sempro)
                        </h1>
                        <p className="text-xs text-[#8E92A4]">
                            Kerangka {slides.length} slide otomatis &amp; speaker notes tersimpan di database
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleCopyAll}
                        className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-colors"
                    >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Semua Slide</span>
                    </button>
                </section>

                {activeSlide && (
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <div className="lg:col-span-3 space-y-2">
                            {slides.map((slide, idx) => (
                                <button
                                    type="button"
                                    key={slide.id}
                                    onClick={() => setActiveSlideIndex(idx)}
                                    className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold cursor-pointer transition-colors ${
                                        idx === activeSlideIndex
                                            ? 'bg-[#6C6CE5] text-white shadow-sm'
                                            : 'bg-white text-[#191834] border border-[#ECEEF6] hover:bg-[#EFEFFD]'
                                    }`}
                                >
                                    {slide.slide_number}. {slide.title}
                                </button>
                            ))}
                        </div>

                        <SlidePreviewCard slide={activeSlide} totalSlides={slides.length} />
                    </section>
                )}
            </PageTransition>
        </AppLayout>
    );
}

