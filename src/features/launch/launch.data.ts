export interface BookEdition {
    id: 'kindle' | 'hardcover' | 'paperback';
    eyebrow: string;
    title: string;
    price: string;
    description: string;
    features: ReadonlyArray<string>;
    ctaLabel: string;
    badge?: string;
    featured?: boolean;
    checkoutUrl?: string; // Plug in live Amazon / checkout URLs when ready
}

export const BOOK_EDITIONS: ReadonlyArray<BookEdition> = [
    {
        id: 'kindle',
        eyebrow: 'Instant Global Delivery',
        title: 'Kindle (eBook)',
        price: '$9.99',
        description:
            'Read on Kindle app, tablet, or smartphone on release morning with instant bookmarking.',
        features: [
            'Instant sync across all devices',
            'Includes digital reflection prompts',
            'Searchable scripture index',
        ],
        ctaLabel: 'Pre-Order on Amazon Kindle',
    },
    {
        id: 'hardcover',
        badge: "Collector's Heirloom",
        eyebrow: 'Clothbound Foil Stamp',
        title: 'Hardcover Keepsake',
        price: '$28.00',
        description:
            'Burgundy archival clothbound cover featuring double gold-stamped anchor crest and dual satin ribbons.',
        features: [
            'Consecrated author-signed keepsake bookplate',
            'Digital Companion Devotional Pack',
            'Archival Smyth-sewn binding built to last',
        ],
        ctaLabel: 'Pre-Order Signed Keepsake',
        featured: true,
    },
    {
        id: 'paperback',
        eyebrow: 'Everyday Study',
        title: 'Paperback Edition',
        price: '$17.99',
        description:
            'Soft-touch matte paperback with generous side margins for notes, prayers, and morning quiet-time scribbles.',
        features: [
            'Warm cream acid-free paper',
            'Lay-flat spine design for easy journaling',
            'Available across worldwide Amazon stores',
        ],
        ctaLabel: 'Pre-Order on Amazon Paperback',
    },
];