import { useMemo, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Upload, Split } from 'lucide-react';
import { toast } from 'sonner';
import { AppLayout } from '@/Layouts/AppLayout';
import { PageTransition } from '@/Components/shared/PageTransition';
import { DocumentMetadataSidebar } from '@/Components/documents/DocumentMetadataSidebar';
import { WordA4Previewer } from '@/Components/documents/WordA4Previewer';
import { WordSplitModal } from '@/Components/workspace/WordSplitModal';
import { extractParagraphsFromDocx } from '@/lib/docxExtractor';
import type { WordBlock, WordDocumentItem } from '@/types/thesis';

interface DocumentsPageProps {
    activeDocument: WordDocumentItem | null;
    documents: Array<{
        id: number;
        file_name: string;
        file_size_kb: number;
        version_label: string;
        blocks_count: number;
        created_at: string;
    }>;
}

export default function DocumentsIndex({
    activeDocument,
    documents,
}: DocumentsPageProps) {
    const [zoom, setZoom] = useState(100);
    const [isUploading, setIsUploading] = useState(false);
    const [wordSplitOpen, setWordSplitOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const blocks = activeDocument?.parsed_blocks || [];

    const totalWords = useMemo(
        () =>
            blocks.reduce(
                (acc, b) => acc + (b.text.trim() ? b.text.trim().split(/\s+/).length : 0),
                0,
            ),
        [blocks],
    );

    const headingBlocks = useMemo(
        () => blocks.filter((b) => b.type === 'heading'),
        [blocks],
    );

    const bodyParagraphsText = useMemo(
        () =>
            blocks
                .filter((b) => b.type === 'paragraph')
                .map((b) => b.text)
                .join('\n\n'),
        [blocks],
    );

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const ext = file.name.split('.').pop()?.toLowerCase();
        if (!['docx', 'txt'].includes(ext || '')) {
            toast.warning('Unggah file berformat .docx (Microsoft Word) atau .txt.');
            e.target.value = '';
            return;
        }

        setIsUploading(true);
        let parsedBlocks: WordBlock[] = [];
        try {
            if (ext === 'docx') {
                parsedBlocks = await extractParagraphsFromDocx(file);
            } else {
                const rawText = await file.text();
                parsedBlocks = rawText
                    .split(/\n+/)
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line) => ({
                        type: /^(BAB\s+[IVX0-9]+|1\.\d|2\.\d|3\.\d)/i.test(line)
                            ? 'heading'
                            : 'paragraph',
                        text: line,
                    }));
            }
        } catch {
            // Biarkan backend DocxParserService melakukan fallback parsing
        }

        const formData = new FormData();
        formData.append('document', file);
        formData.append('version_label', 'Uploaded Live');
        parsedBlocks.forEach((b, idx) => {
            formData.append(`parsed_blocks[${idx}][type]`, b.type);
            formData.append(`parsed_blocks[${idx}][text]`, b.text);
        });

        router.post(route('documents.upload'), formData, {
            forceFormData: true,
            onFinish: () => {
                setIsUploading(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
            },
        });
    };

    return (
        <AppLayout>
            <Head title="Upload & Preview Proposal Word" />
            <PageTransition className="space-y-5 pt-3 lg:pt-1">
                <section className="bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(25,24,52,0.06)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6C6CE5]">
                            Document Hub & Word Viewer
                        </span>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#191834]">
                            Upload & Preview Proposal Word (.docx)
                        </h1>
                        <p className="text-xs text-[#8E92A4] mt-0.5">
                            Unggah file Microsoft Word (.docx) dari perangkatmu untuk pratinjau langsung
                            dalam tata letak kertas A4.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".docx,.txt"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="px-4 py-2.5 rounded-xl bg-[#6C6CE5] hover:bg-[#5B5BD6] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
                        >
                            <Upload className="w-4 h-4" />
                            <span>{isUploading ? 'Mengunggah DOCX...' : 'Upload File .docx'}</span>
                        </button>

                        <button
                            type="button"
                            disabled={!bodyParagraphsText}
                            onClick={() => setWordSplitOpen(true)}
                            className="px-4 py-2.5 rounded-xl bg-[#EFEFFD] hover:bg-[#E2E5FC] disabled:opacity-50 text-[#6C6CE5] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                            <Split className="w-3.5 h-3.5" />
                            <span>Kirim ke Workspace Diff</span>
                        </button>
                    </div>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <DocumentMetadataSidebar
                        activeDocument={activeDocument}
                        documents={documents}
                        totalWords={totalWords}
                        headingBlocks={headingBlocks}
                        onTriggerUpload={() => fileInputRef.current?.click()}
                    />

                    <WordA4Previewer
                        document={activeDocument}
                        zoom={zoom}
                        onZoomOut={() => setZoom((z) => Math.max(80, z - 10))}
                        onZoomIn={() => setZoom((z) => Math.min(120, z + 10))}
                    />
                </section>
            </PageTransition>

            <WordSplitModal
                open={wordSplitOpen}
                onOpenChange={setWordSplitOpen}
                initialText={bodyParagraphsText}
            />
        </AppLayout>
    );
}

