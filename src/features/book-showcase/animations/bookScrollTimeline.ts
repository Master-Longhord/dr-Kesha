import { gsap } from '@/lib/gsap';
import type { BookTransformState } from '../types/book.types';

interface TimelineTargets {
    sectionEl: HTMLElement;
    state: BookTransformState;
    stage3HeaderEl: HTMLElement;
    stage3LeftEl: HTMLElement;
    stage3RightEl: HTMLElement;
    stage3FooterEl: HTMLElement;
    aboutBookEl: HTMLElement;
    stageHudItems: HTMLElement[];
    isMobile: boolean;
}

export function createBookScrollTimeline({
    sectionEl,
    state,
    stage3HeaderEl,
    stage3LeftEl,
    stage3RightEl,
    stage3FooterEl,
    aboutBookEl,
    stageHudItems,
    isMobile,
}: TimelineTargets) {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: isMobile ? '+=3400' : '+=4200',
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            onUpdate: (self) => {
                const p = self.progress;
                let activeStage = 1;
                if (p >= 0.8) activeStage = 5;
                else if (p >= 0.62) activeStage = 4;
                else if (p >= 0.38) activeStage = 3;
                else if (p >= 0.18) activeStage = 2;

                state.stageIndex = activeStage;
                stageHudItems.forEach((el, idx) => {
                    el.dataset.active = idx + 1 === activeStage ? 'true' : 'false';
                });
            },
        },
    });

    // Initial Stage 1 State (Upright, tilted 3/4 reveal)
    gsap.set(state, {
        openProgress: 0,
        posX: 0,
        posY: 0,
        posZ: 0,
        rotX: 0.06,
        rotY: -0.44,
        rotZ: -0.05,
        scale: isMobile ? 0.74 : 0.96,
        floatIntensity: 1,
    });

    gsap.set([stage3HeaderEl, stage3LeftEl, stage3RightEl, stage3FooterEl], {
        opacity: 0,
        scale: 0.92,
    });
    gsap.set(stage3LeftEl, { x: isMobile ? 0 : 60, y: isMobile ? -20 : 0 });
    gsap.set(stage3RightEl, { x: isMobile ? 0 : -60, y: isMobile ? -20 : 0 });
    gsap.set(stage3HeaderEl, { y: 28 });
    gsap.set(stage3FooterEl, { y: -20 });
    gsap.set(aboutBookEl, {
        opacity: 0,
        x: isMobile ? 0 : 56,
        y: isMobile ? 40 : 0,
    });

    // =========================================================================
    // STAGE 1 (0.0 -> 1.8): THE BOOK REVEAL
    // =========================================================================
    tl.to(
        state,
        {
            rotY: -0.22,
            rotX: 0.04,
            rotZ: -0.02,
            duration: 1.8,
            ease: 'sine.inOut',
        },
        0
    );

    // =========================================================================
    // STAGE 2 (1.8 -> 3.8): THE BOOK OPENS & RECLINES HORIZONTALLY
    // =========================================================================
    tl.to(
        state,
        {
            openProgress: 1,
            rotX: -0.82, // Negative X tilts the open book backward to lie flat facing upward
            rotY: 0,
            rotZ: 0,
            posY: isMobile ? 0.35 : -0.1,
            posZ: 0,
            scale: isMobile ? 0.52 : 0.74,
            floatIntensity: 0.45,
            duration: 2.0,
            ease: 'power2.inOut',
        },
        1.8
    );

    // =========================================================================
    // STAGE 3 (3.8 -> 6.2): HORIZONTAL PRESENTATION + EMERGING EDITORIAL TEXT
    // =========================================================================
    tl.to(
        state,
        {
            rotX: -0.96, // ~55deg tabletop reading angle: pages clearly visible, zero text collision
            posY: isMobile ? 0.45 : -0.12,
            scale: isMobile ? 0.52 : 0.72,
            floatIntensity: 0.3,
            duration: 2.4,
            ease: 'sine.inOut',
        },
        3.8
    );

    tl.to(
        stage3HeaderEl,
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
        3.95
    )
        .to(
            [stage3LeftEl, stage3RightEl],
            { opacity: 1, x: 0, y: 0, scale: 1, duration: 1.0, stagger: 0.1, ease: 'power3.out' },
            4.1
        )
        .to(
            stage3FooterEl,
            { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' },
            4.25
        );

    // =========================================================================
    // STAGE 4 (6.2 -> 8.0): TEXT RETRACTS & BOOK CLOSES + ROTATES TO BACK COVER
    // =========================================================================
    tl.to(
        [stage3HeaderEl, stage3LeftEl, stage3RightEl, stage3FooterEl],
        {
            opacity: 0,
            scale: 0.94,
            duration: 0.65,
            ease: 'power2.in',
        },
        6.2
    );

    tl.to(
        state,
        {
            openProgress: 0,
            rotX: 0.08,
            rotY: Math.PI * 0.78,
            rotZ: 0.04,
            posY: isMobile ? 0.95 : 0,
            scale: isMobile ? 0.66 : 0.94,
            floatIntensity: 0.65,
            duration: 1.8,
            ease: 'power2.inOut',
        },
        6.2
    );

    // =========================================================================
    // STAGE 5 (8.0 -> 10.0): ABOUT THE BOOK (Back + Spine on Left, Copy on Right)
    // =========================================================================
    tl.to(
        state,
        {
            posX: isMobile ? 0 : -1.75,
            posY: isMobile ? 1.2 : 0.04,
            rotX: 0.08,
            rotY: Math.PI * 0.84,
            rotZ: 0.03,
            scale: isMobile ? 0.62 : 0.96,
            floatIntensity: 0.6,
            duration: 2.0,
            ease: 'power3.out',
        },
        8.0
    );

    tl.to(
        aboutBookEl,
        {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.4,
            ease: 'power3.out',
        },
        8.25
    );

    return tl;
}