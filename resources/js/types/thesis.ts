export interface AuthUser {
    id: number;
    name: string;
    first_name: string;
    email: string;
    nim: string | null;
    prodi: string | null;
}

export interface SidebarBadges {
    revisions: number;
    kanbanPending: number;
    bimbinganPending: number;
    remindersPending: number;
}

export interface ChapterItem {
    id: number;
    code: string;
    name: string;
    status: 'Not Started' | 'Drafting' | 'Revisi' | 'Review Dosen' | 'ACC';
    weight: number;
    dosen_label: string | null;
    sort_order: number;
    updated_at: string;
}

export interface ParagraphHistoryItem {
    id: number;
    version: number;
    old_text: string;
    new_text: string;
    note: string | null;
    created_at: string;
}

export interface ParagraphItem {
    id: number;
    chapter_name: string;
    sub_chapter: string;
    paragraph_number: number;
    status: 'ACC' | 'Revisi';
    revision_source: string | null;
    revision_note: string | null;
    previous_text: string | null;
    original_text: string;
    current_text: string;
    suggested_draft: string | null;
    version: number;
    histories?: ParagraphHistoryItem[];
}

export interface KanbanTaskItem {
    id: number;
    title: string;
    chapter: string;
    priority: 'High' | 'Medium' | 'Low';
    column_status: 'todo' | 'inprogress' | 'review' | 'done';
    due_date: string | null;
    assignee: string;
    position: number;
}

export interface ReminderItem {
    id: number;
    title: string;
    event_date: string;
    event_time: string;
    category: string;
    dosen: string;
    is_done: boolean;
}

export interface WordBlock {
    type: 'heading' | 'paragraph';
    text: string;
}

export interface WordDocumentItem {
    id: number;
    file_name: string;
    file_size_kb: number;
    version_label: string;
    parsed_blocks: WordBlock[];
    created_at: string;
}

export interface BimbinganChecklistItem {
    id: number;
    bimbingan_session_id: number;
    paragraph_id: number | null;
    text: string;
    type: string;
    target_label: string;
    is_done: boolean;
    synced_to_qa: boolean;
}

export interface BimbinganSessionItem {
    id: number;
    title: string;
    session_date: string;
    dosen: 'Dosbing 1' | 'Dosbing 2' | 'Pribadi';
    mode: string;
    notepad_content: string | null;
    items: BimbinganChecklistItem[];
}

export interface QaCardItem {
    id: number;
    category: string;
    question: string;
    answer: string;
    mastery: 'mastered' | 'review';
}

export interface ReferenceItem {
    id: number;
    title: string;
    authors: string;
    journal: string;
    year: number;
    chapter: string;
    type: string;
    index_badge: string | null;
    doi: string | null;
    tags: string[];
    summary: string | null;
}

export interface RedThreadItem {
    id: number;
    code: string;
    rumusan: string;
    metode: string;
    kesimpulan: string;
    is_aligned: boolean;
    sort_order: number;
}

export interface DefenseSlideItem {
    id: number;
    slide_number: number;
    title: string;
    subtitle: string | null;
    bullets: string[];
    speaker_notes: string | null;
}

export interface MilestoneItem {
    id: number;
    phase: string;
    title: string;
    target_date: string | null;
    is_done: boolean;
    completed_at: string | null;
    sort_order: number;
}

export interface ActiveProjectShared {
    id: number;
    title: string;
    dosbing_1: string;
    dosbing_2: string | null;
    target_event: string;
    target_date: string | null;
    days_left: number;
    streak_days: number;
    gdocs_url: string | null;
    share_token: string;
    is_share_active: boolean;
    public_report_url: string;
    overall_progress: number;
    completed_bimbingan: Array<{ id: number; text: string }>;
    chapters?: ChapterItem[];
}

export interface FlashMessages {
    success?: string | null;
    warning?: string | null;
    error?: string | null;
}

export interface SharedPageProps {
    auth: {
        user: AuthUser | null;
    };
    activeProject: ActiveProjectShared | null;
    sidebarBadges: SidebarBadges;
    flash: FlashMessages;
    [key: string]: unknown;
}

export const CHAPTER_STATUS_SCORE_MAP: Record<ChapterItem['status'], number> = {
    'Not Started': 0,
    Drafting: 50,
    Revisi: 75,
    'Review Dosen': 85,
    ACC: 100,
};

export const CHAPTER_SUBCHAPTERS: Record<string, string[]> = {
    'Bab 1: Pendahuluan': ['1.1 Latar Belakang', '1.2 Rumusan Masalah', '1.3 Tujuan Penelitian'],
    'Bab 2: Tinjauan Pustaka': ['2.1 Operational CRM', '2.2 Rank Order Centroid (ROC)', '2.3 Simple Additive Weighting (SAW)'],
    'Bab 3: Metodologi Penelitian': ['3.1 Alur Penelitian', '3.2 Penentuan Kriteria Keluhan'],
};

export const KANBAN_COLUMNS = [
    { id: 'todo', label: 'Backlog / Todo', dot: '#8E92A4', bg: 'bg-[#F7F8FC]' },
    { id: 'inprogress', label: 'In Progress', dot: '#6C6CE5', bg: 'bg-[#F5F6FE]' },
    { id: 'review', label: 'Review Dosen', dot: '#D97706', bg: 'bg-[#FFFBF0]' },
    { id: 'done', label: 'Done / ACC', dot: '#5BB996', bg: 'bg-[#F2FBF7]' },
] as const;

