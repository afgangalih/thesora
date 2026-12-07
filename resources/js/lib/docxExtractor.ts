import type { WordBlock } from '@/types/thesis';

export async function extractParagraphsFromDocx(file: File): Promise<WordBlock[]> {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);

    let eocdOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
            eocdOffset = i;
            break;
        }
    }
    if (eocdOffset === -1) {
        throw new Error('Format file ZIP/DOCX tidak valid.');
    }

    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const totalEntries = view.getUint16(eocdOffset + 10, true);
    const decoder = new TextDecoder('utf-8');

    let ptr = cdOffset;
    for (let e = 0; e < totalEntries; e++) {
        if (view.getUint32(ptr, true) !== 0x02014b50) break;
        const compression = view.getUint16(ptr + 10, true);
        const compSize = view.getUint32(ptr + 20, true);
        const nameLen = view.getUint16(ptr + 28, true);
        const extraLen = view.getUint16(ptr + 30, true);
        const commentLen = view.getUint16(ptr + 32, true);
        const localHeaderOffset = view.getUint32(ptr + 42, true);
        const entryName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));

        if (entryName === 'word/document.xml') {
            const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
            const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
            const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
            const compData = bytes.subarray(dataStart, dataStart + compSize);

            let xmlText = '';
            if (compression === 0) {
                xmlText = decoder.decode(compData);
            } else if (compression === 8 && typeof DecompressionStream !== 'undefined') {
                const ds = new DecompressionStream('deflate-raw');
                const stream = new Blob([compData]).stream().pipeThrough(ds);
                xmlText = await new Response(stream).text();
            } else {
                throw new Error('Browser tidak mendukung dekompresi DOCX ini.');
            }

            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
            const pNodes = Array.from(xmlDoc.getElementsByTagName('w:p'));
            const blocks: WordBlock[] = [];

            pNodes.forEach((pNode) => {
                const tNodes = Array.from(pNode.getElementsByTagName('w:t'));
                const text = tNodes
                    .map((t) => t.textContent || '')
                    .join('')
                    .trim();
                if (!text) return;

                const pStyleNode = pNode.getElementsByTagName('w:pStyle')[0];
                const styleVal = pStyleNode ? pStyleNode.getAttribute('w:val') || '' : '';
                const isHeading =
                    /heading|title|bab\s+\d/i.test(styleVal) ||
                    /^(BAB\s+[IVX0-9]+|1\.\d|2\.\d|3\.\d|DAFTAR\s+PUSTAKA|ABSTRAK)/i.test(text);

                blocks.push({
                    type: isHeading ? 'heading' : 'paragraph',
                    text,
                });
            });

            return blocks;
        }

        ptr += 46 + nameLen + extraLen + commentLen;
    }

    throw new Error('Tidak ditemukan word/document.xml di dalam file .docx.');
}

