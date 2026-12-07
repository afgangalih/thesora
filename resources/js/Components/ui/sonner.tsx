import { Toaster as Sonner } from 'sonner';

export function Toaster() {
    return (
        <Sonner
            position="bottom-right"
            toastOptions={{
                classNames: {
                    toast: 'rounded-2xl border border-[#ECEEF6] bg-[#191834] text-white text-xs font-bold shadow-lg px-4 py-3',
                    success: 'bg-[#191834] text-white border-[#2B2952]',
                    warning: 'bg-[#FDE8E8] text-[#D14357] border-[#FACDD3]',
                    error: 'bg-[#FDE8E8] text-[#D14357] border-[#FACDD3]',
                },
            }}
        />
    );
}

