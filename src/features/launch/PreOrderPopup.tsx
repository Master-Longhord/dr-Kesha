import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

const STORAGE_KEY = 'dr_kesha_preorder_popup_seen';
const PREORDER_TARGET = '#launch'; // Replace with a full URL (e.g. 'https://amazon.com/...') if linking off-site

export function PreOrderPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [coverError, setCoverError] = useState(false);

    useEffect(() => {
        try {
            if (window.sessionStorage.getItem(STORAGE_KEY) === 'true') {
                return;
            }
        } catch {
            // sessionStorage unavailable
        }

        let triggered = false;

        const openOnce = () => {
            if (triggered) return;

            // Skip popping up if the visitor is already at the Pre-Order section
            const launchEl = document.getElementById('launch');
            if (launchEl) {
                const rect = launchEl.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    return;
                }
            }

            triggered = true;
            setIsOpen(true);
            try {
                window.sessionStorage.setItem(STORAGE_KEY, 'true');
            } catch {
                // Ignore storage errors
            }
        };

        const timerId = window.setTimeout(openOnce, 10000);

        const handleScroll = () => {
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            if (scrollable > 0 && window.scrollY / scrollable >= 0.35) {
                openOnce();
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.clearTimeout(timerId);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    if (!isOpen) return null;

    const handleGoToPreOrder = () => {
        setIsOpen(false);
        if (PREORDER_TARGET.startsWith('http')) {
            window.open(PREORDER_TARGET, '_blank', 'noopener,noreferrer');
            return;
        }
        const targetEl = document.querySelector(PREORDER_TARGET);
        targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleGoToNewsletter = () => {
        setIsOpen(false);
        document
            .getElementById('newsletter')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preorder-popup-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
            {/* Backdrop */}
            <div
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-burgundy-900/55 backdrop-blur-xs"
                aria-hidden="true"
            />

            {/* Modal Container */}
            <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl border border-burgundy-800/15 bg-cream text-ink shadow-xl sm:grid-cols-12">
                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close pre-order pop-up"
                    className="absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition hover:bg-sand hover:text-burgundy-800"
                >
                    <X className="h-4 w-4" />
                </button>

                {/* Left: Book Cover Panel */}
                <div className="flex items-center justify-center bg-sand p-6 sm:col-span-5 sm:p-8">
                    <div className="w-40 overflow-hidden rounded-md shadow-md sm:w-full">
                        {!coverError ? (
                            <img
                                src="/assets/books/front-cover.jpg"
                                alt={siteConfig.bookTitle}
                                onError={() => setCoverError(true)}
                                className="aspect-[1/1.42] w-full object-cover"
                            />
                        ) : (
                            <div className="flex aspect-[1/1.42] w-full flex-col justify-between bg-[#18100f] p-5 text-center text-cream">
                                <span className="font-script text-xl text-[#c4262e]">
                                    Anchored
                                </span>
                                <div>
                                    <p className="font-serif text-sm font-bold uppercase tracking-wide">
                                        In Grit, Rooted in Grace
                                    </p>
                                    <p className="mt-2 text-[10px] uppercase tracking-widest text-cream/70">
                                        {siteConfig.author.name}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Warm Editorial Call to Action */}
                <div className="flex flex-col justify-center p-7 sm:col-span-7 sm:p-9">
                    <p className="font-script text-2xl text-terracotta">
                        Reserve your first-edition copy
                    </p>

                    <h2
                        id="preorder-popup-title"
                        className="mt-1 font-serif text-2xl font-bold leading-snug text-burgundy-800 sm:text-[1.65rem]"
                    >
                        {siteConfig.bookTitle}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        Be among the first to read Dr. Kesha Christie’s newest devotional.
                        Available to reserve in <strong className="text-ink">Kindle</strong>,{' '}
                        <strong className="text-ink">Paperback</strong>, and{' '}
                        <strong className="text-ink">Hardcover</strong>.
                    </p>

                    <div className="mt-6 flex flex-col gap-3">
                        <button
                            type="button"
                            onClick={handleGoToPreOrder}
                            className="btn-primary w-full"
                        >
                            <span>Pre-Order Your Copy</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                            type="button"
                            onClick={handleGoToNewsletter}
                            className="cursor-pointer py-1.5 text-center text-xs font-medium text-ink-muted underline decoration-burgundy-800/30 underline-offset-4 transition hover:text-burgundy-800"
                        >
                            Not ready yet? Join the launch list
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}