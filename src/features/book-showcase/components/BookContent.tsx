import type { RefObject } from 'react';
import { Container } from '@/components/ui/Container';

interface BookContentProps {
    headerRef: RefObject<HTMLDivElement | null>;
    leftRef: RefObject<HTMLDivElement | null>;
    rightRef: RefObject<HTMLDivElement | null>;
    footerRef: RefObject<HTMLDivElement | null>;
}

export function BookContent({
    headerRef,
    leftRef,
    rightRef,
    footerRef,
}: BookContentProps) {
    return (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between py-16 sm:py-20">
            <Container className="text-center pt-4">
                <div ref={headerRef} className="mx-auto max-w-2xl">
                    <p className="font-script text-2xl text-gold-300 sm:text-3xl">
                        A journey from surviving to healing
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold leading-tight text-cream sm:text-4xl">
                        Anchored in Grit, Rooted in Grace
                    </h3>
                </div>
            </Container>

            <Container className="my-auto flex flex-col justify-end gap-4 pt-56 md:pt-0 md:flex-row md:items-center md:justify-between">
                <div
                    ref={leftRef}
                    className="max-w-xs border-l border-gold-300/40 pl-4 text-left md:max-w-[230px]"
                >
                    <p className="font-serif text-base italic leading-snug text-cream sm:text-lg">
                        “Healing begins when we are willing to acknowledge our pain and make
                        room for something different.”
                    </p>
                </div>

                <div
                    ref={rightRef}
                    className="max-w-xs border-l border-gold-300/40 pl-4 text-left md:max-w-[230px] md:border-l-0 md:border-r md:pl-0 md:pr-4 md:text-right"
                >
                    <p className="font-serif text-base italic leading-snug text-cream sm:text-lg">
                        “Recognise what painful seasons have taught you without letting them
                        determine your future.”
                    </p>
                </div>
            </Container>

            <Container className="text-center">
                <div ref={footerRef}>
                    <p className="text-xs text-cream/65">
                        Honest reflections, Scripture, and guided devotionals
                    </p>
                </div>
            </Container>
        </div>
    );
}