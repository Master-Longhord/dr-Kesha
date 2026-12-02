interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    align?: 'left' | 'center';
    light?: boolean;
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    subtitle,
    align = 'left',
    light = false,
    className = '',
}: SectionHeadingProps) {
    const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

    return (
        <div className={`max-w-2xl ${alignment} ${className}`}>
            {eyebrow && (
                <p
                    className={`mb-3 font-mono text-[11px] uppercase tracking-[0.22em] ${light ? 'text-gold-300' : 'text-terracotta'
                        }`}
                >
                    {eyebrow}
                </p>
            )}
            <h2
                className={`section-headline ${light ? 'text-surface-parchment' : 'text-text-primary'
                    }`}
            >
                {title}
            </h2>
            {subtitle && (
                <p
                    className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-surface-parchment/75' : 'text-text-muted'
                        }`}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}