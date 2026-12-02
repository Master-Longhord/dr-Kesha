import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { createProceduralBookRig } from '../animations/bookAnimations';
import type { BookTransformState } from '../types/book.types';

interface BookSceneProps {
    stateRef: RefObject<BookTransformState>;
    isMobile: boolean;
}

export function BookScene({ stateRef, isMobile }: BookSceneProps) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const scene = new THREE.Scene();

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
        camera.position.set(0, 0.45, isMobile ? 7.8 : 6.3);
        camera.lookAt(0, -0.05, 0);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        container.appendChild(renderer.domElement);

        // Cinematic 3-point studio lighting
        const ambient = new THREE.AmbientLight('#f7e8d8', 0.65);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight('#fff2da', 2.2);
        keyLight.position.set(3.8, 5.2, 5.5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);

        // Warm rim light to catch cover edges & spine curvature
        const rimLight = new THREE.SpotLight('#e5c158', 3.4, 18, Math.PI / 4, 0.65);
        rimLight.position.set(-4.5, 2.4, -3.5);
        scene.add(rimLight);

        // Warm fill from below
        const fillLight = new THREE.PointLight('#9e4734', 1.4, 14);
        fillLight.position.set(2.5, -3.5, 2.5);
        scene.add(fillLight);

        // Soft shadow-catching plane beneath book
        const shadowGeo = new THREE.PlaneGeometry(14, 10);
        const shadowMat = new THREE.ShadowMaterial({ opacity: 0.22 });
        const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
        shadowPlane.position.set(0, -1.95, -0.5);
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        const rig = createProceduralBookRig();
        scene.add(rig.root);

        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const w = entry.contentRect.width;
                const h = entry.contentRect.height;
                if (w <= 0 || h <= 0) continue;
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            }
        });
        resizeObserver.observe(container);

        let rafId = 0;
        let isInView = true;
        const startTime = performance.now();

        const animate = (now: number) => {
            if (!isInView) {
                rafId = 0;
                return;
            }

            const elapsedSec = (now - startTime) / 1000;
            const s = stateRef.current;

            rig.root.position.set(s.posX, s.posY, s.posZ);
            rig.root.rotation.set(s.rotX, s.rotY, s.rotZ);
            rig.root.scale.setScalar(s.scale);

            rig.updateArticulation(s.openProgress, elapsedSec, s.floatIntensity);

            renderer.render(scene, camera);
            rafId = requestAnimationFrame(animate);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                isInView = entry.isIntersecting;
                if (entry.isIntersecting && rafId === 0) {
                    rafId = requestAnimationFrame(animate);
                }
            },
            { rootMargin: '200px 0px', threshold: 0.01 }
        );
        observer.observe(container);

        rafId = requestAnimationFrame(animate);

        return () => {
            observer.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
            resizeObserver.disconnect();
            rig.dispose();
            shadowGeo.dispose();
            shadowMat.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [isMobile, stateRef]);

    return (
        <div
            ref={mountRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
    );
}