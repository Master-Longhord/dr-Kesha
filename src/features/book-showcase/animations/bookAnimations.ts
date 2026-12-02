import * as THREE from 'three';

export interface ProceduralBookRig {
    root: THREE.Group;
    centerGroup: THREE.Group;
    spineGroup: THREE.Group;
    frontWing: THREE.Group;
    backWing: THREE.Group;
    fanSheets: THREE.Mesh[];
    updateArticulation: (openProgress: number, elapsedSec: number, floatIntensity: number) => void;
    dispose: () => void;
}

const BOOK_COVER_ASSETS = {
    front: '/assets/books/front-cover.jpg',
    back: '/assets/books/back-cover.jpg',
    spine: '/assets/books/spine.jpg',
} as const;

const BOOK_W = 2.05;
const BOOK_H = 2.95;
const COVER_THICK = 0.045;
const PAGE_STACK_THICK = 0.16;
const TOTAL_THICK = COVER_THICK * 2 + PAGE_STACK_THICK;

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    return [canvas, ctx];
}

function drawCharcoalClothBase(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.4, w * 0.08, w * 0.5, h * 0.5, w * 0.9);
    grad.addColorStop(0, '#241817');
    grad.addColorStop(0.6, '#170f0e');
    grad.addColorStop(1, '#0e0908');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle linen weave
    ctx.fillStyle = 'rgba(255, 255, 255, 0.018)';
    for (let y = 0; y < h; y += 4) {
        ctx.fillRect(0, y, w, 1);
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    for (let x = 0; x < w; x += 4) {
        ctx.fillRect(x, 0, 1, h);
    }
}

function createFrontCoverFallbackTexture(): THREE.CanvasTexture {
    const [canvas, ctx] = createCanvas(1024, 1440);
    drawCharcoalClothBase(ctx, 1024, 1440);

    // Monochrome studio tone band for upper half (until /assets/books/front-cover.jpg loads)
    const photoGrad = ctx.createLinearGradient(0, 0, 0, 760);
    photoGrad.addColorStop(0, '#d6d4d2');
    photoGrad.addColorStop(0.75, '#7a7573');
    photoGrad.addColorStop(1, '#170f0e');
    ctx.fillStyle = photoGrad;
    ctx.fillRect(0, 0, 1024, 760);

    ctx.textAlign = 'center';

    // Crimson cursive "Anchored"
    ctx.fillStyle = '#c4262e';
    ctx.font = 'italic 600 132px "Playfair Display", Georgia, serif';
    ctx.fillText('Anchored', 512, 745);

    ctx.fillStyle = '#f5f2ed';
    ctx.font = '700 66px "Playfair Display", Georgia, serif';
    ctx.fillText('IN GRIT,', 512, 835);
    ctx.fillText('ROOTED IN', 512, 912);

    ctx.fillStyle = '#a8a29e';
    ctx.font = '700 66px "Playfair Display", Georgia, serif';
    ctx.fillText('GRACE', 512, 988);

    ctx.fillStyle = '#e7e2da';
    ctx.font = 'italic 400 26px Georgia, serif';
    ctx.fillText('Transforming Trials Into Testimonies', 512, 1055);
    ctx.fillText('Of Healing', 512, 1090);

    ctx.fillStyle = '#f5f2ed';
    ctx.font = '600 36px "Playfair Display", Georgia, serif';
    ctx.fillText('DR. KESHA CHRISTIE', 512, 1285);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
}

function createBackCoverFallbackTexture(): THREE.CanvasTexture {
    const [canvas, ctx] = createCanvas(1024, 1440);
    drawCharcoalClothBase(ctx, 1024, 1440);

    // Subtle hairline frame
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, 912, 1328);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#c4262e';
    ctx.font = 'italic 600 64px "Playfair Display", Georgia, serif';
    ctx.fillText('Anchored', 512, 230);

    ctx.fillStyle = '#a8a29e';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText('TRANSFORMING TRIALS INTO TESTIMONIES OF HEALING', 512, 290);

    // Hairline divider
    ctx.strokeStyle = 'rgba(196, 38, 46, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(412, 345);
    ctx.lineTo(612, 345);
    ctx.stroke();

    ctx.fillStyle = 'rgba(245, 242, 237, 0.88)';
    ctx.font = '400 30px "DM Sans", sans-serif';
    const lines = [
        'When seasons of pressure demand more than',
        'human grit can sustain, grace becomes the root',
        'that keeps the soul steady and unshaken.',
        '',
        'Through 40 honest devotionals pairing memoir,',
        'scripture, and guided prayer, Dr. Kesha Christie',
        'invites you beyond merely surviving hardship—',
        'into healing, discernment, and quiet restoration.',
    ];
    lines.forEach((line, idx) => {
        ctx.fillText(line, 512, 465 + idx * 48);
    });

    ctx.fillStyle = '#e7e2da';
    ctx.font = 'italic 500 32px "Playfair Display", Georgia, serif';
    ctx.fillText('“Your healing matters. Your growth matters.”', 512, 955);

    // Press & ISBN Badge
    ctx.strokeStyle = 'rgba(245, 242, 237, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(322, 1110, 380, 148);

    ctx.fillStyle = '#f5f2ed';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText('LIVING GRACE IMPRINTS', 512, 1162);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.82)';
    ctx.fillText('ISBN 978-1-964820-01-4', 512, 1205);
    ctx.fillStyle = 'rgba(245, 242, 237, 0.6)';
    ctx.fillText('HARDCOVER • 240 PAGES', 512, 1242);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
}

function createSpineFallbackTexture(): THREE.CanvasTexture {
    const [canvas, ctx] = createCanvas(256, 1440);
    drawCharcoalClothBase(ctx, 256, 1440);

    // Subtle crimson spine bands
    ctx.fillStyle = '#c4262e';
    [120, 1320].forEach((y) => {
        ctx.fillRect(28, y, 200, 4);
    });

    // Rotated vertical title & author
    ctx.save();
    ctx.translate(128, 720);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f5f2ed';
    ctx.font = '700 32px "Playfair Display", Georgia, serif';
    ctx.fillText('ANCHORED IN GRIT, ROOTED IN GRACE', 0, -10);
    ctx.fillStyle = '#c4262e';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('DR. KESHA CHRISTIE', 0, 26);
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
}

function createParchmentPageTexture(side: 'left' | 'right'): THREE.CanvasTexture {
    const [canvas, ctx] = createCanvas(1024, 1440);

    ctx.fillStyle = '#fbf7ee';
    ctx.fillRect(0, 0, 1024, 1440);

    ctx.fillStyle = 'rgba(72, 21, 34, 0.018)';
    for (let y = 0; y < 1440; y += 6) {
        ctx.fillRect(0, y, 1024, 1);
    }

    const gutterGrad =
        side === 'left'
            ? ctx.createLinearGradient(860, 0, 1024, 0)
            : ctx.createLinearGradient(0, 0, 164, 0);
    if (side === 'left') {
        gutterGrad.addColorStop(0, 'rgba(54, 12, 22, 0)');
        gutterGrad.addColorStop(1, 'rgba(54, 12, 22, 0.16)');
    } else {
        gutterGrad.addColorStop(0, 'rgba(54, 12, 22, 0.16)');
        gutterGrad.addColorStop(1, 'rgba(54, 12, 22, 0)');
    }
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(0, 0, 1024, 1440);

    ctx.fillStyle = '#9e4734';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.textAlign = side === 'left' ? 'left' : 'right';
    ctx.fillText(
        side === 'left' ? 'CHAPTER I • SACRED ENDURANCE' : 'LITURGY OF RESTORATION',
        side === 'left' ? 110 : 914,
        120
    );

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(110, 148);
    ctx.lineTo(914, 148);
    ctx.stroke();

    if (side === 'left') {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#1a1a1a';
        ctx.font = '700 54px "Playfair Display", Georgia, serif';
        ctx.fillText('Anchored in the', 110, 250);
        ctx.fillText('Unseen Deep', 110, 315);

        ctx.fillStyle = '#481522';
        ctx.font = '900 112px "Playfair Display", Georgia, serif';
        ctx.fillText('W', 110, 468);

        ctx.fillStyle = '#383330';
        ctx.font = '400 27px Georgia, serif';
        const topLines = [
            'hen storms dismantle what felt certain,',
            'endurance is rarely loud. It lives in',
            'the quiet decision to remain rooted.',
        ];
        topLines.forEach((line, i) => ctx.fillText(line, 225, 405 + i * 44));

        const bodyLines = [
            'Grit is the sacred willingness to keep standing',
            'while the tide shifts beneath your feet. Yet grit',
            'alone was never meant to carry the whole weight',
            'of healing.',
            '',
            'Where human determination reaches its outer edge,',
            'grace meets us—not as an escape from the storm,',
            'but as an anchor fixed deeper than the waves.',
            '',
            'Every season of pruning prepares soil for fruit',
            'that comfort alone could never produce.',
        ];
        bodyLines.forEach((line, i) => ctx.fillText(line, 110, 560 + i * 48));

        ctx.fillStyle = '#767676';
        ctx.font = '500 20px "JetBrains Mono", monospace';
        ctx.fillText('14', 110, 1320);
    } else {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#481522';
        ctx.font = 'italic 600 36px "Playfair Display", Georgia, serif';
        ctx.fillText('“Strength is forged in grit,', 110, 265);
        ctx.fillText('yet wholeness blooms in grace.”', 110, 315);

        ctx.fillStyle = '#f4eedc';
        ctx.fillRect(110, 390, 804, 290);
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(110, 390, 6, 290);

        ctx.fillStyle = '#481522';
        ctx.font = '600 20px "JetBrains Mono", monospace';
        ctx.fillText('MORNING MEDITATION', 150, 448);

        ctx.fillStyle = '#2d2926';
        ctx.font = 'italic 400 27px Georgia, serif';
        ctx.fillText('Lord, steady my hands in the work of today.', 150, 510);
        ctx.fillText('Teach me to honor endurance without rushing', 150, 556);
        ctx.fillText('past the gentle healing You are cultivating.', 150, 602);

        ctx.fillStyle = '#1a1a1a';
        ctx.font = '700 28px "Playfair Display", Georgia, serif';
        ctx.fillText('Reflection Prompt', 110, 790);

        ctx.fillStyle = '#383330';
        ctx.font = '400 27px Georgia, serif';
        const promptLines = [
            '1. Where has a season of resistance actually',
            '   deepened your roots of compassion?',
            '',
            '2. What burden are you still carrying through',
            '   willpower that grace is inviting you to release?',
        ];
        promptLines.forEach((line, i) => ctx.fillText(line, 110, 860 + i * 48));

        ctx.textAlign = 'right';
        ctx.fillStyle = '#767676';
        ctx.font = '500 20px "JetBrains Mono", monospace';
        ctx.fillText('15', 914, 1320);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
}

function createPageEdgeTexture(): THREE.CanvasTexture {
    const [canvas, ctx] = createCanvas(256, 512);
    ctx.fillStyle = '#efe7d2';
    ctx.fillRect(0, 0, 256, 512);

    for (let x = 0; x < 256; x += 3) {
        ctx.fillStyle = x % 6 === 0 ? 'rgba(72, 21, 34, 0.08)' : 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(x, 0, 1, 512);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function createProceduralBookRig(): ProceduralBookRig {
    let isDisposed = false;
    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
    };

    const frontTex = track(createFrontCoverFallbackTexture());
    const backTex = track(createBackCoverFallbackTexture());
    const spineTex = track(createSpineFallbackTexture());
    const leftPageTex = track(createParchmentPageTexture('left'));
    const rightPageTex = track(createParchmentPageTexture('right'));
    const edgeTex = track(createPageEdgeTexture());

    const boardClothMat = track(
        new THREE.MeshStandardMaterial({
            color: '#18100f',
            roughness: 0.72,
            metalness: 0.08,
        })
    );
    const frontCoverMat = track(
        new THREE.MeshStandardMaterial({
            map: frontTex,
            roughness: 0.5,
            metalness: 0.08,
        })
    );
    const backCoverMat = track(
        new THREE.MeshStandardMaterial({
            map: backTex,
            roughness: 0.54,
            metalness: 0.08,
        })
    );
    const spineMat = track(
        new THREE.MeshStandardMaterial({
            map: spineTex,
            roughness: 0.6,
            metalness: 0.08,
        })
    );
    const endpaperMat = track(
        new THREE.MeshStandardMaterial({
            color: '#f4eedc',
            roughness: 0.88,
            metalness: 0.02,
        })
    );
    const pageEdgeMat = track(
        new THREE.MeshStandardMaterial({
            map: edgeTex,
            roughness: 0.9,
            metalness: 0.0,
        })
    );
    const leftPageMat = track(
        new THREE.MeshStandardMaterial({
            map: leftPageTex,
            roughness: 0.86,
            metalness: 0.02,
        })
    );
    const rightPageMat = track(
        new THREE.MeshStandardMaterial({
            map: rightPageTex,
            roughness: 0.86,
            metalness: 0.02,
        })
    );
    const sheetMat = track(
        new THREE.MeshStandardMaterial({
            color: '#fbf7ee',
            roughness: 0.88,
            side: THREE.DoubleSide,
        })
    );

    // Load real cover artwork from /public/assets/books/ if present
    const loader = new THREE.TextureLoader();
    const loadCoverTexture = (
        url: string,
        targetMat: THREE.MeshStandardMaterial
    ) => {
        loader.load(
            url,
            (loadedTex) => {
                if (isDisposed) {
                    loadedTex.dispose();
                    return;
                }
                loadedTex.colorSpace = THREE.SRGBColorSpace;
                loadedTex.anisotropy = 8;
                track(loadedTex);
                targetMat.map = loadedTex;
                targetMat.needsUpdate = true;
            },
            undefined,
            () => {
                // File not yet placed in /public/assets/books/ — fallback texture stays active
            }
        );
    };

    loadCoverTexture(BOOK_COVER_ASSETS.front, frontCoverMat);
    loadCoverTexture(BOOK_COVER_ASSETS.back, backCoverMat);
    loadCoverTexture(BOOK_COVER_ASSETS.spine, spineMat);

    const root = new THREE.Group();
    const centerGroup = new THREE.Group();
    const spineGroup = new THREE.Group();
    root.add(centerGroup);
    centerGroup.add(spineGroup);

    // Curved Spine Shell sitting at hinge x = 0
    const spineRadius = TOTAL_THICK / 2;
    const spineGeo = track(
        new THREE.CylinderGeometry(
            spineRadius,
            spineRadius,
            BOOK_H,
            24,
            1,
            false,
            Math.PI * 0.5,
            Math.PI
        )
    );
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.castShadow = true;
    spineMesh.receiveShadow = true;
    spineGroup.add(spineMesh);

    // Spine backing cap tucked behind the page gutter so it never pokes through open spreads
    const spineCoreGeo = track(new THREE.BoxGeometry(0.05, BOOK_H - 0.02, TOTAL_THICK * 0.42));
    const spineCore = new THREE.Mesh(spineCoreGeo, boardClothMat);
    spineCore.position.z = -TOTAL_THICK * 0.22;
    spineGroup.add(spineCore);

    // FRONT WING
    const frontWing = new THREE.Group();
    spineGroup.add(frontWing);

    const coverGeo = track(new THREE.BoxGeometry(BOOK_W, BOOK_H, COVER_THICK));
    const frontCoverMesh = new THREE.Mesh(coverGeo, [
        boardClothMat,
        boardClothMat,
        boardClothMat,
        boardClothMat,
        frontCoverMat,
        endpaperMat,
    ]);
    frontCoverMesh.position.set(BOOK_W / 2, 0, PAGE_STACK_THICK / 2 + COVER_THICK / 2);
    frontCoverMesh.castShadow = true;
    frontCoverMesh.receiveShadow = true;
    frontWing.add(frontCoverMesh);

    // Left-side half page block
    const pageBlockW = BOOK_W - 0.06;
    const pageBlockH = BOOK_H - 0.1;
    const halfStack = PAGE_STACK_THICK / 2;
    const pageBlockGeo = track(new THREE.BoxGeometry(pageBlockW, pageBlockH, halfStack));

    const leftPageBlock = new THREE.Mesh(pageBlockGeo, [
        pageEdgeMat,
        pageEdgeMat,
        pageEdgeMat,
        pageEdgeMat,
        pageEdgeMat,
        leftPageMat,
    ]);
    leftPageBlock.position.set(pageBlockW / 2 + 0.01, 0, halfStack / 2);
    leftPageBlock.castShadow = true;
    leftPageBlock.receiveShadow = true;
    frontWing.add(leftPageBlock);

    // BACK WING
    const backWing = new THREE.Group();
    spineGroup.add(backWing);

    const backCoverMesh = new THREE.Mesh(coverGeo, [
        boardClothMat,
        boardClothMat,
        boardClothMat,
        boardClothMat,
        endpaperMat,
        backCoverMat,
    ]);
    backCoverMesh.position.set(BOOK_W / 2, 0, -(PAGE_STACK_THICK / 2 + COVER_THICK / 2));
    backCoverMesh.castShadow = true;
    backCoverMesh.receiveShadow = true;
    backWing.add(backCoverMesh);

    const rightPageBlock = new THREE.Mesh(pageBlockGeo, [
        pageEdgeMat,
        pageEdgeMat,
        pageEdgeMat,
        pageEdgeMat,
        rightPageMat,
        pageEdgeMat,
    ]);
    rightPageBlock.position.set(pageBlockW / 2 + 0.01, 0, -halfStack / 2);
    rightPageBlock.castShadow = true;
    rightPageBlock.receiveShadow = true;
    backWing.add(rightPageBlock);

    // Soft cream inner paper gutter bridging left & right pages seamlessly when open
    const gutterGeo = track(
        new THREE.CylinderGeometry(0.055, 0.055, pageBlockH, 16, 1, false, -Math.PI / 2, Math.PI)
    );
    const gutterMesh = new THREE.Mesh(gutterGeo, sheetMat);
    gutterMesh.position.set(0, 0, -0.018);
    gutterMesh.scale.set(1, 1, 0.55);
    gutterMesh.visible = false;
    spineGroup.add(gutterMesh);

    // 4 thin intermediate sheets that fan organically during Stage 2 & Stage 4
    const sheetGeo = track(new THREE.PlaneGeometry(pageBlockW - 0.02, pageBlockH - 0.02));
    const fanSheets: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
        const sheet = new THREE.Mesh(sheetGeo, sheetMat);
        const pivot = new THREE.Group();
        sheet.position.x = (pageBlockW - 0.02) / 2 + 0.01;
        pivot.add(sheet);
        spineGroup.add(pivot);
        fanSheets.push(sheet);
    }

    const updateArticulation = (
        openProgress: number,
        elapsedSec: number,
        floatIntensity: number
    ) => {
        const p = THREE.MathUtils.clamp(openProgress, 0, 1);
        const easedOpen = p * p * (3 - 2 * p);

        spineGroup.position.x = THREE.MathUtils.lerp(-BOOK_W / 2, 0, easedOpen);

        frontWing.rotation.y = THREE.MathUtils.lerp(0, -Math.PI * 0.91, easedOpen);
        backWing.rotation.y = THREE.MathUtils.lerp(0, -0.09, easedOpen);

        gutterMesh.visible = p > 0.12;
        const gutterScale = THREE.MathUtils.clamp((p - 0.12) / 0.35, 0.01, 1);
        gutterMesh.scale.set(gutterScale, 1, 0.55 * gutterScale);

        fanSheets.forEach((sheet, idx) => {
            const pivot = sheet.parent!;
            const lag = (idx + 1) * 0.14;
            const sheetProgress = THREE.MathUtils.clamp((p - lag * 0.35) / (1 - lag * 0.35), 0, 1);
            const targetAngle = idx < 2 ? -Math.PI * 0.88 : -0.14;
            pivot.rotation.y = THREE.MathUtils.lerp(0, targetAngle, sheetProgress);
            pivot.position.z = (1.5 - idx) * 0.008 * (1 - p);
            sheet.visible = p > 0.02 && p < 0.98;
        });

        centerGroup.position.y = Math.sin(elapsedSec * 1.45) * 0.055 * floatIntensity;
        centerGroup.rotation.z = Math.cos(elapsedSec * 1.1) * 0.014 * floatIntensity;
    };

    const dispose = () => {
        isDisposed = true;
        disposables.forEach((d) => d.dispose());
    };

    return {
        root,
        centerGroup,
        spineGroup,
        frontWing,
        backWing,
        fanSheets,
        updateArticulation,
        dispose,
    };
}