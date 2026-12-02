import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const FORMATS = [
    {
        id: 'kindle',
        name: 'Kindle (eBook)',
        detail: 'Digital edition for Kindle app, tablet, and smartphone.',
        featured: false,
    },
    {
        id: 'hardcover',
        name: 'Hardcover',
        detail: 'Archival keepsake edition built to live beside you for years.',
        featured: true,
    },
    {
        id: 'paperback',
        name: 'Paperback',
        detail: 'Soft-touch edition with space for quiet morning reflections.',
        featured: false,
    },
] as const;

export function LaunchDetails() {
    const [selected, setSelected] = useState<string | null>(null);

    const handleReserve = (formatName: string) => {
        setSelected(formatName);
        document
            .getElementById('newsletter')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return (
        <section id="launch" className="bg-cream pt-20 pb-12 sm:pt-28 text-ink">
            <Container>
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                        Pre-order Your Copy
                    </h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                        Be among the first to read{' '}
                        <em className="italic text-ink">
                            Anchored in Grit, Rooted in Grace
                        </em>
                        . Reserve your copy today and start your own conversation with the
                        girl you once were, and the God who has been with you all along.
                    </p>
                    <p className="mt-3 text-xs font-medium text-terracotta">
                        Available formats: Kindle (eBook) | Paperback | Hardcover • Release
                        date: [TBC]
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {FORMATS.map((fmt) => (
                        <div
                            key={fmt.id}
                            className={`flex flex-col justify-between p-7 ${fmt.featured
                                    ? 'rounded-xl bg-sand border border-burgundy-800/20'
                                    : 'border-t border-burgundy-800/20 pt-7'
                                }`}
                        >
                            <div>
                                <h3 className="text-xl font-bold text-burgundy-800">
                                    {fmt.name}
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                    {fmt.detail}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleReserve(fmt.name)}
                                className={`mt-7 w-full ${fmt.featured ? 'btn-primary' : 'btn-secondary'
                                    }`}
                            >
                                Pre-order on Amazon
                            </button>
                        </div>
                    ))}
                </div>

                {selected && (
                    <div className="mt-8 flex items-center gap-2.5 rounded-lg bg-tint-olive px-5 py-3 text-xs text-ink">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-olive-700" />
                        <span>
                            <strong>{selected}</strong> selected — join the launch list below
                            for release-date updates and direct Amazon links.
                        </span>
                    </div>
                )}
            </Container>
        </section>
    );
}