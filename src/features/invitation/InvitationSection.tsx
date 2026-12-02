import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { INVITATION_CLOSING_QUOTE, INVITATION_ITEMS } from './invitation.data';

export function InvitationSection() {
    const [activeIdx, setActiveIdx] = useState<number>(0);

    return (
        <section
            id="invitation"
            className="bg-burgundy-800 py-20 sm:py-28 text-cream"
        >
            <Container>
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Left: Vertical Hairline Statements + Handwritten Closer */}
                    <div className="lg:col-span-7">
                        <h2 className="text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                            Who Is This Book For?
                        </h2>

                        <p className="mt-3 text-sm text-cream/75 sm:text-base">
                            <em className="italic">Anchored in Grit, Rooted in Grace</em> is
                            for anyone who sees themselves in one of the places below.
                        </p>

                        <div className="mt-8 space-y-5">
                            {INVITATION_ITEMS.map((item, idx) => {
                                const isOpen = idx === activeIdx;
                                return (
                                    <div
                                        key={item.title}
                                        className="border-l-2 border-terracotta/70 pl-4 transition-colors"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setActiveIdx(isOpen ? -1 : idx)}
                                            aria-expanded={isOpen}
                                            className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                                        >
                                            <span className="text-sm font-semibold text-cream sm:text-[15px]">
                                                {item.title}
                                            </span>
                                            <ChevronDown
                                                className={`h-4 w-4 shrink-0 text-cream/60 transition-transform duration-200 ${isOpen ? 'rotate-180 text-gold-300' : ''
                                                    }`}
                                            />
                                        </button>

                                        {isOpen && (
                                            <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <p className="mt-9 font-script text-2xl leading-snug text-gold-300 sm:text-3xl">
                            These are the honest conversations this book makes room for.
                        </p>
                    </div>

                    {/* Right: Single Contained Warm Cream Card */}
                    <div className="lg:col-span-5 lg:sticky lg:top-24">
                        <div className="rounded-2xl bg-cream p-8 text-ink sm:p-10">
                            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                                God does not rush your healing
                            </p>

                            <h3 className="mt-3 text-2xl font-bold leading-snug text-burgundy-800">
                                An invitation to pause, pray, and take your next step.
                            </h3>

                            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                                {INVITATION_CLOSING_QUOTE}
                            </p>

                            <ul className="mt-6 space-y-2 text-sm text-ink">
                                <li>• Honest reflections without spiritual pretending</li>
                                <li>• Grit &amp; Grace devotionals at the close of each chapter</li>
                                <li>• Space to pray through forgiveness, boundaries &amp; rest</li>
                            </ul>

                            <div className="mt-8">
                                <a href="#launch" className="btn-primary w-full">
                                    Pre-Order Your Copy
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}