export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
    {
        id: 'continuation',
        question: 'Is this a continuation of The Currency of Grit?',
        answer:
            'Yes. Anchored in Grit, Rooted in Grace builds on the personal story introduced in The Currency of Grit, exploring the faith and spiritual reflections connected to that journey.',
    },
    {
        id: 'memoir-or-devotional',
        question: 'Is it a memoir or a devotional?',
        answer:
            'It is a Christian devotional that draws on personal experiences and lessons to explore faith, healing, forgiveness, gratitude, and growth.',
    },
    {
        id: 'subjects',
        question: 'What subjects does the book explore?',
        answer:
            'The book explores forgiveness, gratitude, surrender, personal boundaries, rest, purpose, and trusting God through difficult seasons.',
    },
    {
        id: 'exercises',
        question: 'Do I need to complete written exercises?',
        answer:
            'The book is not designed as a conventional workbook. However, some reflections and prayers invite personalisation, and readers may wish to keep notes as they work through the material.',
    },
    {
        id: 'pre-order',
        question: 'Where can I pre-order the book?',
        answer:
            'You can pre-order Anchored in Grit, Rooted in Grace right here on this page. Use the Pre-order button above to choose your format.',
    },
];