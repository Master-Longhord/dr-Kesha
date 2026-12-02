import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { BOOK_QUOTES } from './words.data';

export function WordsSection() {
    const [index, setIndex] = useState(0);
    const [copied, setCopied] = useState(false);

    const currentQuote = BOOK_QUOTES[index];

    const step = (dir: -1 | 1) => {
        setIndex((prev) => (prev + dir + BOOK_QUOTES.length) % BOOK_QUOTES.length);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(
                `“${currentQuote}” — Dr. Kesha Christie`
            );
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable
        }
    };

    return (
        <section
            id="words"
            className="bg-olive-dark py-20 sm:py-28 text-olive-light"
        >
            <Container size="narrow">
                <div className="flex items-center justify-between border-b border-olive-soft/25 pb-4">
                    <h2 className="text-2xl font-bold text-olive-light sm:text-3xl">
                        Words From the Book
                    </h2>
                    <span className="text-xs font-medium text-olive-soft">
                        {index + 1} / {BOOK_QUOTES.length}
                    </span>
                </div>

                <blockquote className="mt-10 min-h-[150px] flex flex-col justify-center">
                    <p className="font-serif text-2xl italic leading-relaxed text-olive-light sm:text-3xl">
                        “{currentQuote}”
                    </p>
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-olive-soft/20 pt-5">
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-olive-soft transition hover:text-olive-light"
                    >
                        {copied ? (
                            <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Copied</span>
                            </>
                        ) : (
                            <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy excerpt</span>
                            </>
                        )}
                    </button>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => step(-1)}
                            aria-label="Previous quote"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-olive-soft/35 text-olive-light transition hover:border-olive-light hover:bg-olive-light/10"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => step(1)}
                            aria-label="Next quote"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-olive-soft/35 text-olive-light transition hover:border-olive-light hover:bg-olive-light/10"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </Container>
        </section>
    );
}