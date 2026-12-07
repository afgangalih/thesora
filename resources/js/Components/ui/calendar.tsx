import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { id as idLocale } from 'date-fns/locale';
import { cn } from '@/lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({ className, ...props }: CalendarProps) {
    return (
        <DayPicker
            locale={idLocale}
            showOutsideDays
            className={cn('p-1 text-xs', className)}
            classNames={{
                months: 'flex flex-col space-y-2',
                month: 'space-y-2',
                month_caption: 'flex justify-center items-center relative py-1',
                caption_label: 'text-xs font-bold text-[#191834]',
                nav: 'flex items-center justify-between absolute inset-x-0 px-1',
                button_previous:
                    'h-6 w-6 rounded-lg bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#6E7287] hover:text-[#6C6CE5] inline-flex items-center justify-center cursor-pointer',
                button_next:
                    'h-6 w-6 rounded-lg bg-[#F7F8FC] hover:bg-[#EFEFFD] text-[#6E7287] hover:text-[#6C6CE5] inline-flex items-center justify-center cursor-pointer',
                month_grid: 'w-full border-collapse',
                weekdays: 'grid grid-cols-7 text-center',
                weekday: 'text-[10px] font-bold text-[#8E92A4] py-1',
                week: 'grid grid-cols-7 mt-1',
                day: 'h-7 w-7 mx-auto flex items-center justify-center rounded-lg text-[11px] font-bold text-[#191834] hover:bg-[#EFEFFD] transition-colors cursor-pointer',
                day_button: 'h-full w-full flex items-center justify-center rounded-lg cursor-pointer',
                selected: 'bg-[#6C6CE5] text-white hover:bg-[#5B5BD6]',
                today: 'bg-[#EFEFFD] text-[#6C6CE5] ring-1 ring-[#6C6CE5]',
                outside: 'text-[#C5C8D6]',
            }}
            {...props}
        />
    );
}

