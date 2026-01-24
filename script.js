    // --- Configuration & Constants ---
    const GW = 320; 
    const GH = 480;

    // --- Image Cache ---
    const imageCache = {};
    function loadImage(src) {
        if (!imageCache[src]) {
            const img = new Image();
            img.src = src;
            imageCache[src] = img;
        }
        return imageCache[src];
    }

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
        }
    ];

    const CHANGELOG = [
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

    const UI = {
        menu: {
            btnPlay: { id: 'play', x: UI_METRICS.btnX, y: 205, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "ARCADE", bg: "#4CAF50" },
            btnStory: { id: 'story_mode', x: UI_METRICS.btnX, y: 205 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing), w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "STORY", bg: "#7E57C2" },
            btnTutorial: { id: 'tutorial', x: UI_METRICS.btnX, y: 205 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 2, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "TUTORIAL", bg: "#26A69A" },
            btnShop: { id: 'shop', x: UI_METRICS.btnX, y: 205 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 3, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "SHOP", bg: "#FF9800" },
            btnDev: { id: 'dev', x: UI_METRICS.btnX, y: 205 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 4, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "DEVLOG", bg: "#607D8B" },
            btnGlobal: { id: 'global', x: UI_METRICS.btnX, y: 205 + (UI_METRICS.btnHeight + UI_METRICS.btnSpacing) * 5, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "RANKS", bg: "#00BCD4" }
        },
        over: {
            btnOk: { id: 'ok', x: UI_METRICS.btnX, y: 330, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "OK", bg: "#4CAF50" }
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
            btnRefresh: { id: 'global_refresh', x: UI_METRICS.btnX, y: 410, w: UI_METRICS.btnWidth, h: UI_METRICS.btnHeight, text: "REFRESH", bg: "#4CAF50" },
            btnPrev: { id: 'global_prev', x: 40, y: 340, w: 60, h: 24, text: "<", bg: "#455A64" },
            btnNext: { id: 'global_next', x: 220, y: 340, w: 60, h: 24, text: ">", bg: "#455A64" }
        },
        tutorial: {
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

    const state = {
        current: 'MENU', // MENU, SHOP, DEVLOG, GLOBAL, STORY_MAP, STORY_INTRO, GAME, STORY_GAME, TUTORIAL, OVER, STORY_WIN
        frames: 0,
        score: 0,
        bestScore: 0,
        lastScore: 0,
        totalCoins: 0,
        runFrame: 0,
        runPrevBest: 0,
        runIsNewBest: false,
        
        // Story State
        storyProgress: 0, // Max unlocked level index
        activeStoryLevel: 0, // Currently playing level index
        storyBoss: {
            perfects: 0,
            survivalFrames: 0,
            nextGravityScore: 0,
            gapPulsePhase: 0,
            gravityBase: 0.22
        },

        gameSpeed: 2,
        currentSkin: 0,
        unlockedSkins: [0], 
        bird: { x: 60, y: 150, radius: 12, velocity: 0, gravity: 0.22, jump: 4.2 },
        pipes: { items: [], w: 55, gap: 120, dx: 2, timer: 0 },
        fg: { h: 80, x: 0 },
        particles: [],
        floatingTexts: [],
        shake: 0,
        flash: 0,
        animTimer: 0, 
        activeBtn: null,
        hoverBtn: null,
        tutorialStep: 0,
        tutorialTimer: 0,
        playerName: "PLAYER",
        needsNamePrompt: false,
        globalScores: {
            status: 'idle',
            entries: [],
            topScore: null,
            error: null,
            lastFetched: 0,
            submitting: false,
            submitStatus: 'idle',
            lastSubmitScore: null,
            page: 0,
            pageSize: 10,
            totalPages: 1,
            playerRank: null
        },
        ghost: {
            available: false,
            playback: false,
            skinId: 0,
            positions: [],
            pipeSpawns: [],
            speedFrames: [],
            pipeIndex: 0
        },
        recording: {
            active: false,
            positions: [],
            pipeSpawns: [],
            speedFrames: []
        }
    };

    let audioCtx = null;
    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }
    function playSound(type) {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        if (type === 'jump') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now); osc.stop(now + 0.1);
        } else if (type === 'score') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1200, now);
            osc.frequency.setValueAtTime(1800, now + 0.05); 
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.15);
            osc.start(now); osc.stop(now + 0.15);
        } else if (type === 'die') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.exponentialRampToValueAtTime(50, now + 0.3);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now); osc.stop(now + 0.3);
        } else if (type === 'win') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(500, now);
            osc.frequency.linearRampToValueAtTime(1000, now + 0.2);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.4);
            osc.start(now); osc.stop(now + 0.4);
        } else if (type === 'click') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now); osc.stop(now + 0.1);
        } else if (type === 'buy') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.setValueAtTime(880, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.2);
            osc.start(now); osc.stop(now + 0.2);
        }
    }

    function resetTutorial() {
        state.bird.y = 150;
        state.bird.velocity = 0;
        state.bird.gravity = 0.22;
        state.pipes.items = [];
        state.score = 0;
        state.pipes.timer = 0;
        state.particles = [];
        state.floatingTexts = [];
        state.tutorialStep = 0;
        state.tutorialTimer = 0;
    }

    function resetRecording() {
        state.recording = {
            active: false,
            positions: [],
            pipeSpawns: [],
            speedFrames: []
        };
    }

    const SUPABASE_URL = "https://vhxyfcefylhdtfjhevvr.supabase.co";
    const SUPABASE_ANON_KEY = "sb_publishable_x87tq9wmWF3AVF1dyUS9pQ_Fs80Ujke";
    const SUPABASE_HEADERS = {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
    };
    const GLOBAL_FETCH_COOLDOWN = 15000;

    function canSubmitGlobalScore(score) {
        return Number.isFinite(score) && score > 0 && !state.globalScores.submitting && Boolean(state.playerName);
    }

    function saveToStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {}
    }

    function updateBestScore(nextScore) {
        if (!Number.isFinite(nextScore) || nextScore <= state.bestScore) return;
        state.bestScore = nextScore;
        state.runIsNewBest = nextScore > state.runPrevBest;
        saveToStorage("fb_best", state.bestScore);
        updatePlayerRank();
    }

    function normalizeLeaderboardEntry(entry) {
        const score = Number(entry?.score);
        return {
            name: (entry?.display_name || "PLAYER").toString().slice(0, 12),
            score: Number.isFinite(score) ? score : 0
        };
    }

    function updateLeaderboardPaging() {
        const total = state.globalScores.entries.length;
        state.globalScores.totalPages = Math.max(1, Math.ceil(total / state.globalScores.pageSize));
        state.globalScores.page = clamp(state.globalScores.page, 0, state.globalScores.totalPages - 1);
    }

    function updatePlayerRank() {
        const bestScore = state.bestScore;
        if (!bestScore || bestScore <= 0) {
            state.globalScores.playerRank = null;
            return;
        }
        const entries = state.globalScores.entries;
        const matchIndex = entries.findIndex(
            (entry) => entry.score === bestScore && entry.name === state.playerName
        );
        state.globalScores.playerRank = matchIndex === -1 ? null : matchIndex + 1;
    }

    function fetchGlobalScores(force = false) {
        const now = Date.now();
        if (!force && state.globalScores.status === 'loading') return;
        if (!force && now - state.globalScores.lastFetched < GLOBAL_FETCH_COOLDOWN) return;
        state.globalScores.status = 'loading';
        state.globalScores.error = null;

        fetch(`${SUPABASE_URL}/rest/v1/leaderboard_scores?select=display_name,score&order=score.desc&limit=100`, {
            headers: SUPABASE_HEADERS
        })
            .then((res) => {
                if (!res.ok) throw new Error('Fetch failed');
                return res.json();
            })
            .then((data) => {
                const entries = Array.isArray(data) ? data.map(normalizeLeaderboardEntry) : [];
                entries.sort((a, b) => b.score - a.score);
                state.globalScores.entries = entries;
                state.globalScores.topScore = entries[0]?.score ?? null;
                state.globalScores.status = 'ready';
                state.globalScores.lastFetched = Date.now();
                updateLeaderboardPaging();
                updatePlayerRank();
            })
            .catch((err) => {
                state.globalScores.status = 'error';
                state.globalScores.error = err?.message || 'Fetch failed';
            });
    }

    function submitGlobalScore(score) {
        if (!state.playerName) {
            promptPlayerName();
        }
        if (!canSubmitGlobalScore(score)) return;
        state.globalScores.submitting = true;
        state.globalScores.submitStatus = 'submitting';
        const payload = {
            p_score: Math.floor(score),
            p_display_name: state.playerName,
            p_mode: "default"
        };

        fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_score`, {
            method: "POST",
            headers: SUPABASE_HEADERS,
            body: JSON.stringify(payload)
        })
            .then((res) => {
                if (!res.ok) throw new Error('Submit failed');
                state.globalScores.submitting = false;
                state.globalScores.submitStatus = 'success';
                state.globalScores.lastSubmitScore = Math.floor(score);
                fetchGlobalScores(true);
            })
            .catch(() => {
                state.globalScores.submitting = false;
                state.globalScores.submitStatus = 'error';
            });
    }

    function promptPlayerName() {
        const currentName = state.playerName || "PLAYER";
        const input = window.prompt("Enter your name (max 12 chars):", currentName);
        state.needsNamePrompt = false;
        if (input === null) return;
        const cleaned = input.trim().toUpperCase().slice(0, 12) || "PLAYER";
        state.playerName = cleaned;
        state.needsNamePrompt = false;
        updatePlayerRank();
        try {
            localStorage.setItem("fb_player", JSON.stringify(cleaned));
        } catch (e) {}
    }

    function openGlobalScores() {
        state.current = 'GLOBAL';
        state.globalScores.page = 0;
        fetchGlobalScores();
    }

    function setupGhostPlayback() {
        const ghost = state.ghost;
        ghost.playback = ghost.available && ghost.positions.length > 0 && ghost.pipeSpawns.length > 0;
        ghost.pipeIndex = 0;
    }

    function startArcadeGame() {
        state.bird.y = 150;
        state.bird.velocity = 0;
        state.bird.gravity = 0.22;
        state.pipes.items = [];
        state.score = 0;
        state.current = 'GET_READY';
        state.particles = [];
        state.floatingTexts = [];
        state.gameSpeed = 2;
        state.pipes.dx = 2;
        state.pipes.timer = 0;
        state.pipes.gap = 120;
        state.runFrame = 0;
        state.runPrevBest = state.bestScore;
        state.runIsNewBest = false;
        state.globalScores.submitStatus = 'idle';
        setupGhostPlayback();
        resetRecording();
    }

    function startArcadeRun() {
        state.current = 'GAME';
        state.bird.velocity = -state.bird.jump;
        state.recording.active = true;
        playSound('jump');
    }

    function startStoryGame() {
        const level = STORY_LEVELS[state.activeStoryLevel];
        state.bird.y = 150;
        state.bird.velocity = 0;
        state.pipes.items = [];
        state.score = 0;
        state.current = 'STORY_GAME';
        state.particles = [];
        state.floatingTexts = [];
        state.pipes.timer = 0;
        state.pipes.gap = level.gapBase;
        state.storyBoss = {
            perfects: 0,
            survivalFrames: 0,
            nextGravityScore: randInt(level.gravityShiftMinScore, level.gravityShiftMaxScore),
            gapPulsePhase: 0,
            gravityBase: state.bird.gravity
        };
        state.bird.gravity = randRange(level.gravityRange[0], level.gravityRange[1]);
    }

    function saveGhostRun() {
        const ghostData = {
            positions: state.recording.positions,
            pipeSpawns: state.recording.pipeSpawns,
            speedFrames: state.recording.speedFrames,
            skinId: state.currentSkin
        };
        try {
            localStorage.setItem("fb_ghost", JSON.stringify(ghostData));
        } catch (e) {}
        state.ghost.available = ghostData.positions.length > 0;
        state.ghost.positions = ghostData.positions;
        state.ghost.pipeSpawns = ghostData.pipeSpawns;
        state.ghost.speedFrames = ghostData.speedFrames;
        state.ghost.skinId = ghostData.skinId;
    }

    function finishArcadeRun() {
        updateBestScore(state.score);
        if (state.score > state.runPrevBest) {
            saveGhostRun();
            submitGlobalScore(state.score);
        }
        state.recording.active = false;
    }

    function endArcadeGame() {
        state.lastScore = state.score;
        updateBestScore(state.score);
        finishArcadeRun();
        state.current = 'OVER';
        state.animTimer = 0;
    }

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = GW;
    canvas.height = GH;
    ctx.imageSmoothingEnabled = false;

    function safeParseStorage(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    const storedBest = safeParseStorage("fb_best");
    const storedCoins = safeParseStorage("fb_coins");
    const storedSkin = safeParseStorage("fb_skin");
    const storedUnlocked = safeParseStorage("fb_unlocked");
    const storedStory = safeParseStorage("fb_story_prog");
    const storedGhost = safeParseStorage("fb_ghost");
    const storedPlayer = safeParseStorage("fb_player");

    if (storedBest !== null) state.bestScore = storedBest;
    if (storedCoins !== null) state.totalCoins = storedCoins;
    if (storedSkin !== null) state.currentSkin = storedSkin;
    if (storedUnlocked !== null) state.unlockedSkins = storedUnlocked;
    if (storedStory !== null) state.storyProgress = storedStory;
    if (storedPlayer !== null) {
        state.playerName = storedPlayer;
    } else {
        state.needsNamePrompt = true;
        setTimeout(() => {
            if (state.needsNamePrompt) promptPlayerName();
        }, 100);
    }
    if (storedGhost) {
        const ghostData = storedGhost;
        if (ghostData && Array.isArray(ghostData.positions) && Array.isArray(ghostData.pipeSpawns)) {
            state.ghost.available = ghostData.positions.length > 0;
            state.ghost.positions = ghostData.positions;
            state.ghost.pipeSpawns = ghostData.pipeSpawns;
            state.ghost.speedFrames = Array.isArray(ghostData.speedFrames) ? ghostData.speedFrames : [];
            state.ghost.skinId = Number.isInteger(ghostData.skinId) ? ghostData.skinId : 0;
        }
    }
    fetchGlobalScores();

    function enableCheatCoins() {
        state.totalCoins = 999999;
        saveToStorage("fb_coins", state.totalCoins);
    }

    Object.defineProperty(window, 'cheatOn', {
        get() {
            enableCheatCoins();
            return "CHEAT ENABLED: COINS MAXED";
        }
    });

    function createParticles(x, y, type) {
        const count = type === 'score' ? 30 : 15;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * (type === 'score' ? 6 : 3) + 2; 
            state.particles.push({
                x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
                life: 1.0, maxLife: 1.0,
                color: type === 'score' ? `hsl(${Math.random() * 360}, 100%, 60%)` : `rgba(214, 160, 88, ${Math.random()})`,
                size: Math.random() * 4 + 2, drag: 0.95 
            });
        }
    }
    function adjustColor(color, amount) {
        return '#' + color.replace(/^#/, '').replace(/../g, color => ('0'+Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
    }

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function randRange(min, max) {
        return min + Math.random() * (max - min);
    }

    function randInt(min, max) {
        return Math.floor(randRange(min, max + 1));
    }

    function getBirdRotation() {
        const { bird, current } = state;
        const isPlaying = ['GAME', 'STORY_GAME', 'TUTORIAL'].includes(current);
        if (isPlaying) {
            return clamp(bird.velocity * 0.1, -Math.PI / 4, Math.PI / 3);
        }
        if (current === 'OVER' || current === 'STORY_WIN') {
            return clamp(bird.velocity * 0.12, -Math.PI / 6, Math.PI / 2);
        }
        return 0;
    }

    function getButtonFontSize(text, maxWidth) {
        let size = 14;
        while (size > 8) {
            ctx.font = `${size}px 'Press Start 2P'`;
            if (ctx.measureText(text).width <= maxWidth) break;
            size -= 1;
        }
        return size;
    }

    function drawPixelBtn(btn) {
        const { id, x, y, w, h, text, bg, image, type } = btn;
        const isActive = state.activeBtn === id;
        const isHover = state.hoverBtn === id && !isActive;
        
        let offsetY = 0;
        if ((id === 'play' || id === 'story_mode') && state.current === 'MENU' && !isActive) {
             offsetY = Math.sin(state.frames * 0.1) * 2;
        }

        // Image-based button (with fallback)
        if (type === 'image' && image) {
            const img = loadImage(image);
            if (img.complete && img.naturalWidth > 0) {
                ctx.save();
                if (isActive || isHover) {
                    ctx.globalAlpha = isActive ? 0.85 : 0.95;
                }
                ctx.drawImage(img, x, y + offsetY, w, h);
                ctx.restore();
                return;
            }
            // Fallback if image fails to load
        }

        // Pixel-based button (original)
        // Deep Shadow
        ctx.fillStyle = "#000";
        ctx.fillRect(x + 4, y + offsetY + 4, w, h);
        
        let bx = x;
        let by = y + offsetY;
        if (isActive) { bx += 2; by += 2; }

        // Border
        ctx.fillStyle = "#000";
        ctx.fillRect(bx, by, w, h);

        // Face
        let faceColor = bg;
        if (isActive) faceColor = adjustColor(bg, -30);
        else if (isHover) faceColor = adjustColor(bg, 30);
        ctx.fillStyle = faceColor;
        ctx.fillRect(bx + 2, by + 2, w - 4, h - 4);
        
        // Highlights (Top/Left)
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.fillRect(bx + 2, by + 2, w - 4, 2); 
        ctx.fillRect(bx + 2, by + 2, 2, h - 4); 
        
        // Shadows (Bot/Right)
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.fillRect(bx + 2, by + h - 4, w - 4, 2);
        ctx.fillRect(bx + w - 4, by + 2, 2, h - 4);

        // Text
        const fontSize = getButtonFontSize(text, w - 12);
        ctx.fillStyle = "#000"; // Text Shadow
        ctx.font = `${fontSize}px 'Press Start 2P'`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, bx + w / 2 + 2, by + h / 2 + 2);
        ctx.fillStyle = "#FFF";
        if (isActive) ctx.fillStyle = "#DDD";
        ctx.fillText(text, bx + w / 2, by + h / 2);
    }

    function drawCloud(x, y) {
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fillRect(x, y, 50, 12);
        ctx.fillRect(x + 10, y - 8, 30, 8);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.fillRect(x + 5, y + 2, 4, 4);
    }

    function drawBackground() {
        const { frames, current, activeStoryLevel } = state;
        
        let c1 = "#87CEEB";
        let c2 = "#E0F7FA";

        // Dynamic background for Story Mode
        if (current === 'STORY_GAME' || current === 'STORY_INTRO' || current === 'STORY_WIN') {
            const level = STORY_LEVELS[activeStoryLevel];
            c1 = level.bgStart;
            c2 = level.bgEnd;
        }

        let grad = ctx.createLinearGradient(0, 0, 0, GH);
        grad.addColorStop(0, c1);
        grad.addColorStop(1, c2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, GW, GH);
        
        drawCloud(40 + (frames * 0.2) % 350, 60);
        drawCloud(200 + (frames * 0.15) % 350, 120);
        
        // Cityscape
        ctx.fillStyle = "rgba(0,0,0,0.2)"; // Silhouette style for contrast
        for (let i = 0; i < 10; i++) {
            let h = 50 + (i % 3) * 25;
            let x = (i * 60 - (frames * 0.1)) % (10 * 60);
            if (x < -60) x += 10 * 60;
            ctx.fillRect(x, GH - 80 - h, 45, h);
            
            // Windows
            ctx.fillStyle = "rgba(255,255,255,0.3)";
            if (i % 2 === 0) {
                 ctx.fillRect(x + 5, GH - 80 - h + 10, 10, 10);
                 ctx.fillRect(x + 25, GH - 80 - h + 10, 10, 10);
            }
            ctx.fillStyle = "rgba(0,0,0,0.2)"; 
        }
    }

    function drawForeground() {
        const { fg } = state;
        ctx.fillStyle = "#D6A058"; 
        ctx.fillRect(0, GH - fg.h, GW, fg.h);
        ctx.fillStyle = "#B88640";
        const space = 25;
        const offset = fg.x % space;
        for (let i = -space; i < GW + space; i += space) {
            let dx = Math.floor(i - offset);
            ctx.fillRect(dx, GH - fg.h, 2, fg.h);
            for (let j = 0; j < fg.h; j += 15) {
                if ((Math.floor(i / space) % 2) === 0) ctx.fillRect(dx, GH - fg.h + j, space, 2);
                else ctx.fillRect(dx, GH - fg.h + j + 7, space, 2);
            }
        }
        ctx.fillStyle = "#5E3F18"; ctx.fillRect(0, GH - fg.h, GW, 4);
        ctx.fillStyle = "rgba(255,255,255,0.1)"; ctx.fillRect(0, GH - fg.h + 10, GW, 2);
    }

    function drawBird(px, py, overrideSkinId = null, opacity = 1) {
        const { bird, current, currentSkin } = state;
        let dx = px !== undefined ? px : bird.x;
        let dy = py !== undefined ? py : bird.y;
        const skinId = overrideSkinId !== null ? overrideSkinId : currentSkin;
        const skinData = SKINS[skinId];
        
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(dx, dy);
        
        // Image-based skin
        if (skinData.type === 'image') {
            let rot = 0;
            if (overrideSkinId === null) {
                rot = getBirdRotation();
            }
            ctx.rotate(rot);
            
            const img = loadImage(skinData.image);
            if (img.complete && img.naturalWidth > 0) {
                ctx.drawImage(img, -34, -34, 68, 68);
            }
        } else {
            // Sprite-based skin
            const palette = skinData.palette;
            const sprite = skinData.sprite;
            let rot = 0;
            if (overrideSkinId === null) {
                rot = getBirdRotation();
            }
            ctx.rotate(rot);
            const pSize = 1.5; 
            const off = -(16 * pSize) / 2;
            for (let r = 0; r < 16; r++) {
                for (let c = 0; c < 16; c++) {
                    let code = sprite[r][c];
                    if (code !== 0) {
                        ctx.fillStyle = palette[code];
                        ctx.fillRect(off + c * pSize, off + r * pSize, pSize, pSize);
                    }
                }
            }
        }
        
        ctx.restore();
    }

    function drawGhostBird() {
        const ghost = state.ghost;
        if (!ghost.playback) return;
        const ghostY = ghost.positions[state.runFrame];
        if (typeof ghostY !== 'number') return;
        drawBird(state.bird.x, ghostY, ghost.skinId, 0.35);
    }

    function drawPipes() {
        const { pipes, fg } = state;
        for (let p of pipes.items) {
            ctx.fillStyle = "#546E7A"; ctx.fillRect(p.x, 0, pipes.w, p.y);
            ctx.fillStyle = "#78909C"; ctx.fillRect(p.x + 4, 0, 4, p.y);
            ctx.fillStyle = "#37474F"; ctx.fillRect(p.x + pipes.w - 8, 0, 4, p.y);
            ctx.fillStyle = "#263238"; ctx.fillRect(p.x - 2, p.y - 12, pipes.w + 4, 12);
            ctx.fillStyle = "#90A4AE"; ctx.fillRect(p.x + 4, p.y - 8, 4, 4); ctx.fillRect(p.x + pipes.w - 8, p.y - 8, 4, 4);
            let botY = p.y + pipes.gap;
            let standH = GH - fg.h - botY;
            ctx.fillStyle = "#1A237E"; ctx.fillRect(p.x + 15, botY + 40, pipes.w - 30, standH);
            ctx.fillStyle = "#3949AB"; ctx.fillRect(p.x + 18, botY + 40, 4, standH);
            ctx.fillStyle = "#EEEEEE"; ctx.fillRect(p.x - 10, botY, pipes.w + 20, 40);
            ctx.strokeStyle = "#424242"; ctx.lineWidth = 2; ctx.strokeRect(p.x - 10, botY, pipes.w + 20, 40);
            ctx.strokeStyle = "#D50000"; ctx.lineWidth = 2; ctx.strokeRect(p.x + 5, botY + 10, pipes.w - 10, 20);
            ctx.fillStyle = "#D84315"; ctx.fillRect(p.x - 5, botY + 35, pipes.w + 10, 6);
            ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
            ctx.beginPath(); ctx.moveTo(p.x, botY + 41); ctx.lineTo(p.x + 5, botY + 20 + 41); ctx.lineTo(p.x + pipes.w - 5, botY + 20 + 41); ctx.lineTo(p.x + pipes.w, botY + 41); ctx.fill();
        }
    }

    function drawParticles() {
        const { particles, floatingTexts } = state;
        for (const p of particles) {
            ctx.fillStyle = p.color; ctx.globalAlpha = p.life / p.maxLife; ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.globalAlpha = 1.0;
        for (const ft of floatingTexts) {
            ctx.save(); ctx.globalAlpha = Math.max(0, ft.life / 60); ctx.fillStyle = "#FFD700"; ctx.strokeStyle = "#000";
            ctx.lineWidth = 3; ctx.font = "20px 'Press Start 2P'"; ctx.textAlign = "center";
            ctx.strokeText(ft.text, ft.x, ft.y); ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
        }
    }

    function drawScore() {
        const { current, score, bestScore, totalCoins, animTimer, activeStoryLevel } = state;
        ctx.fillStyle = "#FFF"; ctx.strokeStyle = "#000"; ctx.lineWidth = 4; ctx.textAlign = "center";
        
        if (current === 'GAME' || current === 'TUTORIAL') {
            ctx.font = "30px 'Press Start 2P'"; ctx.strokeText(score.toString(), GW / 2, 80); ctx.fillText(score.toString(), GW / 2, 80);
        } else if (current === 'STORY_GAME') {
            const level = STORY_LEVELS[activeStoryLevel];
            const boss = state.storyBoss;
            const timeLeft = Math.max(0, level.surviveSeconds - Math.floor(boss.survivalFrames / 60));
            ctx.font = "14px 'Press Start 2P'";
            const txt = `PERFECT ${boss.perfects}/${level.perfectTarget}`;
            const timer = `SURVIVE ${timeLeft}s`;
            ctx.strokeText(txt, GW / 2, 70); ctx.fillText(txt, GW / 2, 70);
            ctx.strokeText(timer, GW / 2, 92); ctx.fillText(timer, GW / 2, 92);
        } else if (current === 'OVER') {
            ctx.fillStyle = "rgba(0,0,0,0.7)"; ctx.fillRect(0, 0, GW, GH);
            let t = Math.min(1, animTimer / 30);
            let ease = 1 - Math.pow(1 - t, 3);
            let currentY = (GH + 200) + (140 - (GH + 200)) * ease;
            ctx.fillStyle = "#E0E0E0"; ctx.fillRect(40, currentY, 240, 180);
            ctx.lineWidth = 4; ctx.strokeStyle = "#FFF"; ctx.beginPath(); ctx.moveTo(40, currentY + 180); ctx.lineTo(40, currentY); ctx.lineTo(280, currentY); ctx.stroke();
            ctx.strokeStyle = "#555"; ctx.beginPath(); ctx.moveTo(280, currentY); ctx.lineTo(280, currentY + 180); ctx.lineTo(40, currentY + 180); ctx.stroke();
            ctx.fillStyle = "#D32F2F"; ctx.font = "18px 'Press Start 2P'"; ctx.fillText("GAME OVER", GW / 2, currentY + 40);
            ctx.fillStyle = "#333"; ctx.font = "10px 'Press Start 2P'"; ctx.textAlign = "left";
            ctx.fillText(`SCORE:`, 70, currentY + 80); ctx.fillText(`BEST:`, 70, currentY + 110); ctx.fillText(`COINS:`, 70, currentY + 140);
            ctx.textAlign = "right"; ctx.fillText(`${score}`, 250, currentY + 80); ctx.fillText(`${bestScore}`, 250, currentY + 110);
            ctx.fillStyle = "#F57F17"; ctx.fillText(`${totalCoins}`, 250, currentY + 140);
            if (t > 0.8) {
                 const btn = { ...UI.over.btnOk, y: currentY + 190 };
                 drawPixelBtn(btn);
                 UI.over.btnOk.y = btn.y;
            }
        }
    }

    function drawMenu() {
        const { totalCoins } = state;
        ctx.strokeStyle = "#FFF"; ctx.lineWidth = 5; ctx.font = "28px 'Press Start 2P'"; ctx.textAlign = "center";
        ctx.fillStyle = "#FF5722"; ctx.strokeText("FLAPPY", GW / 2, 70); ctx.fillText("FLAPPY", GW / 2, 70);
        ctx.strokeText("BASKET", GW / 2, 105); ctx.fillText("BASKET", GW / 2, 105);
        ctx.fillStyle = "#FBC02D"; ctx.font = "10px 'Press Start 2P'"; ctx.fillText(`TOTAL COINS: ${totalCoins}`, GW / 2, 135);
        if (state.globalScores.topScore !== null) {
            ctx.fillStyle = "#80DEEA";
            ctx.fillText(`GLOBAL BEST: ${state.globalScores.topScore}`, GW / 2, 150);
        }
        drawPixelBtn(UI.menu.btnPlay); 
        drawPixelBtn(UI.menu.btnStory); 
        drawPixelBtn(UI.menu.btnTutorial);
        drawPixelBtn(UI.menu.btnShop); 
        drawPixelBtn(UI.menu.btnDev);
        drawPixelBtn(UI.menu.btnGlobal);
        drawBird(GW / 2, 175);
    }

    function drawShop() {
        ctx.fillStyle = "#263238"; ctx.fillRect(0,0,GW,GH);
        ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center"; ctx.font = "20px 'Press Start 2P'"; ctx.fillText("SHOP", GW/2, 65);
        ctx.font = "10px 'Press Start 2P'"; ctx.fillStyle = "#FBC02D"; ctx.fillText(`COINS: ${state.totalCoins}`, GW/2, 85);
        drawPixelBtn(UI.shop.btnBack);
        const startX = 40, startY = 100, gap = 20, size = 110;
        SKINS.forEach((skin, i) => {
            const col = i % 2; const row = Math.floor(i / 2);
            const x = startX + col * (size + gap); const y = startY + row * (size + gap);
            const isUnlocked = state.unlockedSkins.includes(skin.id); const isSelected = state.currentSkin === skin.id; const isHover = state.hoverBtn === `skin_${skin.id}`;
            let bgCol = isSelected ? "#4CAF50" : (isUnlocked ? "#546E7A" : "#37474F");
            if (isHover) bgCol = adjustColor(bgCol, 30);
            ctx.fillStyle = bgCol; ctx.fillRect(x, y, size, size);
            ctx.strokeStyle = isSelected ? "#FFF" : "#000"; ctx.lineWidth = 2; ctx.strokeRect(x, y, size, size);
            drawBird(x + size/2, y + 40, skin.id);
            ctx.fillStyle = "#FFF"; ctx.font = "8px 'Press Start 2P'"; ctx.fillText(skin.name, x + size/2, y + 70);
            if (isSelected) { ctx.fillStyle = "#CCFF90"; ctx.fillText("EQUIPPED", x + size/2, y + 90); } 
            else if (isUnlocked) { ctx.fillStyle = "#FFF"; ctx.fillText("SELECT", x + size/2, y + 90); } 
            else { const canAfford = state.totalCoins >= skin.price; ctx.fillStyle = canAfford ? "#FFEB3B" : "#EF5350"; ctx.fillText(`${skin.price} C`, x + size/2, y + 90); }
            if (!state.shopButtons) state.shopButtons = [];
            state.shopButtons[i] = { x, y, w: size, h: size, skinId: skin.id, id: `skin_${skin.id}` };
        });
    }

    function drawStoryMap() {
        ctx.fillStyle = "#212121"; ctx.fillRect(0,0,GW,GH);
        ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center"; ctx.font = "20px 'Press Start 2P'"; ctx.fillText("CAMPAIGN", GW/2, 65);
        drawPixelBtn(UI.storyMap.btnBack);
        
        const startY = 120;
        const h = 50;
        const gap = 15;
        
        if (!state.storyLevelsBtns) state.storyLevelsBtns = [];
        
        STORY_LEVELS.forEach((level, i) => {
            const y = startY + i * (h + gap);
            const isUnlocked = i <= state.storyProgress;
            const isCompleted = i < state.storyProgress;
            
            // Draw Level Box
            ctx.fillStyle = isUnlocked ? (isCompleted ? "#43A047" : "#FFB74D") : "#424242";
            if (state.hoverBtn === `story_lvl_${i}` && isUnlocked) ctx.fillStyle = adjustColor(ctx.fillStyle, 30);
            
            ctx.fillRect(40, y, 240, h);
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#000";
            ctx.strokeRect(40, y, 240, h);
            
            // Text
            ctx.fillStyle = isUnlocked ? "#FFF" : "#9E9E9E";
            ctx.font = "12px 'Press Start 2P'";
            ctx.textAlign = "left";
            ctx.fillText(`${i+1}. ${level.name}`, 55, y + 30);
            
            if (!isUnlocked) {
                ctx.fillText("LOCKED", 200, y + 30);
            } else if (isCompleted) {
                 ctx.fillStyle = "#C8E6C9";
                 ctx.font = "10px 'Press Start 2P'";
                 ctx.fillText("DONE", 220, y + 30);
            }

            state.storyLevelsBtns[i] = { x: 40, y, w: 240, h, id: `story_lvl_${i}`, index: i, locked: !isUnlocked };
        });
    }

    function drawStoryIntro() {
        drawBackground(); // Draw theme bg
        // Dim
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, GW, GH);
        
        // RPG Text Box
        const bx = 20, by = 60, bw = 280, bh = 300;
        ctx.fillStyle = "#37474F";
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = "#FFF";
        ctx.lineWidth = 4;
        ctx.strokeRect(bx, by, bw, bh);

        const level = STORY_LEVELS[state.activeStoryLevel];
        
        ctx.fillStyle = "#FFF";
        ctx.textAlign = "center";
        ctx.font = "18px 'Press Start 2P'";
        ctx.fillText(level.name, GW/2, by + 40);
        
        ctx.strokeStyle = "#4DB6AC";
        ctx.beginPath();
        ctx.moveTo(bx + 40, by + 55);
        ctx.lineTo(bx + bw - 40, by + 55);
        ctx.stroke();

        ctx.font = "10px 'Press Start 2P'";
        ctx.fillStyle = "#ECEFF1";
        
        let ty = by + 90;
        level.intro.forEach(line => {
            ctx.fillText(line, GW/2, ty);
            ty += 20;
        });

        drawPixelBtn(UI.storyIntro.btnGo);
    }

    function drawStoryWin() {
        drawBackground();
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, GW, GH);

        const by = 120;
        
        ctx.fillStyle = "#4CAF50";
        ctx.textAlign = "center";
        ctx.font = "20px 'Press Start 2P'";
        ctx.fillText("BOSS DEFEATED!", GW/2, by);

        ctx.fillStyle = "#FFF";
        ctx.font = "10px 'Press Start 2P'";
        const level = STORY_LEVELS[state.activeStoryLevel];
        const seconds = Math.floor(state.storyBoss.survivalFrames / 60);
        ctx.fillText(`Survived: ${seconds}s`, GW/2, by + 40);
        ctx.fillText(`Perfects: ${state.storyBoss.perfects}/${level.perfectTarget}`, GW/2, by + 60);
        
        ctx.fillStyle = "#FFEB3B";
        ctx.fillText("THE ARENA YIELDS", GW/2, by + 100);

        drawBird(GW/2, by + 150);
        drawPixelBtn(UI.storyWin.btnNext);
    }

    function drawTutorial() {
        drawBackground();
        drawPipes();
        drawForeground();
        drawParticles();
        drawBird();
        drawScore();
        drawPixelBtn(UI.tutorial.btnBack);

        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(TUTORIAL_PANEL.x, TUTORIAL_PANEL.y, TUTORIAL_PANEL.w, TUTORIAL_PANEL.h);
        ctx.strokeStyle = "#FFF";
        ctx.lineWidth = 3;
        ctx.strokeRect(TUTORIAL_PANEL.x, TUTORIAL_PANEL.y, TUTORIAL_PANEL.w, TUTORIAL_PANEL.h);

        const step = TUTORIAL_STEPS[Math.min(state.tutorialStep, TUTORIAL_STEPS.length - 1)];
        ctx.textAlign = "center";
        ctx.fillStyle = "#FFF";
        ctx.font = "12px 'Press Start 2P'";
        ctx.fillText(step.title, GW / 2, 90);
        ctx.font = "10px 'Press Start 2P'";
        ctx.fillText(step.lines[0], GW / 2, 115);
        ctx.fillText(step.lines[1], GW / 2, 140);
    }

    function drawDevlog() {
        ctx.fillStyle = "#263238"; ctx.fillRect(0,0,GW,GH);
        ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center"; ctx.font = "20px 'Press Start 2P'"; ctx.fillText("DEVLOG", GW/2, 50);
        drawPixelBtn(UI.dev.btnBack);
        ctx.textAlign = "left"; ctx.font = "8px 'Press Start 2P'"; ctx.fillStyle = "#FFF";
        let startY = 100;
        CHANGELOG.forEach((log, i) => { ctx.fillText(log, 20, startY + (i * 20)); });
    }

    function drawGlobalScores() {
        ctx.fillStyle = "#1B2631"; ctx.fillRect(0,0,GW,GH);
        ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center"; ctx.font = "20px 'Press Start 2P'"; ctx.fillText("LEADERBOARD", GW/2, 50);
        drawPixelBtn(UI.global.btnBack);

        ctx.font = "10px 'Press Start 2P'";
        ctx.fillStyle = "#B2EBF2";
        ctx.fillText(`PLAYER: ${state.playerName}`, GW / 2, 80);
        ctx.fillStyle = "#CFD8DC";
        const playerBest = state.bestScore > 0 ? state.bestScore : "-";
        const playerRank = state.globalScores.playerRank ? `#${state.globalScores.playerRank}` : "UNRANKED";
        ctx.fillText(`YOUR BEST: ${playerBest}`, GW / 2, 100);
        ctx.fillText(`YOUR RANK: ${playerRank}`, GW / 2, 120);

        const { status, entries } = state.globalScores;
        ctx.textAlign = "left";
        if (status === 'loading') {
            ctx.fillStyle = "#FFCA28";
            ctx.fillText("LOADING...", 30, 150);
        } else if (status === 'error') {
            ctx.fillStyle = "#EF5350";
            ctx.fillText("COULD NOT LOAD.", 30, 150);
        } else if (entries.length === 0) {
            ctx.fillStyle = "#CFD8DC";
            ctx.fillText("NO SCORES YET.", 30, 150);
        } else {
            ctx.fillStyle = "#90CAF9";
            ctx.font = "9px 'Press Start 2P'";
            ctx.fillText("RANK", 30, 150);
            ctx.fillText("NAME", 90, 150);
            ctx.textAlign = "right";
            ctx.fillText("SCORE", 290, 150);
            ctx.textAlign = "left";
            ctx.font = "10px 'Press Start 2P'";
            const startIndex = state.globalScores.page * state.globalScores.pageSize;
            const pageEntries = entries.slice(startIndex, startIndex + state.globalScores.pageSize);
            const startY = 170;
            pageEntries.forEach((entry, i) => {
                const rank = `${startIndex + i + 1}.`;
                const y = startY + i * 20;
                ctx.fillStyle = "#FFF";
                ctx.fillText(rank, 30, y);
                ctx.fillStyle = "#B3E5FC";
                ctx.fillText(entry.name, 90, y);
                ctx.fillStyle = "#FBC02D";
                ctx.textAlign = "right";
                ctx.fillText(entry.score.toString(), 290, y);
                ctx.textAlign = "left";
            });
            ctx.textAlign = "center";
            ctx.fillStyle = "#CFD8DC";
            ctx.font = "8px 'Press Start 2P'";
            ctx.fillText(`PAGE ${state.globalScores.page + 1} / ${state.globalScores.totalPages}`, GW / 2, 332);
        }

        const prevActive = state.globalScores.page > 0;
        const nextActive = state.globalScores.page < state.globalScores.totalPages - 1;
        const prevBtn = { ...UI.global.btnPrev, bg: prevActive ? UI.global.btnPrev.bg : "#2C3E50" };
        const nextBtn = { ...UI.global.btnNext, bg: nextActive ? UI.global.btnNext.bg : "#2C3E50" };
        drawPixelBtn(prevBtn);
        drawPixelBtn(nextBtn);
        drawPixelBtn(UI.global.btnName);
        drawPixelBtn(UI.global.btnRefresh);

        ctx.textAlign = "center";
        if (state.globalScores.submitting) {
            ctx.fillStyle = "#FFCA28";
            ctx.fillText("SENDING NEW BEST...", GW / 2, GH - 30);
        } else if (state.globalScores.submitStatus === 'success') {
            ctx.fillStyle = "#81C784";
            ctx.fillText("NEW BEST SUBMITTED!", GW / 2, GH - 30);
        } else if (state.globalScores.submitStatus === 'error') {
            ctx.fillStyle = "#EF5350";
            ctx.fillText("SUBMIT FAILED.", GW / 2, GH - 30);
        } else {
            ctx.fillStyle = "#90A4AE";
            ctx.fillText("NEW BESTS SEND AUTOMATICALLY.", GW / 2, GH - 30);
        }
    }

    function spawnPipeAt(y, recordSpawn) {
        state.pipes.items.push({ x: GW, y, passed: false });
        if (recordSpawn) {
            state.recording.pipeSpawns.push({ frame: state.runFrame, y });
        }
    }

    function updateArcadePipeSpawns() {
        const { pipes, fg, ghost, recording } = state;
        const hasGhostSpawns = ghost.playback && ghost.pipeSpawns.length > 0;

        if (hasGhostSpawns) {
            while (ghost.pipeIndex < ghost.pipeSpawns.length &&
                ghost.pipeSpawns[ghost.pipeIndex].frame <= state.runFrame) {
                const ghostSpawn = ghost.pipeSpawns[ghost.pipeIndex];
                spawnPipeAt(ghostSpawn.y, recording.active);
                ghost.pipeIndex++;
            }
            if (ghost.pipeIndex >= ghost.pipeSpawns.length) {
                ghost.playback = false;
                pipes.timer = 0;
            }
        }

        if (!ghost.playback) {
            pipes.timer += state.gameSpeed; 
            if (pipes.timer >= 200) {
                pipes.timer = 0; 
                const spawnY = Math.floor(Math.random() * (GH - fg.h - 220)) + 50;
                spawnPipeAt(spawnY, recording.active);
            }
        }
    }

    function spawnStoryPipe() {
        const { fg } = state;
        const level = STORY_LEVELS[state.activeStoryLevel];
        const baseY = Math.floor(Math.random() * (GH - fg.h - 220)) + 50;
        const driftAmp = randRange(level.hoopDriftAmp[0], level.hoopDriftAmp[1]);
        const driftSpeed = randRange(level.hoopDriftSpeed[0], level.hoopDriftSpeed[1]);
        const driftPhase = Math.random() * Math.PI * 2;
        const prev = state.pipes.items[state.pipes.items.length - 1];
        const prevFake = prev && prev.fake;
        const fake = !prevFake && (Math.random() < level.fakeChance);
        state.pipes.items.push({
            x: GW,
            y: baseY,
            baseY,
            driftAmp,
            driftSpeed,
            driftPhase,
            fake
        });
    }

    function checkStoryWin() {
        const level = STORY_LEVELS[state.activeStoryLevel];
        const boss = state.storyBoss;
        const surviveWin = boss.survivalFrames >= level.surviveSeconds * 60; // No hidden assist
        if (boss.perfects >= level.perfectTarget || surviveWin) {
            state.current = 'STORY_WIN';
            playSound('win');
            if (state.activeStoryLevel === state.storyProgress && state.storyProgress < STORY_LEVELS.length - 1) {
                state.storyProgress++;
                localStorage.setItem("fb_story_prog", JSON.stringify(state.storyProgress));
            }
        }
    }

    function update() {
        if (state.shake > 0) state.shake--;
        if (state.flash > 0) state.flash -= 0.1;
        if (state.current === 'OVER' || state.current === 'STORY_WIN') state.animTimer++;
        if (['GAME', 'GET_READY', 'STORY_GAME', 'TUTORIAL'].includes(state.current)) state.fg.x += 2; 
        
        // Speed logic
        if (state.current === 'GAME') {
            const ghostSpeed = state.ghost.playback ? state.ghost.speedFrames[state.runFrame] : null;
            if (typeof ghostSpeed === 'number') {
                state.gameSpeed = ghostSpeed;
            } else {
                const speedInc = (state.score / 50) * 0.5; 
                state.gameSpeed = Math.min(3.5, 2 + speedInc); 
            }
            state.pipes.dx = state.gameSpeed;
            state.pipes.gap = 120;
        } else if (state.current === 'STORY_GAME') {
            const level = STORY_LEVELS[state.activeStoryLevel];
            const boss = state.storyBoss;
            state.gameSpeed = 2;
            state.pipes.dx = state.gameSpeed;
            boss.gapPulsePhase += level.gapPulseSpeed;
            const pulsedGap = level.gapBase + Math.sin(boss.gapPulsePhase) * level.gapPulseAmp;
            state.pipes.gap = clamp(pulsedGap, 95, 180);
            if (state.score >= boss.nextGravityScore) {
                state.bird.gravity = randRange(level.gravityRange[0], level.gravityRange[1]);
                boss.nextGravityScore += randInt(level.gravityShiftMinScore, level.gravityShiftMaxScore);
            }
        } else if (state.current === 'TUTORIAL') {
            state.gameSpeed = 1.4;
            state.pipes.dx = state.gameSpeed;
            state.pipes.gap = 160;
        } else {
            state.gameSpeed = 2; state.pipes.dx = 2;
            state.pipes.gap = 120;
        }

        // Particles
        for (let i = 0; i < state.particles.length; i++) {
            const p = state.particles[i];
            p.x += p.vx; p.y += p.vy; p.vx *= p.drag; p.vy += 0.2; p.life -= 0.015;
            if (p.life <= 0) { state.particles.splice(i, 1); i--; }
        }
        // Floating Text
        for (let i = 0; i < state.floatingTexts.length; i++) {
            const ft = state.floatingTexts[i]; ft.y -= 1; ft.life -= 1;
            if (ft.life <= 0) { state.floatingTexts.splice(i, 1); i--; }
        }

        const isPlaying = state.current === 'GAME' || state.current === 'STORY_GAME' || state.current === 'TUTORIAL';

        if (state.current === 'GET_READY' || state.current === 'STORY_INTRO') {
            state.bird.y = 150 + Math.sin(state.frames * 0.08) * 20; state.bird.velocity = 0;
        } else if (isPlaying) {
            const { bird, fg } = state;
            bird.velocity += bird.gravity; bird.y += bird.velocity;
            if (bird.y + bird.radius >= GH - fg.h) {
                bird.y = GH - fg.h - bird.radius;
                playSound('die'); state.shake = 10; createParticles(bird.x, bird.y + bird.radius, 'dust');
                if (state.current === 'TUTORIAL') {
                    resetTutorial();
                } else if (state.current === 'GAME') {
                    endArcadeGame();
                } else {
                    state.current = 'OVER'; state.animTimer = 0; 
                }
            }
            if (bird.y < 0) bird.velocity = 0.5;
        }

        if (isPlaying) {
            const { pipes, bird, fg } = state;
            if (state.current === 'GAME') {
                updateArcadePipeSpawns();
            } else if (state.current === 'STORY_GAME') {
                pipes.timer += state.gameSpeed; 
                if (pipes.timer >= 200) {
                    pipes.timer = 0; 
                    spawnStoryPipe();
                }
                state.storyBoss.survivalFrames++;
                checkStoryWin();
            } else {
                pipes.timer += state.gameSpeed; 
                if (pipes.timer >= 200) {
                    pipes.timer = 0; 
                    spawnPipeAt(Math.floor(Math.random() * (GH - fg.h - 220)) + 50, false);
                }
            }
            for (let i = 0; i < pipes.items.length; i++) {
                let p = pipes.items[i];
                if (state.current === 'STORY_GAME' && typeof p.baseY === 'number') {
                    const driftY = Math.sin(state.frames * p.driftSpeed + p.driftPhase) * p.driftAmp;
                    p.y = clamp(p.baseY + driftY, 40, GH - fg.h - 180);
                }
                p.x -= pipes.dx;
                const hit = 9; // feel-good hitbox half-size (tweak 9..11)
                let bx = bird.x - hit;
                let by = bird.y - hit;
                let bw = hit * 2;
                let bh = hit * 2;
                if (bx + bw > p.x && bx < p.x + pipes.w) {
                    const isFakeGap = state.current === 'STORY_GAME' && p.fake;
                    const hitGap = by < p.y || by + bh > p.y + pipes.gap;
                    const inGap = (by >= p.y && (by + bh) <= (p.y + pipes.gap));
                    const fakeKills = isFakeGap && inGap; // only kills if you try the "gap"
                    if (fakeKills || hitGap) {
                        playSound('die'); state.shake = 10;
                        if (state.current === 'TUTORIAL') {
                            resetTutorial();
                        } else {
                            if (state.current === 'GAME') {
                                endArcadeGame();
                            } else {
                                state.current = 'OVER'; state.animTimer = 0;
                            }
                        }
                    }
                }
                if (p.x + pipes.w < bird.x && !p.passed) {
                    state.score++; 
                    if (state.current === 'GAME') {
                        state.totalCoins++; 
                        saveToStorage("fb_coins", state.totalCoins);
                        updateBestScore(state.score);
                    }
                    
                    p.passed = true;
                    playSound('score'); state.flash = 1.0;
                    createParticles(p.x + pipes.w / 2, p.y + pipes.gap / 2, 'score');
                    state.floatingTexts.push({ x: bird.x, y: bird.y - 20, text: "+1", life: 60 });

                    // STORY WIN CONDITION
                    if (state.current === 'STORY_GAME') {
                        if (!p.fake) {
                            const level = STORY_LEVELS[state.activeStoryLevel];
                            const gapCenter = p.y + pipes.gap / 2;
                            if (Math.abs(state.bird.y - gapCenter) <= 14) {
                                state.storyBoss.perfects++;
                                state.floatingTexts.push({ x: bird.x, y: bird.y - 40, text: "PERFECT", life: 60 });
                                createParticles(bird.x, bird.y, 'score');
                            }
                        }
                        checkStoryWin();
                    } else if (state.current === 'TUTORIAL') {
                        if (state.score >= 1) state.tutorialStep = Math.max(state.tutorialStep, 2);
                    }
                }
                if (p.x + pipes.w < -20) { pipes.items.shift(); i--; }
            }
        } else if (state.current === 'OVER' || state.current === 'STORY_WIN') {
            if (state.bird.y < GH - state.fg.h - state.bird.radius) {
                state.bird.velocity += state.bird.gravity; state.bird.y += state.bird.velocity;
            }
        }

        if (state.current === 'GAME') {
            if (state.recording.active) {
                state.recording.positions.push(state.bird.y);
                state.recording.speedFrames.push(state.gameSpeed);
            }
            state.runFrame++;
        }

        if (state.current === 'TUTORIAL') {
            state.tutorialTimer++;
            if (state.tutorialTimer > 180 && state.tutorialStep === 0) {
                state.tutorialStep = 1;
            }
        }
    }

    function render() {
        const { current, shake, flash } = state;
        ctx.save();
        if (shake > 0) {
            const dx = (Math.random() - 0.5) * shake * 2; const dy = (Math.random() - 0.5) * shake * 2; ctx.translate(dx, dy);
        }
        
        if (current === 'SHOP') drawShop();
        else if (current === 'DEVLOG') drawDevlog();
        else if (current === 'GLOBAL') drawGlobalScores();
        else if (current === 'STORY_MAP') drawStoryMap();
        else if (current === 'TUTORIAL') drawTutorial();
        else {
            drawBackground(); 
            if (['GAME', 'OVER', 'STORY_GAME', 'STORY_WIN'].includes(current)) drawPipes();
            
            // Only draw FG if not in full menu screens
            if (current !== 'STORY_INTRO') drawForeground();
            
            drawParticles();
            
            if (current === 'MENU') drawMenu();
            else if (current === 'GET_READY') {
                drawBird(); ctx.fillStyle = "#FFF"; ctx.textAlign = "center"; ctx.font = "20px 'Press Start 2P'";
                ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillText("GET READY", GW / 2 + 2, 262);
                ctx.fillStyle = "#FFF"; ctx.fillText("GET READY", GW / 2, 260);
            } else if (current === 'STORY_INTRO') {
                drawStoryIntro();
            } else if (current === 'STORY_WIN') {
                drawStoryWin();
            } else if (current === 'GAME' || current === 'OVER' || current === 'STORY_GAME') {
                if (current === 'GAME') drawGhostBird();
                drawBird(); drawScore();
            }
        }
        if (flash > 0) { ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(flash * 0.3, 0.3)})`; ctx.fillRect(0, 0, GW, GH); }
        ctx.restore();
    }

    function loop() {
        update(); render(); state.frames++; requestAnimationFrame(loop);
    }

    function handleInput(e) {
        initAudio();
        const rect = canvas.getBoundingClientRect();
        const scaleX = GW / canvas.clientWidth;
        const scaleY = GH / canvas.clientHeight;
        
        const getPos = (evt) => {
            let cx = 0, cy = 0;
            if (evt.changedTouches && evt.changedTouches.length > 0) {
                cx = evt.changedTouches[0].clientX; cy = evt.changedTouches[0].clientY;
            } else if (evt.touches && evt.touches.length > 0) {
                cx = evt.touches[0].clientX; cy = evt.touches[0].clientY;
            } else {
                cx = evt.clientX; cy = evt.clientY;
            }
            return {
                x: (cx - rect.left - (canvas.clientLeft || 0)) * scaleX,
                y: (cy - rect.top - (canvas.clientTop || 0)) * scaleY
            };
        };

        const inBtn = (p, b) => {
            return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
        };
        
        if (e.type === 'mousemove') {
            const p = getPos(e); let hover = null;
            if (state.current === 'MENU') {
                if (inBtn(p, UI.menu.btnPlay)) hover = UI.menu.btnPlay.id;
                else if (inBtn(p, UI.menu.btnStory)) hover = UI.menu.btnStory.id;
                else if (inBtn(p, UI.menu.btnTutorial)) hover = UI.menu.btnTutorial.id;
                else if (inBtn(p, UI.menu.btnShop)) hover = UI.menu.btnShop.id;
                else if (inBtn(p, UI.menu.btnDev)) hover = UI.menu.btnDev.id;
                else if (inBtn(p, UI.menu.btnGlobal)) hover = UI.menu.btnGlobal.id;
            } else if (state.current === 'OVER') {
                 if (state.animTimer > 30 && inBtn(p, UI.over.btnOk)) hover = UI.over.btnOk.id;
            } else if (state.current === 'SHOP') {
                if (inBtn(p, UI.shop.btnBack)) hover = UI.shop.btnBack.id;
                else if (state.shopButtons) { for(let btn of state.shopButtons) if (inBtn(p, btn)) hover = btn.id; }
            } else if (state.current === 'DEVLOG') {
                if (inBtn(p, UI.dev.btnBack)) hover = UI.dev.btnBack.id;
            } else if (state.current === 'GLOBAL') {
                if (inBtn(p, UI.global.btnBack)) hover = UI.global.btnBack.id;
                else if (inBtn(p, UI.global.btnName)) hover = UI.global.btnName.id;
                else if (inBtn(p, UI.global.btnRefresh)) hover = UI.global.btnRefresh.id;
                else if (inBtn(p, UI.global.btnPrev)) hover = UI.global.btnPrev.id;
                else if (inBtn(p, UI.global.btnNext)) hover = UI.global.btnNext.id;
            } else if (state.current === 'TUTORIAL') {
                if (inBtn(p, UI.tutorial.btnBack)) hover = UI.tutorial.btnBack.id;
            } else if (state.current === 'STORY_MAP') {
                if (inBtn(p, UI.storyMap.btnBack)) hover = UI.storyMap.btnBack.id;
                else if (state.storyLevelsBtns) { for(let btn of state.storyLevelsBtns) if (inBtn(p, btn) && !btn.locked) hover = btn.id; }
            } else if (state.current === 'STORY_INTRO') {
                if (inBtn(p, UI.storyIntro.btnGo)) hover = UI.storyIntro.btnGo.id;
            } else if (state.current === 'STORY_WIN') {
                if (inBtn(p, UI.storyWin.btnNext)) hover = UI.storyWin.btnNext.id;
            }
            state.hoverBtn = hover; document.body.style.cursor = hover ? 'pointer' : 'default';
            return;
        }

        if (e.type === 'keydown') {
            if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
            e.preventDefault();
            if (state.current === 'GAME' || state.current === 'GET_READY' || state.current === 'STORY_GAME' || state.current === 'TUTORIAL') {
                if (state.current === 'GET_READY') { startArcadeRun(); }
                else if ((state.current === 'GAME' || state.current === 'STORY_GAME' || state.current === 'TUTORIAL') && state.bird.y > 0) {
                    state.bird.velocity = -state.bird.jump; playSound('jump');
                    if (state.current === 'TUTORIAL') state.tutorialStep = Math.max(state.tutorialStep, 1);
                }
            }
            return;
        }

        if (e.type === 'mousedown' || e.type === 'touchstart') {
            if (e.type === 'touchstart') e.preventDefault();
            const p = getPos(e);
            
            if (state.current === 'MENU') {
                if (inBtn(p, UI.menu.btnPlay)) { state.activeBtn = UI.menu.btnPlay.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnStory)) { state.activeBtn = UI.menu.btnStory.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnTutorial)) { state.activeBtn = UI.menu.btnTutorial.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnShop)) { state.activeBtn = UI.menu.btnShop.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnDev)) { state.activeBtn = UI.menu.btnDev.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnGlobal)) { state.activeBtn = UI.menu.btnGlobal.id; playSound('click'); return; }
            } else if (state.current === 'OVER') {
                if (inBtn(p, UI.over.btnOk)) { state.activeBtn = UI.over.btnOk.id; playSound('click'); return; }
            } else if (state.current === 'SHOP') {
                if (inBtn(p, UI.shop.btnBack)) { state.activeBtn = UI.shop.btnBack.id; playSound('click'); return; }
                if (state.shopButtons) {
                    state.shopButtons.forEach(btn => {
                        if (inBtn(p, btn)) {
                            const skin = SKINS.find(s => s.id === btn.skinId);
                            if (state.unlockedSkins.includes(skin.id)) {
                                state.currentSkin = skin.id; localStorage.setItem("fb_skin", skin.id); playSound('click');
                            } else {
                                if (state.totalCoins >= skin.price) {
                                    state.totalCoins -= skin.price; state.unlockedSkins.push(skin.id);
                                    state.currentSkin = skin.id; localStorage.setItem("fb_coins", state.totalCoins);
                                    localStorage.setItem("fb_unlocked", JSON.stringify(state.unlockedSkins)); localStorage.setItem("fb_skin", skin.id);
                                    playSound('buy'); createParticles(btn.x + btn.w/2, btn.y + btn.h/2, 'score');
                                }
                            }
                        }
                    });
                }
            } else if (state.current === 'DEVLOG') {
                if (inBtn(p, UI.dev.btnBack)) { state.activeBtn = UI.dev.btnBack.id; playSound('click'); return; }
            } else if (state.current === 'GLOBAL') {
                if (inBtn(p, UI.global.btnBack)) { state.activeBtn = UI.global.btnBack.id; playSound('click'); return; }
                if (inBtn(p, UI.global.btnName)) { state.activeBtn = UI.global.btnName.id; playSound('click'); return; }
                if (inBtn(p, UI.global.btnRefresh)) { state.activeBtn = UI.global.btnRefresh.id; playSound('click'); return; }
                if (inBtn(p, UI.global.btnPrev)) { state.activeBtn = UI.global.btnPrev.id; playSound('click'); return; }
                if (inBtn(p, UI.global.btnNext)) { state.activeBtn = UI.global.btnNext.id; playSound('click'); return; }
            } else if (state.current === 'TUTORIAL') {
                if (inBtn(p, UI.tutorial.btnBack)) { state.activeBtn = UI.tutorial.btnBack.id; playSound('click'); return; }
            } else if (state.current === 'STORY_MAP') {
                if (inBtn(p, UI.storyMap.btnBack)) { state.activeBtn = UI.storyMap.btnBack.id; playSound('click'); return; }
                if (state.storyLevelsBtns) {
                    state.storyLevelsBtns.forEach(btn => {
                        if (inBtn(p, btn) && !btn.locked) {
                             state.activeStoryLevel = btn.index;
                             state.current = 'STORY_INTRO';
                             playSound('click');
                        }
                    });
                }
            } else if (state.current === 'STORY_INTRO') {
                if (inBtn(p, UI.storyIntro.btnGo)) { state.activeBtn = UI.storyIntro.btnGo.id; playSound('click'); return; }
            } else if (state.current === 'STORY_WIN') {
                if (inBtn(p, UI.storyWin.btnNext)) { state.activeBtn = UI.storyWin.btnNext.id; playSound('click'); return; }
            }

            if (state.current === 'GET_READY') { startArcadeRun(); }
            else if ((state.current === 'GAME' || state.current === 'STORY_GAME' || state.current === 'TUTORIAL') && state.bird.y > 0) {
                state.bird.velocity = -state.bird.jump; playSound('jump');
                if (state.current === 'TUTORIAL') state.tutorialStep = Math.max(state.tutorialStep, 1);
            }
        }

        if (e.type === 'mouseup' || e.type === 'touchend') {
            if (state.activeBtn) {
                // RESET AND START ARCADE
                if (state.activeBtn === 'play' && state.current === 'MENU') {
                    startArcadeGame();
                } 
                else if (state.activeBtn === 'story_mode' && state.current === 'MENU') { state.current = 'STORY_MAP'; }
                else if (state.activeBtn === 'tutorial' && state.current === 'MENU') {
                    resetTutorial();
                    state.current = 'TUTORIAL';
                }
                else if (state.activeBtn === 'shop' && state.current === 'MENU') state.current = 'SHOP';
                else if (state.activeBtn === 'dev' && state.current === 'MENU') state.current = 'DEVLOG';
                else if (state.activeBtn === 'global' && state.current === 'MENU') openGlobalScores();
                else if (state.activeBtn === 'ok' && state.current === 'OVER') { state.current = 'MENU'; state.particles = []; }
                else if (state.activeBtn === 'back' && (state.current === 'SHOP' || state.current === 'DEVLOG' || state.current === 'GLOBAL' || state.current === 'STORY_MAP' || state.current === 'TUTORIAL')) {
                    state.current = 'MENU';
                    state.pipes.gap = 120;
                }
                else if (state.activeBtn === 'global_name' && state.current === 'GLOBAL') {
                    promptPlayerName();
                }
                else if (state.activeBtn === 'global_refresh' && state.current === 'GLOBAL') {
                    fetchGlobalScores(true);
                }
                else if (state.activeBtn === 'global_prev' && state.current === 'GLOBAL') {
                    state.globalScores.page = Math.max(0, state.globalScores.page - 1);
                }
                else if (state.activeBtn === 'global_next' && state.current === 'GLOBAL') {
                    state.globalScores.page = Math.min(state.globalScores.totalPages - 1, state.globalScores.page + 1);
                }
                // STORY SPECIFIC
                else if (state.activeBtn === 'story_go' && state.current === 'STORY_INTRO') {
                    startStoryGame();
                }
                else if (state.activeBtn === 'story_next' && state.current === 'STORY_WIN') {
                    state.current = 'STORY_MAP';
                }

                state.activeBtn = null;
            }
        }
    }

    window.addEventListener('keydown', handleInput);
    canvas.addEventListener('mousedown', handleInput);
    canvas.addEventListener('mousemove', handleInput);
    window.addEventListener('mouseup', handleInput);
    canvas.addEventListener('touchstart', handleInput, { passive: false });
    window.addEventListener('touchend', handleInput, { passive: false });
    canvas.addEventListener('mouseleave', () => {
        state.hoverBtn = null;
        document.body.style.cursor = 'default';
    });
    window.addEventListener('touchcancel', () => {
        state.hoverBtn = null;
        document.body.style.cursor = 'default';
    }, { passive: false });

    requestAnimationFrame(loop);
