export function formatDateId(isoDate?: string | null): string {
    if (!isoDate) return '-';
    try {
        const cleanDate = isoDate.slice(0, 10);
        const [y, m, d] = cleanDate.split('-').map(Number);
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
            'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
        ];
        if (!y || !m || !d) return isoDate;
        return `${String(d).padStart(2, '0')} ${months[m - 1] || ''} ${y}`;
    } catch {
        return isoDate;
    }
}

export function downloadTextFile(
    filename: string,
    content: string,
    mimeType = 'text/plain;charset=utf-8',
): boolean {
    try {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        return true;
    } catch {
        return false;
    }
}

export async function copyTextSafely(text: string): Promise<boolean> {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // fallback below
    }
    try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textArea);
        return ok;
    } catch {
        return false;
    }
}

export function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
}

export function getProdiInitials(prodi?: string | null): string {
    if (!prodi) return 'TF';
    const cleaned = prodi.replace(/^(S1|S2|S3|D3|D4)\s+/i, '').trim();
    return getInitials(cleaned) || 'TF';
}

export function getChapterStatusPillClass(status: string): string {
    switch (status) {
        case 'ACC':
            return 'bg-[#E9F8F2] text-[#2F8F6B] border-[#C6EEDD]';
        case 'Revisi':
            return 'bg-[#FDE8E8] text-[#D14357] border-[#FACDD3]';
        case 'Review Dosen':
            return 'bg-[#ECEEFE] text-[#6C6CE5] border-[#D7DAFB]';
        case 'Drafting':
            return 'bg-[#F3F4F8] text-[#4E5266] border-[#E3E6F0]';
        default:
            return 'bg-[#F8F9FC] text-[#8E92A4] border-[#ECEEF6]';
    }
}

export function getPriorityBadgeClass(priority: string): string {
    if (priority === 'High') return 'bg-[#FDE8E8] text-[#D14357]';
    if (priority === 'Medium') return 'bg-[#FEF3C7] text-[#B45309]';
    return 'bg-[#E9F8F2] text-[#2F8F6B]';
}

