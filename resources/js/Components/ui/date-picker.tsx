import * as React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format, parseISO, isValid } from 'date-fns';
import { Calendar } from '@/Components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/Components/ui/popover';
import { formatDateId } from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface DatePickerProps {
    value: string;
    onChange: (isoDate: string) => void;
    placeholder?: string;
    className?: string;
}

export function DatePicker({
    value,
    onChange,
    placeholder = 'Pilih tanggal',
    className,
}: DatePickerProps) {
    const [open, setOpen] = React.useState(false);

    const selectedDate = React.useMemo(() => {
        if (!value) return undefined;
        const parsed = parseISO(value);
        return isValid(parsed) ? parsed : undefined;
    }, [value]);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    className={cn(
                        'w-full flex items-center justify-between gap-2 text-xs font-semibold px-3 py-2 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] hover:border-[#6C6CE5]/60 text-[#191834] transition-colors cursor-pointer',
                        !value && 'text-[#9CA0B2]',
                        className,
                    )}
                >
                    <span>{value ? formatDateId(value) : placeholder}</span>
                    <CalendarIcon className="w-3.5 h-3.5 text-[#8E92A4] shrink-0" />
                </button>
            </PopoverTrigger>
            <PopoverContent className="p-2" align="start">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    defaultMonth={selectedDate || new Date(2026, 11, 7)}
                    onSelect={(date) => {
                        if (date) {
                            onChange(format(date, 'yyyy-MM-dd'));
                            setOpen(false);
                        }
                    }}
                />
            </PopoverContent>
        </Popover>
    );
}

