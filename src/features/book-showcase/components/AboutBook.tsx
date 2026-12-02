import type { RefObject } from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface AboutBookProps {
    aboutRef: RefObject<HTMLDivElement | null>;
}

export function AboutBook({ aboutRef }: AboutBookProps) {
    return (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-end pb-10 md:items-center md:pb-0">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Left columns stay open for the 3D Back Cover & Spine */}
                    <div className="hidden md:block md:col-span-6" />

                    {/* Right Editorial Column */}
                    <div
                        ref={aboutRef}
                        className="about-book-scrim pointer-events-auto rounded-2xl p-5 md:col-span-6 md:bg-transparent md:p-0 lg:pl-8"
                    >
                        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-300">
                            About the Book
                        </p>

                        <h3 className="mt-3 font-serif text-3xl font-bold leading-[1.12] text-surface-parchment sm:text-4xl lg:text-[2.85rem]">
                            Transforming Trials Into
                            <span className="block italic text-gold-100">
                                Testimonies of Healing
                            </span>
                        </h3>

                        <div className="mt-5 space-y-4 text-sm leading-relaxed text-surface-parchment/80 sm:text-[15px]">
                            <p>
                                <em className="font-serif italic text-gold-100">
                                    Anchored in Grit, Rooted in Grace
                                </em>{' '}
                                is an intimate devotional companion for anyone navigating seasons
                                that test both faith and fortitude. Blending lived wisdom with
                                reflective liturgy, Dr. Kesha Christie offers an honest blueprint
                                for enduring with dignity.
                            </p>

                            <p className="hidden sm:block">
                                Each chapter pairs grounded biblical reflection with unhurried
                                journaling space—guiding readers from weary perseverance into
                                deeply rooted forgiveness, gratitude, and quiet spiritual renewal.
                            </p>
                        </div>

                        {/* Minimal Typographic Monograph Spec Line */}
                        <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-gold-500/20 py-4 font-mono text-[10px] uppercase tracking-[0.16em]">
                            <div>
                                <dt className="text-gold-100/50">Format</dt>
                                <dd className="mt-1 text-gold-100">Cloth Hardcover</dd>
                            </div>
                            <div>
                                <dt className="text-gold-100/50">Length</dt>
                                <dd className="mt-1 text-gold-100">240 Pages</dd>
                            </div>
                            <div>
                                <dt className="text-gold-100/50">Edition</dt>
                                <dd className="mt-1 text-gold-100">First Print</dd>
                            </div>
                        </dl>

                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            <Button href="#launch" variant="primary">
                                <span>Reserve First Edition</span>
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                            <Button href="#testimonials" variant="secondary">
                                Read Early Praise
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}