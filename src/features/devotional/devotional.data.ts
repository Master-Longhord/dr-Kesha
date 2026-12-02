export interface EditorialSpread {
    number: string;
    heading: string;
    paragraphs: ReadonlyArray<string>;
    imageUrl: string;
    imageAlt: string;
    scriptTag: string;
    matColor: string;
    ctaLabel: string;
    ctaHref: string;
    reverse?: boolean;
}

export const DEVOTIONAL_SPREADS: ReadonlyArray<EditorialSpread> = [
    {
        number: '02',
        heading: 'More Than a Story to Read',
        paragraphs: [
            'A continuation of her memoir, The Currency of Grit, this book is more than another chapter of Dr. Kesha Christie’s story; it is a reflection of her spiritual evolution and a gift to others. Through the wisdom gained from her journey, she invites readers to find meaning in their pain, recognise purpose in their struggles and embrace the transformative power of difficult seasons. The book includes Grit and Grace devotionals that invite readers to reflect on their experiences and consider how the lessons connect with their own lives.',
            'Rather than simply reading through each page, readers are encouraged to engage with the reflections, spend time in prayer, and make personal connections with the themes being explored. Some sections offer room to personalise prayers and reflect on specific situations, making the experience personal without turning the book into a conventional workbook.',
            'The invitation is simple: take your time, reflect honestly, and allow yourself the space to grow.',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1643148636641-fc498af944c2?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'Open devotional journal and morning coffee',
        scriptTag: 'grit & grace',
        matColor: '#653852', // Stitch Secondary
        ctaLabel: 'Explore the Words',
        ctaHref: '#words',
        reverse: false,
    },
    {
        number: '03',
        heading: 'Your Story Is Still Unfolding',
        paragraphs: [
            'Healing is not always immediate, and growth does not always happen in the way we expect. Sometimes, the next step is to release what we cannot control. Sometimes, it is to forgive, establish a boundary, practise gratitude, or simply make room to rest.',
            'Through Anchored in Grit, Rooted in Grace: Transforming Trials into Testimonies of Healing, Dr. Kesha Christie invites you to approach your journey with faith, honesty, and grace.',
            'You do not have to deny where you have been to embrace where God may be leading you.',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1754909996291-88b8c0eeaa93?auto=format&fit=crop&w=1200&q=80',
        imageAlt: 'Vintage letters, scripture reflections, and morning tea',
        scriptTag: 'still unfolding',
        matColor: '#606528', // Stitch Neutral Olive
        ctaLabel: 'Pre-Order Now',
        ctaHref: '#launch',
        reverse: true,
    },
];