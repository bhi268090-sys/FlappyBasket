// --- Configuration & Constants ---
const GW = 320;
const GH = 480;
const FIXED_STEP = 1 / 60;
const MAX_DT = 0.05;
const MAX_SUB_STEPS = 8;
const PIPE_SPAWN_BASE = 200 / 60;
const ARCADE_DIFFICULTIES = {
    EASY: { label: "EASY", speedBase: 1.4, speedMax: 2.8, speedScale: 0.85 },
    NORMAL: { label: "NORMAL", speedBase: 2.0, speedMax: 3.5, speedScale: 1.0 },
    HARD: { label: "HARD", speedBase: 2.8, speedMax: 4.6, speedScale: 1.15 }
};

// --- SPRITES (16x16) ---
const SPRITE_BALL = [
    [0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0],
    [0, 0, 0, 4, 4, 2, 2, 4, 4, 2, 2, 4, 4, 0, 0, 0],
    [0, 0, 4, 2, 2, 2, 4, 2, 2, 4, 2, 2, 2, 4, 0, 0],
    [0, 4, 2, 2, 2, 4, 2, 2, 2, 2, 4, 2, 2, 2, 4, 0],
    [0, 4, 2, 2, 4, 2, 2, 2, 2, 2, 2, 4, 3, 2, 4, 0],
    [4, 2, 2, 4, 2, 2, 2, 2, 2, 2, 2, 2, 4, 3, 2, 4],
    [4, 2, 4, 2, 2, 2, 2, 4, 4, 2, 2, 2, 2, 4, 2, 4],
    [4, 2, 4, 2, 2, 2, 4, 2, 2, 4, 2, 2, 2, 4, 2, 4],
    [4, 2, 4, 2, 2, 4, 2, 2, 2, 2, 4, 2, 2, 4, 2, 4],
    [4, 2, 2, 4, 4, 2, 2, 2, 2, 2, 2, 4, 4, 2, 2, 4],
    [4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4],
    [0, 4, 2, 2, 1, 1, 2, 2, 2, 2, 1, 1, 2, 2, 4, 0],
    [0, 4, 2, 1, 1, 1, 4, 4, 4, 4, 1, 1, 1, 2, 4, 0],
    [0, 0, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 0, 0],
    [0, 0, 0, 4, 4, 1, 1, 1, 1, 1, 1, 4, 4, 0, 0, 0],
    [0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0]
];

const SPRITE_BURGER = [
    [0,0,0,0,0,4,4,4,4,4,4,0,0,0,0,0],
    [0,0,0,4,4,2,2,2,2,2,2,4,4,0,0,0],
    [0,0,4,2,2,2,2,2,2,2,2,2,2,4,0,0],
    [0,4,2,2,2,2,2,2,2,2,2,2,3,2,4,0],
    [4,2,2,2,2,2,2,2,2,2,2,2,2,2,2,4],
    [4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4],
    [4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4],
    [4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4],
    [4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4],
    [4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4],
    [0,4,2,2,2,2,2,2,2,2,2,2,2,2,4,0],
    [0,4,2,2,2,2,2,2,2,2,2,2,2,2,4,0],
    [0,0,4,2,2,2,2,2,2,2,2,2,2,4,0,0],
    [0,0,0,4,4,4,4,4,4,4,4,4,4,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

const SPRITE_EYE = [
    [0,0,0,0,0,4,4,4,4,4,4,0,0,0,0,0],
    [0,0,0,4,4,2,2,2,2,2,2,4,4,0,0,0],
    [0,0,4,2,2,2,2,2,2,2,2,2,2,4,0,0],
    [0,4,2,2,2,2,1,1,1,1,2,2,2,2,4,0],
    [0,4,2,2,2,1,3,3,3,3,1,2,2,2,4,0],
    [4,2,2,2,1,3,5,5,3,3,3,1,2,2,2,4],
    [4,2,2,1,3,3,5,5,3,3,3,3,1,2,2,4],
    [4,2,2,1,3,3,3,3,3,3,3,3,1,2,2,4],
    [4,2,2,1,3,3,3,3,3,3,3,3,1,2,2,4],
    [4,2,2,2,1,3,3,3,3,3,1,2,2,2,4],
    [4,2,2,2,2,1,1,1,1,1,2,2,2,2,4],
    [0,4,2,2,2,2,2,2,2,2,2,2,2,4,0,0],
    [0,4,2,2,2,2,2,2,2,2,2,2,2,4,0,0],
    [0,0,4,2,2,2,2,2,2,2,2,2,4,0,0,0],
    [0,0,0,4,4,4,4,4,4,4,4,4,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

const SPRITE_MOON = [
    [0,0,0,0,0,0,0,4,4,4,4,0,0,0,0,0],
    [0,0,0,0,0,4,4,2,2,2,2,4,4,0,0,0],
    [0,0,0,0,4,2,2,2,1,1,2,2,2,4,0,0],
    [0,0,0,4,2,2,1,1,1,1,1,2,2,2,4,0],
    [0,0,4,2,2,1,1,1,2,1,1,1,2,2,4,0],
    [0,4,2,2,1,1,2,2,2,2,1,1,2,2,2,4],
    [4,2,2,1,1,2,2,2,2,2,2,1,1,2,2,4],
    [4,2,1,1,2,2,2,2,2,2,2,2,1,1,2,4],
    [4,2,1,1,2,2,2,2,2,2,2,2,1,1,2,4],
    [4,2,2,1,1,2,2,2,2,2,2,1,1,2,2,4],
    [0,4,2,2,1,1,2,2,2,2,1,1,2,2,4,0],
    [0,4,2,2,1,1,1,2,1,1,1,2,2,4,0,0],
    [0,0,4,2,2,1,1,1,1,1,2,2,4,0,0,0],
    [0,0,0,4,2,2,2,1,1,2,2,4,0,0,0,0],
    [0,0,0,0,4,4,2,2,2,4,4,0,0,0,0,0],
    [0,0,0,0,0,0,4,4,4,0,0,0,0,0,0,0]
];

// --- STORY MODE DATA ---
const STORY_LEVELS = [
    {
        id: 0,
        name: "BOSS ACADEMY",
        bgStart: "#1A237E", bgEnd: "#0D47A1",
        perfectTarget: 6,
        surviveSeconds: 20,
        gapBase: 140,
        gapPulseAmp: 10,
        gapPulseSpeed: 0.04,
        hoopDriftAmp: [6, 10],
        hoopDriftSpeed: [0.02, 0.03],
        fakeChance: 0.18,
        gravityRange: [0.2, 0.25],
        gravityShiftMinScore: 6,
        gravityShiftMaxScore: 12,
        gate: {
            size: 42,
            speed: 0.05,
            speedRamp: 0.001,
            pad: 8
        },
        tutorial: true,
        intro: [
            "Welcome to Boss Academy.",
            "Learn gate timing & fake gaps.",
            "",
            "GOAL: Survive 20s",
            "or land 6 PERFECTS"
        ],
        hints: [
            "WAIT FOR THE GATE",
            "FAKE GAPS CAN TRICK YOU"
        ]
    },
    {
        id: 1,
        name: "THE HOOP MASTER",
        bgStart: "#263238", bgEnd: "#0D47A1",
        perfectTarget: 10,
        surviveSeconds: 30,
        gapBase: 120,
        gapPulseAmp: 22,
        gapPulseSpeed: 0.05,
        hoopDriftAmp: [10, 18],
        hoopDriftSpeed: [0.02, 0.035],
        fakeChance: 0,
        gravityRange: [0.19, 0.26],
        gravityShiftMinScore: 5,
        gravityShiftMaxScore: 10,
        intro: [
            "The arena itself awakens.",
            "Hoops drift. Gaps breathe.",
            "",
            "GOAL: Survive 30s",
            "or land 10 PERFECTS"
        ]
    },
    {
        id: 2,
        name: "THE GATEKEEPER",
        bgStart: "#1B1F2A", bgEnd: "#4E342E",
        perfectTarget: 12,
        surviveSeconds: 35,
        gapBase: 130,
        gapPulseAmp: 16,
        gapPulseSpeed: 0.08,
        hoopDriftAmp: [6, 12],
        hoopDriftSpeed: [0.03, 0.05],
        fakeChance: 0,
        gravityRange: [0.2, 0.28],
        gravityShiftMinScore: 4,
        gravityShiftMaxScore: 8,
        gate: {
            size: 36,
            speed: 0.08,
            speedRamp: 0.0015,
            pad: 6
        },
        intro: [
            "Steel gates sweep each hoop.",
            "Wait for the opening.",
            "",
            "GOAL: Survive 35s",
            "or land 12 PERFECTS"
        ]
    }
];

const SKINS = [
    {
        id: 0, name: "BASKETBALL", price: 0,
        image: 'flappybasket.png',
        type: 'image'
    },
    {
        id: 1, name: "CLASSIC", price: 0,
        sprite: SPRITE_BALL,
        palette: { 1: '#A0400B', 2: '#E55B13', 3: '#FF7F27', 4: '#1a1a1a', 5: '#FFF' }
    },
    {
        id: 2, name: "ICE", price: 50,
        sprite: SPRITE_BALL,
        palette: { 1: '#0277BD', 2: '#039BE5', 3: '#29B6F6', 4: '#01579B', 5: '#E1F5FE' }
    },
    {
        id: 3, name: "TOXIC", price: 100,
        sprite: SPRITE_BALL,
        palette: { 1: '#2E7D32', 2: '#43A047', 3: '#66BB6A', 4: '#1B5E20', 5: '#E8F5E9' }
    },
    {
        id: 4, name: "BURGER", price: 350,
        sprite: SPRITE_BURGER,
        palette: { 1: '#5D4037', 2: '#FBC02D', 3: '#FFF', 4: '#3E2723', 5: '#43A047' }
    },
    {
        id: 5, name: "EYEBALL", price: 500,
        sprite: SPRITE_EYE,
        palette: { 1: '#B71C1C', 2: '#EEEEEE', 3: '#1E88E5', 4: '#000', 5: '#000' }
    },
    {
        id: 6, name: "MOON", price: 750,
        sprite: SPRITE_MOON,
        palette: { 1: '#BDBDBD', 2: '#E0E0E0', 3: '#FFF', 4: '#424242', 5: '#FFF' }
    },
    {
        id: 7, name: "GOLDEN", price: 1000,
        sprite: SPRITE_BALL,
        palette: { 1: '#F57F17', 2: '#FBC02D', 3: '#FFEB3B', 4: '#E65100', 5: '#FFFDE7' }
    },
    {
        id: 8, name: "NEON", price: 850,
        sprite: SPRITE_BALL,
        palette: { 1: '#7C4DFF', 2: '#651FFF', 3: '#B388FF', 4: '#311B92', 5: '#EDE7F6' }
    },
    {
        id: 9, name: "EMBER", price: 650,
        sprite: SPRITE_BALL,
        palette: { 1: '#BF360C', 2: '#E64A19', 3: '#FF7043', 4: '#3E2723', 5: '#FFF3E0' }
    },
    {
        id: 10, name: "CYBER", price: 900,
        sprite: SPRITE_EYE,
        palette: { 1: '#00ACC1', 2: '#ECEFF1', 3: '#26C6DA', 4: '#263238', 5: '#E0F7FA' }
    }
];

const CHANGELOG = [
    "v2.1: Boss Academy + Settings",
    "v2.0: Local Leaderboard + Gatekeeper Boss",
    "v1.9.1: Leaderboard Sync + UI Fixes",
    "v1.9.1: Dev Console cheatOn = Infinite Coins",
    "v1.9: Highscore Ghost Replay",
    "v1.8: STORY MODE!",
    "v1.7: Physics Tuning",
    "v1.6: Fix Hitboxes",
    "v1.5: Fix Pipe Spawning",
    "v1.4: Progressive Difficulty",
    "v1.2: Shop System",
    "v1.0: Initial Release"
];

const UI_METRICS = {
    btnWidth: 140,
    btnHeight: 32,
    btnSpacing: 10,
    btnX: (GW - 140) / 2
};

const MENU_START_Y = 185;

const UI = {
    menu: {
        btnPlay: { id: 'play', x: UI_METRICS.btnX, y: MENU_START_Y, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "ARCADE", bg: "#4CAF50" },
        btnStory: { id: 'story_mode', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing), w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "STORY", bg: "#7E57C2" },
        btnTutorial: { id: 'tutorial', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 2, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "TUTORIAL", bg: "#26A69A" },
        btnShop: { id: 'shop', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 3, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "SHOP", bg: "#FF9800" },
        btnSettings: { id: 'settings', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 4, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "SETTINGS", bg: "#8D6E63" },
        btnDev: { id: 'dev', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 5, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "DEVLOG", bg: "#607D8B" },
        btnGlobal: { id: 'global', x: UI_METRICS.btnX, y: MENU_START_Y + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 6, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "SCORES", bg: "#00BCD4" }
    },
    arcadeSelect: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" },
        btnEasy: { id: 'arcade_easy', x: UI_METRICS.btnX, y: 210, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "EASY", bg: "#43A047" },
        btnNormal: { id: 'arcade_normal', x: UI_METRICS.btnX, y: 210 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing), w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "NORMAL", bg: "#42A5F5" },
        btnHard: { id: 'arcade_hard', x: UI_METRICS.btnX, y: 210 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 2, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "HARD", bg: "#EF5350" }
    },
    over: {
        btnOk: { id: 'ok', x: UI_METRICS.btnX, y: 330, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "OK", bg: "#4CAF50" },
        btnRestart: { id: 'restart', x: UI_METRICS.btnX, y: 370, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "RESTART", bg: "#FF9800" }
    },
    storyMap: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" }
    },
    storyIntro: {
        btnGo: { id: 'story_go', x: UI_METRICS.btnX, y: 380, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "GO!", bg: "#4CAF50" }
    },
    storyWin: {
        btnNext: { id: 'story_next', x: UI_METRICS.btnX, y: 300, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "CONTINUE", bg: "#4CAF50" }
    },
    shop: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" }
    },
    dev: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" }
    },
    global: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" },
        btnName: { id: 'global_name', x: UI_METRICS.btnX, y: 370, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "EDIT NAME", bg: "#29B6F6" },
        btnRefresh: { id: 'global_refresh', x: UI_METRICS.btnX, y: 410, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "RELOAD", bg: "#4CAF50" },
        btnPrev: { id: 'global_prev', x: 40, y: 340, w: 60, h: 24, text: "<", bg: "#455A64" },
        btnNext: { id: 'global_next', x: 220, y: 340, w: 60, h: 24, text: ">", bg: "#455A64" }
    },
    tutorial: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" }
    },
    settings: {
        btnBack: { id: 'back', x: 20, y: 20, w: 50, h: UI_METRICS.btnHeight, text: "<", bg: "#D32F2F" }
    }
};

const TUTORIAL_PANEL = { x: 10, y: 60, w: 300, h: 110 };
const TUTORIAL_STEPS = [
    {
        id: 0,
        title: "TAP TO FLAP",
        lines: ["KEEP A STEADY RHYTHM", "TO STAY AIRBORNE"]
    },
    {
        id: 1,
        title: "AIM FOR THE GAP",
        lines: ["PASS THROUGH HOOPS", "TO SCORE POINTS"]
    },
    {
        id: 2,
        title: "DON'T HIT ANYTHING",
        lines: ["AVOID PIPES &", "THE GROUND"]
    }
];
