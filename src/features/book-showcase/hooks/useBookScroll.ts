import type { RefObject } from 'react';
import { useGSAP } from '@/lib/gsap';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { createBookScrollTimeline } from '../animations/bookScrollTimeline';
import type { BookTransformState } from '../types/book.types';

interface UseBookScrollParams {
    sectionRef: RefObject<HTMLElement | null>;
    stateRef: RefObject<BookTransformState>;
    stage3HeaderRef: RefObject<HTMLDivElement | null>;
    stage3LeftRef: RefObject<HTMLDivElement | null>;
    stage3RightRef: RefObject<HTMLDivElement | null>;
    stage3FooterRef: RefObject<HTMLDivElement | null>;
    aboutBookRef: RefObject<HTMLDivElement | null>;
    hudRef: RefObject<HTMLDivElement | null>;
}

export function useBookScroll({
    sectionRef,
    stateRef,
    stage3HeaderRef,
    stage3LeftRef,
    stage3RightRef,
    stage3FooterRef,
    aboutBookRef,
    hudRef,
}: UseBookScrollParams) {
    const isMobile = useMediaQuery('(max-width: 767px)');

    useGSAP(
        () => {
            if (
                !sectionRef.current ||
                !stage3HeaderRef.current ||
                !stage3LeftRef.current ||
                !stage3RightRef.current ||
                !stage3FooterRef.current ||
                !aboutBookRef.current
            ) {
                return;
            }

            const stageHudItems = hudRef.current
                ? Array.from(hudRef.current.querySelectorAll<HTMLElement>('[data-stage-dot]'))
                : [];

            const tl = createBookScrollTimeline({
                sectionEl: sectionRef.current,
                state: stateRef.current,
                stage3HeaderEl: stage3HeaderRef.current,
                stage3LeftEl: stage3LeftRef.current,
                stage3RightEl: stage3RightRef.current,
                stage3FooterEl: stage3FooterRef.current,
                aboutBookEl: aboutBookRef.current,
                stageHudItems,
                isMobile,
            });

            return () => {
                tl.kill();
            };
        },
        { scope: sectionRef, dependencies: [isMobile] }
    );

    return { isMobile };
}