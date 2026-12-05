import { useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import {
    buildProofEmailLinks,
    NCB_BANK_DETAILS,
    NCB_FULL_COPY_TEXT,
    OPEN_PREORDER_EVENT,
} from './bankDetails.data';

const STORAGE_KEY = 'dr_kesha_preorder_popup_seen';

export function PreOrderPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFormat, setSelectedFormat] = useState<string>('Hardcover');
    const [coverError, setCoverError] = useState(false);
    const [copiedField, setCopiedField] = useState<
        'account' | 'all' | 'email' | null
    >(null);

    const closePopup = () => {
        setIsOpen(false);
        try {
            window.sessionStorage.setItem(STORAGE_KEY, 'true');
        } catch {
            // Ignore storage errors
        }
    };

    useEffect(() => {
        const handleOpenRequest = (event: Event) => {
            const customEvent = event as CustomEvent<{ format?: string }>;
            if (customEvent.detail?.format) {
                setSelectedFormat(customEvent.detail.format);
            }
            setIsOpen(true);
        };

        window.addEventListener(OPEN_PREORDER_EVENT, handleOpenRequest);
        return () => {
            window.removeEventListener(OPEN_PREORDER_EVENT, handleOpenRequest);
        };
    }, []);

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
            triggered = true;
            setIsOpen(true);
        };

        const timerId = window.setTimeout(openOnce, 5000);

        const handleScroll = () => {
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            if (scrollable > 0 && window.scrollY / scrollable >= 0.2) {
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
            if (e.key === 'Escape') closePopup();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    if (!isOpen) return null;

    const copyText = async (
        text: string,
        field: 'account' | 'all' | 'email'
    ) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedField(field);
            window.setTimeout(() => setCopiedField(null), 2000);
        } catch {
            // Clipboard API unavailable
        }
    };

    const handleGoToLaunchList = () => {
        closePopup();
        document
            .getElementById('newsletter')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const emailLinks = buildProofEmailLinks(selectedFormat);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preorder-popup-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
            {/* Backdrop */}
            <div
                onClick={closePopup}
                className="absolute inset-0 bg-burgundy-900/60 backdrop-blur-xs"
                aria-hidden="true"
            />

            {/* Modal */}
            <div className="relative z-10 grid max-h-[92vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-2xl border border-burgundy-800/15 bg-cream text-ink shadow-xl sm:grid-cols-12">
                <button
                    type="button"
                    onClick={closePopup}
                    aria-label="Close pre-order pop-up"
                    className="absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition hover:bg-sand hover:text-burgundy-800"
                >
                    <X className="h-4 w-4" />
                </button>

                {/* Left: Cover Visual */}
                <div className="hidden sm:flex sm:col-span-5 items-center justify-center bg-sand p-7">
                    <div className="w-full overflow-hidden rounded-md shadow-md">
                        {!coverError ? (
                            <img
                                src="/assets/books/bookCover1.jpeg"
                                alt={siteConfig.bookTitle}
                                onError={() => setCoverError(true)}
                                className="aspect-[1/1.44] w-full object-cover"
                            />
                        ) : (
                            <div className="flex aspect-[1/1.44] w-full flex-col justify-between bg-[#18100f] p-5 text-center text-cream">
                                <span className="font-script text-2xl text-[#c4262e]">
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

                {/* Right: Active Format + Copyable NCB Account + Proof of Payment */}
                <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8">
                    <p className="font-script text-3xl text-terracotta">
                        Reserve Your Copy
                    </p>

                    <h2
                        id="preorder-popup-title"
                        className="mt-0.5 font-serif text-xl font-bold leading-snug text-burgundy-800 sm:text-2xl"
                    >
                        {siteConfig.bookTitle}
                    </h2>

                    {/* Edition Status */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-burgundy-800 px-3.5 py-1.5 text-xs font-medium text-cream">
                            {selectedFormat} Edition
                        </span>
                        <span className="rounded-full border border-burgundy-800/15 px-3.5 py-1.5 text-xs text-ink-muted">
                            Paperback — Coming Soon
                        </span>
                    </div>

                    {/* Copyable NCB Bank Account Box */}
                    <div className="mt-4 rounded-xl border border-burgundy-800/15 bg-sand/70 p-4 text-xs">
                        <div className="flex items-center justify-between gap-2 border-b border-burgundy-800/10 pb-2.5">
                            <span className="font-semibold text-burgundy-800">
                                Direct Bank Transfer ({NCB_BANK_DETAILS.currency})
                            </span>
                            <button
                                type="button"
                                onClick={() => copyText(NCB_FULL_COPY_TEXT, 'all')}
                                className="inline-flex cursor-pointer items-center gap-1 font-medium text-terracotta hover:text-burgundy-800"
                            >
                                {copiedField === 'all' ? (
                                    <>
                                        <Check className="h-3.5 w-3.5" />
                                        <span>All Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-3.5 w-3.5" />
                                        <span>Copy All</span>
                                    </>
                                )}
                            </button>
                        </div>

                        <dl className="mt-3 space-y-1.5 text-ink">
                            <div className="flex justify-between gap-3">
                                <dt className="text-ink-muted">Bank:</dt>
                                <dd className="text-right font-medium">
                                    {NCB_BANK_DETAILS.bank}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-ink-muted">Account Name:</dt>
                                <dd className="text-right font-medium">
                                    {NCB_BANK_DETAILS.accountName}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-ink-muted">Branch:</dt>
                                <dd className="text-right font-medium">
                                    {NCB_BANK_DETAILS.branch}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-3 pt-1">
                                <dt className="text-ink-muted">
                                    Account # ({NCB_BANK_DETAILS.accountType}):
                                </dt>
                                <dd className="flex items-center gap-2 font-mono text-sm font-bold text-burgundy-800">
                                    <span>{NCB_BANK_DETAILS.accountNumber}</span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyText(NCB_BANK_DETAILS.accountNumber, 'account')
                                        }
                                        aria-label="Copy account number"
                                        className="inline-flex cursor-pointer items-center gap-1 rounded bg-burgundy-800 px-2 py-1 font-sans text-[10px] font-semibold uppercase tracking-wide text-cream transition hover:bg-burgundy-900"
                                    >
                                        {copiedField === 'account' ? (
                                            <>
                                                <Check className="h-3 w-3" />
                                                <span>Copied</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-3 w-3" />
                                                <span>Copy</span>
                                            </>
                                        )}
                                    </button>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Proof of Payment Email + Quick Open Providers */}
                    <div className="mt-3.5 rounded-xl border border-burgundy-800/15 bg-cream px-4 py-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-ink">
                                <Mail className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                                <span>Send proof of payment to:</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => copyText(NCB_BANK_DETAILS.proofEmail, 'email')}
                                className="inline-flex cursor-pointer items-center gap-1 font-medium text-burgundy-800 underline decoration-burgundy-800/30 underline-offset-2 hover:text-terracotta"
                            >
                                <span>{NCB_BANK_DETAILS.proofEmail}</span>
                                {copiedField === 'email' ? (
                                    <Check className="h-3 w-3 text-olive-700" />
                                ) : (
                                    <Copy className="h-3 w-3" />
                                )}
                            </button>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <span className="mr-1 text-[11px] text-ink-muted">Open in:</span>
                            <a
                                href={emailLinks.mailto}
                                className="rounded border border-burgundy-800/20 px-2.5 py-1 text-[11px] font-medium text-ink transition hover:border-burgundy-800 hover:text-burgundy-800"
                            >
                                Mail App
                            </a>
                            <a
                                href={emailLinks.gmail}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded border border-burgundy-800/20 px-2.5 py-1 text-[11px] font-medium text-ink transition hover:border-burgundy-800 hover:text-burgundy-800"
                            >
                                Gmail
                            </a>
                            <a
                                href={emailLinks.outlook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded border border-burgundy-800/20 px-2.5 py-1 text-[11px] font-medium text-ink transition hover:border-burgundy-800 hover:text-burgundy-800"
                            >
                                Outlook
                            </a>
                            <a
                                href={emailLinks.yahoo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded border border-burgundy-800/20 px-2.5 py-1 text-[11px] font-medium text-ink transition hover:border-burgundy-800 hover:text-burgundy-800"
                            >
                                Yahoo
                            </a>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                        <button
                            type="button"
                            onClick={handleGoToLaunchList}
                            className="btn-primary w-full"
                        >
                            Join Launch List for Updates
                        </button>
                        <p className="text-center text-[11px] text-ink-muted">
                            Release date: [TBC]
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}