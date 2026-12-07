import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Check } from 'lucide-react';
import type { DefenseSlideItem } from '@/types/thesis';

interface SlidePreviewCardProps {
    slide: DefenseSlideItem;
    totalSlides: number;
}

export function SlidePreviewCard({ slide, totalSlides }: SlidePreviewCardProps) {
    const [notes, setNotes] = useState(slide.speaker_notes || '');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setNotes(slide.speaker_notes || '');
    }, [slide.id, slide.speaker_notes]);

    const handleSaveNotes = () => {
        setSaving(true);
        router.patch(
            route('deck.update', slide.id),
            { speaker_notes: notes },
            {
                preserveScroll: true,
                onFinish: () => setSaving(false),
            },
        );
    };

    return (
        <div className="lg:col-span-9 space-y-4">
            <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] border border-[#ECEEF6]">
                <div className="bg-[#191834] text-white px-6 py-4">
                    <span className="text-[10px] uppercase text-[#A5A6F6] font-bold">
                        Slide {slide.slide_number} of {totalSlides}
                    </span>
                    <h3 className="text-lg font-bold">{slide.title}</h3>
                </div>
                <div className="p-6 space-y-3">
                    {slide.subtitle && (
                        <p className="text-xs font-bold text-[#6C6CE5]">{slide.subtitle}</p>
                    )}
                    <ul className="space-y-2.5">
                        {(slide.bullets || []).map((b, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-[#191834]">
                                <span className="w-2 h-2 rounded-full bg-[#6C6CE5] mt-2 shrink-0" />
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="bg-white rounded-[24px] p-5 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] border border-[#ECEEF6] space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#8E92A4]">
                        Speaker Notes (Naskah Bicara Presentasi)
                    </label>
                    <button
                        type="button"
                        disabled={saving}
                        onClick={handleSaveNotes}
                        className="px-3.5 py-1.5 rounded-xl bg-[#5BB996] hover:bg-[#4CA885] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                        <Check className="w-3.5 h-3.5" />
                        <span>{saving ? 'Menyimpan...' : 'Simpan Notes'}</span>
                    </button>
                </div>
                <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tulis skrip presentasi atau poin penekanan saat sidang..."
                    className="w-full text-xs leading-relaxed p-3.5 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] focus:bg-white focus:border-[#6C6CE5] outline-none"
                />
            </div>
        </div>
    );
}

