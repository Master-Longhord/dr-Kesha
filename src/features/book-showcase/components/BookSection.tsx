import { useRef } from 'react';
import type { BookTransformState } from '../types/book.types';
import { useBookScroll } from '../hooks/useBookScroll';
import { BookScene } from './BookScene';
import { BookContent } from './BookContent';
import { AboutBook } from './AboutBook';
import '../book-showcase.css';

export function BookSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const stage3HeaderRef = useRef<HTMLDivElement>(null);
    const stage3LeftRef = useRef<HTMLDivElement>(null);
    const stage3RightRef = useRef<HTMLDivElement>(null);
    const stage3FooterRef = useRef<HTMLDivElement>(null);
    const aboutBookRef = useRef<HTMLDivElement>(null);
    const hudRef = useRef<HTMLDivElement>(null);

    const stateRef = useRef<BookTransformState>({
        openProgress: 0,
        posX: 0,
        posY: 0,
        posZ: 0,
        rotX: 0.1,
        rotY: -0.44,
        rotZ: -0.05,
        scale: 1,
        floatIntensity: 1,
        stageIndex: 1,
    });

    const { isMobile } = useBookScroll({
        sectionRef,
        stateRef,
        stage3HeaderRef,
        stage3LeftRef,
        stage3RightRef,
        stage3FooterRef,
        aboutBookRef,
        hudRef,
    });

    return (
        <section
            id="book-showcase"
            ref={sectionRef}
            aria-label="Anchored in Grit, Rooted in Grace 3D Book Presentation"
            className="book-showcase-stage relative h-dvh min-h-[600px] w-full overflow-hidden text-cream"
        >
            <BookScene stateRef={stateRef} isMobile={isMobile} />

            <BookContent
                headerRef={stage3HeaderRef}
                leftRef={stage3LeftRef}
                rightRef={stage3RightRef}
                footerRef={stage3FooterRef}
            />

            <AboutBook aboutRef={aboutBookRef} />

            <div ref={hudRef} className="hidden" aria-hidden="true" />
        </section>
    );
}