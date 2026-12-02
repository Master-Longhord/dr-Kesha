export type RhythmId = 'grace' | 'grit' | 'healing' | 'rest' | 'peace';

export const RHYTHM_ITEMS: ReadonlyArray<{ id: RhythmId; label: string }> = [
    { id: 'grace', label: 'Grace' },
    { id: 'grit', label: 'Grit' },
    { id: 'healing', label: 'Healing' },
    { id: 'rest', label: 'Rest' },
    { id: 'peace', label: 'Peace' },
];

export const siteConfig = {
    brandWordmark: 'Anchored in Grace',
    bookTitle: 'Anchored in Grit, Rooted in Grace',
    subtitle: 'Endurance, faith, and purpose in the seasons that shape us.',
    author: {
        name: 'Dr. Kesha Christie',
        role: 'Author. Kingdom Builder. Financial Strategist.',
    },
    launchDate: '2026-12-31T00:00:00Z',
    ctaLabel: 'Pre-Order Now',
    ctaHref: '#launch',
} as const;