export interface CitableReference {
    title: string;
    authors: string;
    journal: string;
    year: number;
    doi?: string | null;
}

export function formatApa7(ref: CitableReference): string {
    const doiPart = ref.doi ? ` https://doi.org/${ref.doi.replace(/^https?:\/\/doi\.org\//i, '')}` : '';
    return `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journal}.${doiPart}`;
}

export function formatBibTex(ref: CitableReference): string {
    const firstAuthor = ref.authors
        .split(',')[0]
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
    const citeKey = `${firstAuthor || 'ref'}${ref.year}`;
    return `@article{${citeKey},
  author  = {${ref.authors}},
  title   = {${ref.title}},
  journal = {${ref.journal}},
  year    = {${ref.year}}${ref.doi ? `,\n  doi     = {${ref.doi}}` : ''}
}`;
}

