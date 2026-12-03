import { useEffect, useRef, useState } from 'react';
import { Anchor, ArrowDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site.config';
import './hero.css';

const GRAVITY = 9.81;
const VIRTUAL_LENGTH_METERS = 1.25;
const OMEGA = Math.sqrt(GRAVITY / VIRTUAL_LENGTH_METERS);
const DESKTOP_AMPLITUDE_RAD = 1.06;
const MOBILE_AMPLITUDE_RAD = 0.74;
const MAX_DRAG_ANGLE_RAD = 1.18;

function clamp(val: number, min: number, max: number) {
    return Math.min(Math.max(val, min), max);
}

export function HeroSection() {
    const heroRef = useRef<HTMLElement>(null);
    const armRef = useRef<HTMLDivElement>(null);
    const gritLayerRef = useRef<HTMLDivElement>(null);
    const graceLayerRef = useRef<HTMLDivElement>(null);
    const leftPhotoRef = useRef<HTMLDivElement>(null);
    const rightPhotoRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const physicsRef = useRef({
        angle: DESKTOP_AMPLITUDE_RAD,
        amplitude: DESKTOP_AMPLITUDE_RAD,
        phaseOffset: 0,
        lastReleaseTime: 0,
        dragging: false,
        inView: true,
    });

    useEffect(() => {
        const heroEl = heroRef.current;
        if (!heroEl) return;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const getResponsiveBaseAmplitude = () => {
            const { width, height } = heroEl.getBoundingClientRect();
            if (width <= 0 || height <= 0) return DESKTOP_AMPLITUDE_RAD;
            return width < 640 ? MOBILE_AMPLITUDE_RAD : DESKTOP_AMPLITUDE_RAD;
        };

        const applyVisuals = (theta: number) => {
            const armEl = armRef.current;
            const gritEl = gritLayerRef.current;
            const graceEl = graceLayerRef.current;
            if (!armEl || !gritEl || !graceEl) return;

            armEl.style.transform = `translateX(-50%) rotate(${-theta}rad)`;

            const { width, height } = heroEl.getBoundingClientRect();
            if (width <= 0 || height <= 0) return;

            const bottomShiftPercent = ((height * Math.tan(theta)) / width) * 100;
            const bottomX = 50 + bottomShiftPercent;

            gritEl.style.clipPath = `polygon(0% 0%, 50% 0%, ${bottomX}% 100%, 0% 100%)`;
            graceEl.style.clipPath = `polygon(50% 0%, 100% 0%, 100% 100%, ${bottomX}% 100%)`;

            // Subtle breathing emphasis on the flanking portraits without slicing faces
            const normalized = clamp(theta / DESKTOP_AMPLITUDE_RAD, -1, 1);
            if (leftPhotoRef.current) {
                leftPhotoRef.current.style.opacity = String(0.84 + normalized * 0.16);
            }
            if (rightPhotoRef.current) {
                rightPhotoRef.current.style.opacity = String(0.84 - normalized * 0.16);
            }
        };

        const initialTarget = getResponsiveBaseAmplitude();
        physicsRef.current.amplitude = initialTarget;
        physicsRef.current.angle = initialTarget;

        if (prefersReducedMotion) {
            applyVisuals(initialTarget);
            return;
        }

        let rafId = 0;
        physicsRef.current.lastReleaseTime = performance.now();

        const tick = (now: number) => {
            const state = physicsRef.current;
            if (!state.inView && !state.dragging) {
                rafId = 0;
                return;
            }

            if (!state.dragging) {
                const targetAmplitude = getResponsiveBaseAmplitude();
                const elapsedSec = (now - state.lastReleaseTime) / 1000;
                state.amplitude += (targetAmplitude - state.amplitude) * 0.015;
                state.angle =
                    state.amplitude * Math.cos(OMEGA * elapsedSec + state.phaseOffset);
            }

            applyVisuals(state.angle);
            rafId = requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                physicsRef.current.inView = entry.isIntersecting;
                if (entry.isIntersecting && rafId === 0) {
                    physicsRef.current.lastReleaseTime = performance.now();
                    rafId = requestAnimationFrame(tick);
                }
            },
            { threshold: 0.02 }
        );
        observer.observe(heroEl);

        rafId = requestAnimationFrame(tick);

        return () => {
            observer.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    useEffect(() => {
        if (!isDragging) return;

        const handlePointerMove = (e: PointerEvent) => {
            const heroEl = heroRef.current;
            if (!heroEl) return;
            const rect = heroEl.getBoundingClientRect();
            const pivotX = rect.left + rect.width / 2;
            const dx = e.clientX - pivotX;
            const dy = Math.max(120, e.clientY - rect.top);
            physicsRef.current.angle = clamp(
                Math.atan2(dx, dy),
                -MAX_DRAG_ANGLE_RAD,
                MAX_DRAG_ANGLE_RAD
            );
        };

        const handlePointerUp = () => {
            const state = physicsRef.current;
            state.dragging = false;
            state.amplitude = Math.max(state.amplitude, Math.abs(state.angle));
            state.phaseOffset = Math.acos(
                clamp(state.angle / state.amplitude, -1, 1)
            );
            state.lastReleaseTime = performance.now();
            setIsDragging(false);
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerUp);
        };
    }, [isDragging]);

    const handleBobPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
        e.preventDefault();
        physicsRef.current.dragging = true;
        setIsDragging(true);
    };

    return (
        <section
            id="hero"
            ref={heroRef}
            className="hero-canvas relative h-[calc(100dvh-64px)] min-h-[540px] max-h-[960px] w-full overflow-hidden select-none text-ink"
        >
            {/* Left Mid-Size Portrait (Asymmetric Upper-Left) */}
            <div
                ref={leftPhotoRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-[16%] z-10 hidden w-40 overflow-hidden rounded-lg bg-sand shadow-sm transition-opacity duration-200 md:block lg:left-12 lg:w-48 xl:left-20 xl:w-52"
            >
                <img
                    src="/assets/authors/drKesha1.jpeg"
                    alt=""
                    className="aspect-[3/3.8] w-full object-cover object-top"
                />
            </div>

            {/* Right Mid-Size Portrait (Asymmetric Lower-Right) */}
            <div
                ref={rightPhotoRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[15%] right-6 z-10 hidden w-40 overflow-hidden rounded-lg bg-sand shadow-sm transition-opacity duration-200 md:block lg:right-12 lg:w-48 xl:right-20 xl:w-52"
            >
                <img
                    src="/assets/authors/drKesha2.jpeg"
                    alt=""
                    className="aspect-[3/3.8] w-full object-cover object-top"
                />
            </div>

            {/* Top Pivot */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2"
            >
                <div className="h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-burgundy-800" />
            </div>

            {/* Pendulum Arm + Anchor */}
            <div
                ref={armRef}
                className="pendulum-arm pointer-events-none absolute left-1/2 top-0 z-30 flex h-[68%] sm:h-[82%] origin-top flex-col items-center"
            >
                <div className="pendulum-wire flex-1" />
                <button
                    type="button"
                    onPointerDown={handleBobPointerDown}
                    aria-label="Drag or watch the pendulum"
                    className={`pendulum-bob pointer-events-auto flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-xl text-cream transition-transform duration-150 touch-none ${isDragging ? 'scale-105 cursor-grabbing' : 'cursor-grab hover:scale-105'
                        }`}
                >
                    <Anchor className="h-5 w-5 stroke-[1.7]" />
                </button>
            </div>

            {/* LAYER 1: ANCHORED IN GRIT */}
            <div
                ref={gritLayerRef}
                className="knife-layer pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-24 sm:pb-10 text-center"
            >
                <p className="font-script text-3xl text-terracotta sm:text-4xl">
                    Transforming Trials into Testimonies of Healing
                </p>
                <h1 className="mt-3 max-w-3xl font-serif text-[2.15rem] font-extrabold uppercase leading-[0.94] tracking-tight text-ink sm:text-6xl lg:text-[5.15rem]">
                    ANCHORED
                    <span className="block">IN GRIT</span>
                </h1>
                <p className="mt-4 max-w-md text-xs text-ink-muted sm:mt-5 sm:text-base">
                    By {siteConfig.author.name}
                </p>
            </div>

            {/* LAYER 2: ROOTED IN GRACE */}
            <div
                ref={graceLayerRef}
                aria-hidden="true"
                className="knife-layer pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-24 sm:pb-10 text-center"
            >
                <p className="font-script text-3xl text-olive-700 sm:text-4xl">
                    A Christian Devotional &amp; Memoir
                </p>
                <h2 className="mt-3 max-w-3xl font-serif text-[2.15rem] font-extrabold uppercase leading-[0.94] tracking-tight text-burgundy-800 sm:text-6xl lg:text-[5.15rem]">
                    ROOTED
                    <span className="block">IN GRACE</span>
                </h2>
                <p className="mt-4 max-w-md text-xs text-ink-muted sm:mt-5 sm:text-base">
                    “Your healing matters. Your growth matters.”
                </p>
            </div>

            {/* Clean Bottom Prompt */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-burgundy-800/10 py-4">
                <Container className="flex items-center justify-between text-xs text-ink-muted">
                    <span>Drag or watch the pendulum</span>
                    <a
                        href="#author"
                        className="inline-flex items-center gap-1.5 font-medium text-burgundy-800 transition hover:text-terracotta"
                    >
                        <span>Meet Dr. Kesha</span>
                        <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                </Container>
            </div>
        </section>
    );
}