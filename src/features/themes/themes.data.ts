export interface ThemeItem {
    title: string;
    scriptLine: string;
    description: string;
    bgColor: string;
    scriptColor: string;
}

export const THEME_PILLARS: ReadonlyArray<ThemeItem> = [
    {
        title: 'Let Go and Let God',
        scriptLine: 'Release what is beyond your hands',
        description:
            'Not everything is yours to fix, carry, or control. Learn to release the weight of what is beyond your hands and trust God through the process.',
        bgColor: '#481522', // Deep Burgundy
        scriptColor: '#E8B8AC',
    },
    {
        title: 'Forgiveness and the Wounded Heart',
        scriptLine: 'Healing without pretending',
        description:
            'Forgiveness is part of the work of healing. This book explores how to acknowledge painful relationships, process difficult emotions, and move forward without resentment—without denying what happened or forcing reconciliation.',
        bgColor: '#3A3E18', // Dark Olive
        scriptColor: '#D6D9B2',
    },
    {
        title: 'The Practice of Gratitude',
        scriptLine: 'Notice what is still growing',
        description:
            "Gratitude invites us to recognise the good that can exist alongside life's challenges. Discover how a shift in perspective can help you appreciate growth, find meaning, and remain open to hope.",
        bgColor: '#7F3626', // Deep Terracotta
        scriptColor: '#F3D2C8',
    },
    {
        title: 'Protecting Your Peace and Progress',
        scriptLine: 'Discernment is part of growth',
        description:
            'Growth also requires discernment. Learn the importance of boundaries, protecting the progress you have made, and being intentional about what you allow into your life.',
        bgColor: '#532C42', // Deep Plum
        scriptColor: '#E5CEDC',
    },
    {
        title: 'Looking to God for Hope and Direction',
        scriptLine: 'Faith when the path feels unclear',
        description:
            "When the way forward is unclear, faith can provide a place to return to. These reflections encourage readers to seek God's guidance and remain open to the lessons that emerge along the journey.",
        bgColor: '#3A3E18', // Dark Olive
        scriptColor: '#D6D9B2',
    },
    {
        title: 'Making Room for Rest',
        scriptLine: 'Slowing down is allowed',
        description:
            'You do not have to keep pushing at every moment. Rest is part of growth, and learning when to pause can be just as important as knowing when to press forward.',
        bgColor: '#481522', // Deep Burgundy
        scriptColor: '#E8B8AC',
    },
];