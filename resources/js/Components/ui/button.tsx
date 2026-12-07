import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C6CE5]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
    {
        variants: {
            variant: {
                default: 'bg-[#6C6CE5] text-white hover:bg-[#5B5BD6] shadow-xs',
                navy: 'bg-[#191834] text-white hover:bg-[#27254D] shadow-sm',
                tint: 'bg-[#EFEFFD] text-[#6C6CE5] hover:bg-[#6C6CE5] hover:text-white',
                outline: 'bg-white border border-[#ECEEF6] text-[#6E7287] hover:text-[#191834] hover:border-[#D7DAFB]',
                ghost: 'text-[#6E7287] hover:bg-white hover:text-[#191834]',
                success: 'bg-[#5BB996] text-white hover:bg-[#4CA885]',
                destructive: 'bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3]',
            },
            size: {
                default: 'px-4 py-2',
                sm: 'px-3 py-1.5 text-[11px]',
                lg: 'px-5 py-2.5 text-xs',
                icon: 'h-9 w-9 p-0',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);
Button.displayName = 'Button';

export { Button, buttonVariants };

