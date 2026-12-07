import { useState } from 'react';
import { Layers } from 'lucide-react';
import { MetricRing } from '@/Components/shared/MetricRing';
import { CalmThesisIllustration } from '@/Components/auth/CalmThesisIllustration';

const LOGIN_SLIDES = [
    {
        cardTitle: 'Skripsi ROC-SAW',
        cardSub: '6 Bab • 3 Revisi',
        cardTag: 'Workspace',
        cardPct: 62,
        captionTop: 'Buat pengerjaan skripsimu lebih mudah dan teratur',
        captionBrand: 'bersama ThesisFlow',
    },
    {
        cardTitle: 'Live Track Diff',
        cardSub: 'Bab 1 • Paragraf #P2',
        cardTag: 'Revisi',
        cardPct: 84,
        captionTop: 'Pantau revisi dosen kata demi kata tanpa bingung',
        captionBrand: 'bersama ThesisFlow',
    },
    {
        cardTitle: 'Target Sempro',
        cardSub: '12 Hari Lagi • Berkas',
        cardTag: 'Milestone',
        cardPct: 50,
        captionTop: 'Bagikan progres bimbingan sekali klik ke Dospem',
        captionBrand: 'bersama ThesisFlow',
    },
];

export function AuthIllustrationPanel() {
    const [slideIndex, setSlideIndex] = useState(0);
    const activeSlide = LOGIN_SLIDES[slideIndex];

    return (
        <section className="hidden lg:flex flex-col items-center justify-between bg-[#F2F3FE] rounded-[32px] border border-[#E6E8FA] p-10 xl:p-12">
            {/* Top Brand Pill */}
            <div className="w-full flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E8FA]">
                    <span className="w-6 h-6 rounded-full bg-[#6C6CE5] text-white flex items-center justify-center">
                        <Layers className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-extrabold text-[#191834]">ThesisFlow</span>
                </div>
                <span className="text-[11px] font-bold text-[#6C6CE5] bg-white border border-[#E6E8FA] px-3 py-1 rounded-full">
                    Skripsi Workspace {new Date().getFullYear()}
                </span>
            </div>

            {/* Center Illustration + Floating Progress Card */}
            <div className="relative w-full max-w-[440px] flex flex-col items-center justify-center my-4">
                <CalmThesisIllustration />

                <div className="w-[215px] bg-white rounded-[22px] border border-[#191834] p-4 self-start -mt-20 sm:ml-2 relative z-10">
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <p className="text-xs font-extrabold text-[#191834] leading-snug">
                                {activeSlide.cardTitle}
                            </p>
                            <p className="text-[11px] text-[#6E7287] mt-0.5">{activeSlide.cardSub}</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between mt-3.5">
                        <span className="px-3 py-1 rounded-full border border-[#191834] text-[10px] font-bold text-[#191834]">
                            {activeSlide.cardTag}
                        </span>
                        <MetricRing
                            percentage={activeSlide.cardPct}
                            color="#6C6CE5"
                            size={44}
                            strokeWidth={4}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Interactive Carousel Dots + Caption */}
            <div className="text-center space-y-5 max-w-[360px]">
                <div className="flex items-center justify-center gap-2">
                    {LOGIN_SLIDES.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setSlideIndex(idx)}
                            aria-label={`Slide ${idx + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                                idx === slideIndex
                                    ? 'w-7 bg-[#191834]'
                                    : 'w-2 bg-[#CBD0E4] hover:bg-[#6C6CE5]'
                            }`}
                        />
                    ))}
                </div>

                <p className="text-base xl:text-lg font-medium text-[#191834] leading-snug">
                    {activeSlide.captionTop}{' '}
                    <strong className="font-extrabold text-[#6C6CE5]">
                        {activeSlide.captionBrand}
                    </strong>
                </p>
            </div>
        </section>
    );
}

