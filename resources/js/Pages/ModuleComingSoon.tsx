import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';

interface ModuleComingSoonProps {
    moduleName: string;
    phase: string;
}

export default function ModuleComingSoon({ moduleName, phase }: ModuleComingSoonProps) {
    return (
        <AppLayout>
            <Head title={moduleName} />
            <PageTransition className="pt-8">
                <div className="max-w-xl mx-auto bg-white rounded-[24px] border border-[#ECEEF6] p-8 text-center shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EFEFFD] text-[#6C6CE5] flex items-center justify-center">
                        <Sparkles className="w-6 h-6" />
                    </div>
                    <h1 className="text-lg font-extrabold text-[#191834]">{moduleName}</h1>
                    <p className="text-xs text-[#6E7287] leading-relaxed">
                        Route & arsitektur backend modul ini sudah terhubung. Implementasi UI & interaksi lengkap dijadwalkan pada <strong>{phase}</strong>.
                    </p>
                    <Link
                        href={route('dashboard')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] text-white text-xs font-bold transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Kembali ke Dashboard</span>
                    </Link>
                </div>
            </PageTransition>
        </AppLayout>
    );
}

