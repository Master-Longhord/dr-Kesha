export interface BookTransformState {
    openProgress: number; // 0 = closed, 1 = open horizontal spread
    posX: number;
    posY: number;
    posZ: number;
    rotX: number;
    rotY: number;
    rotZ: number;
    scale: number;
    floatIntensity: number;
    stageIndex: number; // 1..5 for subtle telemetry HUD
}

export interface BookStageMeta {
    index: number;
    code: string;
    label: string;
}

export const BOOK_STAGES: ReadonlyArray<BookStageMeta> = [
    { index: 1, code: '01', label: 'The Reveal' },
    { index: 2, code: '02', label: 'The Opening' },
    { index: 3, code: '03', label: 'The Spread' },
    { index: 4, code: '04', label: 'The Turn' },
    { index: 5, code: '05', label: 'About the Book' },
];