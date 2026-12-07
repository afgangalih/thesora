import { useEffect, useMemo, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { toast } from 'sonner';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { WorkspaceToolbar } from '@/Components/workspace/WorkspaceToolbar';
import { DocumentOutlineSidebar } from '@/Components/workspace/DocumentOutlineSidebar';
import { FlowingDocumentSheet } from '@/Components/workspace/FlowingDocumentSheet';
import { DiffInspectorSheet } from '@/Components/workspace/DiffInspectorSheet';
import { WordSplitModal } from '@/Components/workspace/WordSplitModal';
import { extractParagraphsFromDocx } from '@/lib/docxExtractor';
import { CHAPTER_SUBCHAPTERS, type ParagraphItem } from '@/types/thesis';

interface WorkspacePageProps {
    paragraphs: ParagraphItem[];
    initialParagraphId: number | null;
}

export default function WorkspaceIndex({
    paragraphs,
    initialParagraphId,
}: WorkspacePageProps) {
    const initialPara = useMemo(
        () => paragraphs.find((p) => p.id === initialParagraphId) || null,
        [paragraphs, initialParagraphId],
    );

    const [selectedChapter, setSelectedChapter] = useState(
        initialPara?.chapter_name || 'Bab 1: Pendahuluan',
    );
    const [selectedSubChapter, setSelectedSubChapter] = useState(
        initialPara?.sub_chapter || '1.1 Latar Belakang',
    );
    const [activeParagraphId, setActiveParagraphId] = useState<number | null>(
        initialPara?.id || null,
    );
    const [diffDrawerOpen, setDiffDrawerOpen] = useState(Boolean(initialPara));
    const [docOutlineOpen, setDocOutlineOpen] = useState(true);
    const [trackChangesMode, setTrackChangesMode] = useState(true);
    const [paraStatusFilter, setParaStatusFilter] = useState<'all' | 'Revisi' | 'ACC'>('all');
    const [paraSourceFilter, setParaSourceFilter] = useState('all');
    const [paraSearch, setParaSearch] = useState('');
    const [isParsingWord, setIsParsingWord] = useState(false);
    const [wordSplitOpen, setWordSplitOpen] = useState(false);

    useEffect(() => {
        if (initialPara) {
            setSelectedChapter(initialPara.chapter_name);
            setSelectedSubChapter(initialPara.sub_chapter);
            setActiveParagraphId(initialPara.id);
            setDiffDrawerOpen(true);
        }
    }, [initialPara?.id]);

    const currentViewParagraphs = useMemo(
        () =>
            paragraphs.filter(
                (p) =>
                    p.chapter_name === selectedChapter && p.sub_chapter === selectedSubChapter,
            ),
        [paragraphs, selectedChapter, selectedSubChapter],
    );

    const filteredParagraphs = useMemo(
        () =>
            currentViewParagraphs.filter((p) => {
                if (paraStatusFilter !== 'all' && p.status !== paraStatusFilter) return false;
                if (paraSourceFilter !== 'all' && p.revision_source !== paraSourceFilter) return false;
                if (paraSearch.trim()) {
                    const q = paraSearch.toLowerCase();
                    if (
                        !p.current_text.toLowerCase().includes(q) &&
                        !(p.revision_note || '').toLowerCase().includes(q)
                    ) {
                        return false;
                    }
                }
                return true;
            }),
        [currentViewParagraphs, paraStatusFilter, paraSourceFilter, paraSearch],
    );

    const totalInSub = currentViewParagraphs.length;
    const accInSub = currentViewParagraphs.filter((p) => p.status === 'ACC').length;
    const revInSub = totalInSub - accInSub;
    const subReadyPct = totalInSub > 0 ? Math.round((accInSub / totalInSub) * 100) : 0;
    const totalWordsInSub = currentViewParagraphs.reduce(
        (acc, p) => acc + (p.current_text.trim() ? p.current_text.trim().split(/\s+/).length : 0),
        0,
    );

    const activeParagraph = useMemo(
        () => paragraphs.find((p) => p.id === activeParagraphId) || null,
        [paragraphs, activeParagraphId],
    );

    const handleSelectChapter = (chapterName: string) => {
        setSelectedChapter(chapterName);
        const firstSub = (CHAPTER_SUBCHAPTERS[chapterName] || [])[0] || '';
        setSelectedSubChapter(firstSub);
        setDiffDrawerOpen(false);
    };

    const handleSelectSubChapter = (chapterName: string, subName: string) => {
        setSelectedChapter(chapterName);
        setSelectedSubChapter(subName);
        setDiffDrawerOpen(false);
    };

    const handleAddInlineParagraph = () => {
        router.post(
            route('paragraphs.store'),
            {
                chapter_name: selectedChapter,
                sub_chapter: selectedSubChapter,
                current_text: 'Tulis isi paragraf baru di sini...',
            },
            { preserveScroll: true },
        );
    };

    const handleDirectDocxUpload = async (file: File) => {
        const ext = file.name.split('.').pop()?.toLowerCase();
        if (!['docx', 'txt'].includes(ext || '')) {
            toast.warning('Unggah file berformat .docx (Word) atau .txt.');
            return;
        }

        setIsParsingWord(true);
        try {
            let bodyTexts: string[] = [];
            if (ext === 'docx') {
                const blocks = await extractParagraphsFromDocx(file);
                bodyTexts = blocks
                    .filter((b) => b.type === 'paragraph' && b.text.length > 0)
                    .map((b) => b.text);
            } else {
                const raw = await file.text();
                bodyTexts = raw
                    .split(/\n+/)
                    .map((l) => l.trim())
                    .filter(Boolean);
            }

            if (bodyTexts.length === 0) {
                toast.warning('Tidak ditemukan teks paragraf pada file tersebut.');
                return;
            }

            router.post(
                route('paragraphs.bulk-split'),
                {
                    chapter_name: selectedChapter,
                    sub_chapter: selectedSubChapter,
                    raw_text: bodyTexts.join('\n\n'),
                },
                { preserveScroll: true },
            );
        } catch (err) {
            toast.error(`Gagal membaca file Word: ${(err as Error).message}`);
        } finally {
            setIsParsingWord(false);
        }
    };

    return (
        <AppLayout globalSearch={paraSearch} onGlobalSearchChange={setParaSearch}>
            <Head title="Chapter & Paragraph Workspace" />
            <PageTransition className="space-y-4 pt-3 lg:pt-1">
                <WorkspaceToolbar
                    selectedChapter={selectedChapter}
                    selectedSubChapter={selectedSubChapter}
                    totalParagraphs={totalInSub}
                    totalWords={totalWordsInSub}
                    revisionCount={revInSub}
                    docOutlineOpen={docOutlineOpen}
                    onToggleOutline={() => setDocOutlineOpen((v) => !v)}
                    trackChangesMode={trackChangesMode}
                    onToggleTrackChanges={() => setTrackChangesMode((v) => !v)}
                    paraSearch={paraSearch}
                    onParaSearchChange={setParaSearch}
                    paraStatusFilter={paraStatusFilter}
                    onParaStatusFilterChange={setParaStatusFilter}
                    isParsingWord={isParsingWord}
                    onDirectDocxUpload={handleDirectDocxUpload}
                    onOpenWordSplit={() => setWordSplitOpen(true)}
                />

                <div className="flex gap-5 items-start relative">
                    {docOutlineOpen && (
                        <DocumentOutlineSidebar
                            paragraphs={paragraphs}
                            selectedChapter={selectedChapter}
                            selectedSubChapter={selectedSubChapter}
                            subReadyPct={subReadyPct}
                            sourceFilter={paraSourceFilter}
                            onSelectChapter={handleSelectChapter}
                            onSelectSubChapter={handleSelectSubChapter}
                            onSourceFilterChange={setParaSourceFilter}
                        />
                    )}

                    <FlowingDocumentSheet
                        selectedChapter={selectedChapter}
                        selectedSubChapter={selectedSubChapter}
                        paragraphs={filteredParagraphs}
                        activeParagraphId={activeParagraphId}
                        diffDrawerOpen={diffDrawerOpen}
                        trackChangesMode={trackChangesMode}
                        hasActiveFilter={
                            paraStatusFilter !== 'all' ||
                            paraSourceFilter !== 'all' ||
                            Boolean(paraSearch.trim())
                        }
                        onSelectParagraph={(para) => {
                            setActiveParagraphId(para.id);
                            setDiffDrawerOpen(true);
                        }}
                        onAddInlineParagraph={handleAddInlineParagraph}
                        onResetFilters={() => {
                            setParaStatusFilter('all');
                            setParaSourceFilter('all');
                            setParaSearch('');
                        }}
                        onOpenWordSplit={() => setWordSplitOpen(true)}
                    />
                </div>
            </PageTransition>

            <DiffInspectorSheet
                open={diffDrawerOpen}
                onOpenChange={setDiffDrawerOpen}
                paragraph={activeParagraph}
                onEnableTrackChanges={() => setTrackChangesMode(true)}
            />

            <WordSplitModal
                open={wordSplitOpen}
                onOpenChange={setWordSplitOpen}
                defaultChapter={selectedChapter}
                defaultSubChapter={selectedSubChapter}
            />
        </AppLayout>
    );
}
