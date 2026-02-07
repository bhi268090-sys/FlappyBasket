    // --- State & Game Logic ---
    const state = {
        current: 'MENU', // MENU, SHOP, SETTINGS, DEVLOG, GLOBAL, STORY_MAP, STORY_INTRO, ARCADE_SELECT, GAME, STORY_GAME, TUTORIAL, OVER, STORY_WIN
        frames: 0,
        score: 0,
        bestScore: 0,
        lastScore: 0,
        totalCoins: 0,
        runFrame: 0,
        runPrevBest: 0,
        runIsNewBest: false,
        runSubmitted: false,
        lastPlayMode: null,
        arcadeDifficulty: "NORMAL",
        settings: {
            sound: true,
            screenShake: true,
            flash: true,
            ghostReplay: true,
            bossTips: true
        },
        
        // Story State
        storyProgress: 0, // Max unlocked level index
        activeStoryLevel: 0, // Currently playing level index
        storyBoss: {
            perfects: 0,
            survivalTime: 0,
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
        },
        debug: {
            enabled: false,
            fps: 0,
            dt: 0,
            subSteps: 0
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
        if (!state.settings.sound) return;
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

    const LOCAL_SCORE_KEY = "fb_local_scores";
    const LOCAL_SCORE_LIMIT = 30;
    const SETTINGS_KEY = "fb_settings";

    function canSubmitGlobalScore(score) {
        return Number.isFinite(score) && score > 0 && !state.globalScores.submitting;
    }

    function saveToStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {}
    }

    function normalizeSettings(value) {
        const defaults = {
            sound: true,
            screenShake: true,
            flash: true,
            ghostReplay: true,
            bossTips: true
        };
        if (!value || typeof value !== 'object') return defaults;
        return {
            sound: typeof value.sound === 'boolean' ? value.sound : defaults.sound,
            screenShake: typeof value.screenShake === 'boolean' ? value.screenShake : defaults.screenShake,
            flash: typeof value.flash === 'boolean' ? value.flash : defaults.flash,
            ghostReplay: typeof value.ghostReplay === 'boolean' ? value.ghostReplay : defaults.ghostReplay,
            bossTips: typeof value.bossTips === 'boolean' ? value.bossTips : defaults.bossTips
        };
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
        const ts = Number(entry?.ts);
        return {
            name: (entry?.name || entry?.display_name || "PLAYER").toString().slice(0, 12),
            score: Number.isFinite(score) ? score : 0,
            ts: Number.isFinite(ts) ? ts : 0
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
        if (!force && state.globalScores.status === 'loading') return;
        state.globalScores.status = 'loading';
        state.globalScores.error = null;
        const stored = safeParseStorage(LOCAL_SCORE_KEY);
        let entries = Array.isArray(stored) ? stored.map(normalizeLeaderboardEntry) : [];
        if (entries.length === 0 && state.bestScore > 0) {
            entries = [normalizeLeaderboardEntry({
                name: state.playerName || "PLAYER",
                score: state.bestScore,
                ts: 0
            })];
            saveToStorage(LOCAL_SCORE_KEY, entries);
        }
        entries.sort((a, b) => (b.score - a.score) || (b.ts - a.ts));
        state.globalScores.entries = entries.slice(0, LOCAL_SCORE_LIMIT);
        state.globalScores.topScore = state.globalScores.entries[0]?.score ?? null;
        state.globalScores.status = 'ready';
        state.globalScores.lastFetched = Date.now();
        updateLeaderboardPaging();
        updatePlayerRank();
    }

    function submitGlobalScore(score) {
        const safeScore = Math.floor(score);
        if (!canSubmitGlobalScore(safeScore)) return;
        const entry = normalizeLeaderboardEntry({
            name: state.playerName || "PLAYER",
            score: safeScore,
            ts: Date.now()
        });
        state.globalScores.submitting = true;
        state.globalScores.submitStatus = 'submitting';
        const entries = [entry, ...state.globalScores.entries];
        entries.sort((a, b) => (b.score - a.score) || (b.ts - a.ts));
        const trimmed = entries.slice(0, LOCAL_SCORE_LIMIT);
        state.globalScores.entries = trimmed;
        state.globalScores.topScore = trimmed[0]?.score ?? null;
        state.globalScores.submitting = false;
        state.globalScores.submitStatus = 'success';
        state.globalScores.lastSubmitScore = safeScore;
        saveToStorage(LOCAL_SCORE_KEY, trimmed);
        updateLeaderboardPaging();
        updatePlayerRank();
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
        const diffMatch = ghost.difficulty ? ghost.difficulty === state.arcadeDifficulty : true;
        ghost.playback = state.settings.ghostReplay && diffMatch && ghost.available && ghost.positions.length > 0 && ghost.pipeSpawns.length > 0;
        ghost.pipeIndex = 0;
    }

    function startArcadeGame() {
        state.bird.y = 150;
        state.bird.velocity = 0;
        state.bird.gravity = 0.22;
        state.pipes.items = [];
        state.score = 0;
        state.current = 'GET_READY';
        state.lastPlayMode = 'GAME';
        state.particles = [];
        state.floatingTexts = [];
        state.gameSpeed = 2;
        state.pipes.dx = 2;
        state.pipes.timer = 0;
        state.pipes.gap = 120;
        state.runFrame = 0;
        state.runPrevBest = state.bestScore;
        state.runIsNewBest = false;
        state.runSubmitted = false;
        state.globalScores.submitting = false;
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
        state.lastPlayMode = 'STORY_GAME';
        state.particles = [];
        state.floatingTexts = [];
        state.pipes.timer = 0;
        state.pipes.gap = level.gapBase;
        state.storyBoss = {
            perfects: 0,
            survivalTime: 0,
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
            skinId: state.currentSkin,
            difficulty: state.arcadeDifficulty
        };
        try {
            localStorage.setItem("fb_ghost", JSON.stringify(ghostData));
        } catch (e) {}
        state.ghost.available = ghostData.positions.length > 0;
        state.ghost.positions = ghostData.positions;
        state.ghost.pipeSpawns = ghostData.pipeSpawns;
        state.ghost.speedFrames = ghostData.speedFrames;
        state.ghost.skinId = ghostData.skinId;
        state.ghost.difficulty = ghostData.difficulty || "NORMAL";
    }

    function finishArcadeRun() {
        updateBestScore(state.score);
        if (state.score > state.runPrevBest) {
            saveGhostRun();
        }
        if (state.runIsNewBest && !state.runSubmitted) {
            submitGlobalScore(state.score);
            state.runSubmitted = true;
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

    function normalizeUnlockedSkins(value) {
        const validIds = new Set(SKINS.map((skin) => skin.id));
        if (!Array.isArray(value)) return [0];
        const cleaned = value
            .map((id) => Number(id))
            .filter((id) => Number.isInteger(id) && validIds.has(id));
        if (!cleaned.includes(0)) cleaned.unshift(0);
        return Array.from(new Set(cleaned));
    }

    function normalizeCurrentSkin(value, unlocked) {
        const id = Number(value);
        if (Number.isInteger(id) && unlocked.includes(id)) return id;
        return 0;
    }

    const storedBest = safeParseStorage("fb_best");
    const storedCoins = safeParseStorage("fb_coins");
    const storedSkin = safeParseStorage("fb_skin");
    const storedUnlocked = safeParseStorage("fb_unlocked");
    const storedStory = safeParseStorage("fb_story_prog");
    const storedGhost = safeParseStorage("fb_ghost");
    const storedPlayer = safeParseStorage("fb_player");
    const storedSettings = safeParseStorage(SETTINGS_KEY);

    if (storedBest !== null) state.bestScore = storedBest;
    if (storedCoins !== null) state.totalCoins = storedCoins;
    if (storedUnlocked !== null) state.unlockedSkins = normalizeUnlockedSkins(storedUnlocked);
    state.currentSkin = normalizeCurrentSkin(storedSkin, state.unlockedSkins);
    if (storedStory !== null) state.storyProgress = clamp(storedStory, 0, STORY_LEVELS.length - 1);
    state.settings = normalizeSettings(storedSettings);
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
            state.ghost.difficulty = ghostData.difficulty || "NORMAL";
        }
    }
    fetchGlobalScores();

    function triggerShake(amount) {
        if (!state.settings.screenShake) return;
        state.shake = Math.max(state.shake, amount);
    }

    function triggerFlash(amount) {
        if (!state.settings.flash) return;
        state.flash = Math.max(state.flash, amount);
    }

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
    function spawnPipeAt(y, recordSpawn) {
        state.pipes.items.push({ x: GW, y, passed: false });
        if (recordSpawn) {
            state.recording.pipeSpawns.push({ frame: state.runFrame, y });
        }
    }

    function updateArcadePipeSpawns(step) {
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
            pipes.timer += step;
            const spawnEvery = PIPE_SPAWN_BASE / Math.max(0.1, state.gameSpeed);
            while (pipes.timer >= spawnEvery) {
                pipes.timer -= spawnEvery;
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
        let gate = null;
        if (level.gate) {
            const baseSpeed = level.gate.speed || 0.08;
            const ramp = level.gate.speedRamp || 0;
            const speed = Math.min(0.16, baseSpeed + state.score * ramp);
            gate = {
                size: level.gate.size,
                speed,
                phase: Math.random() * Math.PI * 2,
                pad: level.gate.pad
            };
        }
        state.pipes.items.push({
            x: GW,
            y: baseY,
            baseY,
            driftAmp,
            driftSpeed,
            driftPhase,
            fake,
            gate
        });
    }

    function checkStoryWin() {
        const level = STORY_LEVELS[state.activeStoryLevel];
        const boss = state.storyBoss;
        const surviveWin = boss.survivalTime >= level.surviveSeconds; // No hidden assist
        if (boss.perfects >= level.perfectTarget || surviveWin) {
            state.current = 'STORY_WIN';
            playSound('win');
            if (state.activeStoryLevel === state.storyProgress && state.storyProgress < STORY_LEVELS.length - 1) {
                state.storyProgress++;
                localStorage.setItem("fb_story_prog", JSON.stringify(state.storyProgress));
            }
        }
    }

    function updateStep(step) {
        state.frames++;
        if (state.shake > 0) state.shake--;
        if (state.flash > 0) state.flash = Math.max(0, state.flash - 0.1);
        if (state.current === 'OVER' || state.current === 'STORY_WIN') state.animTimer++;
        if (['GAME', 'GET_READY', 'STORY_GAME', 'TUTORIAL'].includes(state.current)) state.fg.x += 2;
        if (!state.settings.screenShake) state.shake = 0;
        if (!state.settings.flash) state.flash = 0;

        // Speed logic
        if (state.current === 'GAME') {
            const diff = ARCADE_DIFFICULTIES[state.arcadeDifficulty] || ARCADE_DIFFICULTIES.NORMAL;
            const ghostSpeed = state.ghost.playback ? state.ghost.speedFrames[state.runFrame] : null;
            if (typeof ghostSpeed === 'number') {
                state.gameSpeed = ghostSpeed;
            } else {
                const speedInc = (state.score / 50) * 0.5;
                const scaled = (diff.speedBase + speedInc) * (diff.speedScale || 1);
                state.gameSpeed = Math.min(diff.speedMax, scaled);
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
                playSound('die'); triggerShake(10); createParticles(bird.x, bird.y + bird.radius, 'dust');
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
                updateArcadePipeSpawns(step);
            } else if (state.current === 'STORY_GAME') {
                pipes.timer += step;
                const spawnEvery = PIPE_SPAWN_BASE / Math.max(0.1, state.gameSpeed);
                while (pipes.timer >= spawnEvery) {
                    pipes.timer -= spawnEvery;
                    spawnStoryPipe();
                }
                state.storyBoss.survivalTime += step;
                checkStoryWin();
            } else {
                pipes.timer += step;
                const spawnEvery = PIPE_SPAWN_BASE / Math.max(0.1, state.gameSpeed);
                while (pipes.timer >= spawnEvery) {
                    pipes.timer -= spawnEvery;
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
                    const gateRect = getGateRect(p);
                    const hitGate = gateRect &&
                        bx + bw > gateRect.x &&
                        bx < gateRect.x + gateRect.w &&
                        by + bh > gateRect.y &&
                        by < gateRect.y + gateRect.h;
                    const isFakeGap = state.current === 'STORY_GAME' && p.fake;
                    const hitGap = by < p.y || by + bh > p.y + pipes.gap;
                    const inGap = (by >= p.y && (by + bh) <= (p.y + pipes.gap));
                    const fakeKills = isFakeGap && inGap; // only kills if you try the "gap"
                    if (hitGate || fakeKills || hitGap) {
                        playSound('die'); triggerShake(10);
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
                    playSound('score'); triggerFlash(1.0);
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
            state.tutorialTimer += step;
            if (state.tutorialTimer > 3 && state.tutorialStep === 0) {
                state.tutorialStep = 1;
            }
        }
    }

    function updateFrame(dt, subSteps) {
        const dbg = state.debug;
        dbg.dt = dt;
        dbg.subSteps = subSteps;
        if (dt > 0) {
            const fps = 1 / dt;
            dbg.fps = dbg.fps ? (dbg.fps * 0.9 + fps * 0.1) : fps;
        }
    }

    let lastTime = 0;
    let accumulator = 0;

    function loop(now) {
        if (!lastTime) lastTime = now;
        let dt = (now - lastTime) / 1000;
        lastTime = now;
        dt = Math.min(dt, MAX_DT);
        accumulator += dt;
        let subSteps = 0;
        while (accumulator >= FIXED_STEP && subSteps < MAX_SUB_STEPS) {
            updateStep(FIXED_STEP);
            accumulator -= FIXED_STEP;
            subSteps++;
        }
        if (subSteps === MAX_SUB_STEPS) {
            accumulator = 0;
        }
        updateFrame(dt, subSteps);
        render();
        requestAnimationFrame(loop);
    }

    function handleInput(e) {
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
                else if (inBtn(p, UI.menu.btnSettings)) hover = UI.menu.btnSettings.id;
                else if (inBtn(p, UI.menu.btnDev)) hover = UI.menu.btnDev.id;
                else if (inBtn(p, UI.menu.btnGlobal)) hover = UI.menu.btnGlobal.id;
            } else if (state.current === 'ARCADE_SELECT') {
                if (inBtn(p, UI.arcadeSelect.btnBack)) hover = UI.arcadeSelect.btnBack.id;
                else if (inBtn(p, UI.arcadeSelect.btnEasy)) hover = UI.arcadeSelect.btnEasy.id;
                else if (inBtn(p, UI.arcadeSelect.btnNormal)) hover = UI.arcadeSelect.btnNormal.id;
                else if (inBtn(p, UI.arcadeSelect.btnHard)) hover = UI.arcadeSelect.btnHard.id;
            } else if (state.current === 'OVER') {
                 if (state.animTimer > 30 && inBtn(p, UI.over.btnOk)) hover = UI.over.btnOk.id;
                 else if (state.animTimer > 30 && inBtn(p, UI.over.btnRestart)) hover = UI.over.btnRestart.id;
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
            } else if (state.current === 'SETTINGS') {
                if (inBtn(p, UI.settings.btnBack)) hover = UI.settings.btnBack.id;
                else if (state.settingsButtons) {
                    for (const btn of state.settingsButtons) {
                        if (inBtn(p, btn)) { hover = btn.id; break; }
                    }
                }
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
            if (e.code === 'KeyD') {
                state.debug.enabled = !state.debug.enabled;
                return;
            }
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
            initAudio();
            if (e.type === 'touchstart') e.preventDefault();
            const p = getPos(e);
            
            if (state.current === 'MENU') {
                if (inBtn(p, UI.menu.btnPlay)) { state.activeBtn = UI.menu.btnPlay.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnStory)) { state.activeBtn = UI.menu.btnStory.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnTutorial)) { state.activeBtn = UI.menu.btnTutorial.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnShop)) { state.activeBtn = UI.menu.btnShop.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnSettings)) { state.activeBtn = UI.menu.btnSettings.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnDev)) { state.activeBtn = UI.menu.btnDev.id; playSound('click'); return; }
                if (inBtn(p, UI.menu.btnGlobal)) { state.activeBtn = UI.menu.btnGlobal.id; playSound('click'); return; }
            } else if (state.current === 'ARCADE_SELECT') {
                if (inBtn(p, UI.arcadeSelect.btnBack)) { state.activeBtn = UI.arcadeSelect.btnBack.id; playSound('click'); return; }
                if (inBtn(p, UI.arcadeSelect.btnEasy)) { state.activeBtn = UI.arcadeSelect.btnEasy.id; playSound('click'); return; }
                if (inBtn(p, UI.arcadeSelect.btnNormal)) { state.activeBtn = UI.arcadeSelect.btnNormal.id; playSound('click'); return; }
                if (inBtn(p, UI.arcadeSelect.btnHard)) { state.activeBtn = UI.arcadeSelect.btnHard.id; playSound('click'); return; }
            } else if (state.current === 'OVER') {
                if (inBtn(p, UI.over.btnOk)) { state.activeBtn = UI.over.btnOk.id; playSound('click'); return; }
                if (inBtn(p, UI.over.btnRestart)) { state.activeBtn = UI.over.btnRestart.id; playSound('click'); return; }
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
            } else if (state.current === 'SETTINGS') {
                if (inBtn(p, UI.settings.btnBack)) { state.activeBtn = UI.settings.btnBack.id; playSound('click'); return; }
                if (state.settingsButtons) {
                    for (const btn of state.settingsButtons) {
                        if (inBtn(p, btn)) {
                            state.activeBtn = btn.id; playSound('click'); return;
                        }
                    }
                }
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
                    state.current = 'ARCADE_SELECT';
                } 
                else if (state.activeBtn === 'back' && state.current === 'ARCADE_SELECT') {
                    state.current = 'MENU';
                }
                else if (state.activeBtn === 'arcade_easy' && state.current === 'ARCADE_SELECT') {
                    state.arcadeDifficulty = "EASY";
                    startArcadeGame();
                }
                else if (state.activeBtn === 'arcade_normal' && state.current === 'ARCADE_SELECT') {
                    state.arcadeDifficulty = "NORMAL";
                    startArcadeGame();
                }
                else if (state.activeBtn === 'arcade_hard' && state.current === 'ARCADE_SELECT') {
                    state.arcadeDifficulty = "HARD";
                    startArcadeGame();
                }
                else if (state.activeBtn === 'story_mode' && state.current === 'MENU') { state.current = 'STORY_MAP'; }
                else if (state.activeBtn === 'tutorial' && state.current === 'MENU') {
                    resetTutorial();
                    state.current = 'TUTORIAL';
                }
                else if (state.activeBtn === 'shop' && state.current === 'MENU') state.current = 'SHOP';
                else if (state.activeBtn === 'settings' && state.current === 'MENU') state.current = 'SETTINGS';
                else if (state.activeBtn === 'dev' && state.current === 'MENU') state.current = 'DEVLOG';
                else if (state.activeBtn === 'global' && state.current === 'MENU') openGlobalScores();
                else if (state.activeBtn === 'ok' && state.current === 'OVER') { state.current = 'MENU'; state.particles = []; }
                else if (state.activeBtn === 'restart' && state.current === 'OVER') {
                    if (state.lastPlayMode === 'STORY_GAME') startStoryGame();
                    else startArcadeGame();
                }
                else if (state.activeBtn === 'back' && (state.current === 'SHOP' || state.current === 'SETTINGS' || state.current === 'DEVLOG' || state.current === 'GLOBAL' || state.current === 'STORY_MAP' || state.current === 'TUTORIAL')) {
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
                else if (state.current === 'SETTINGS' && state.activeBtn && state.activeBtn.startsWith('setting_')) {
                    const key = state.activeBtn.replace('setting_', '');
                    if (Object.prototype.hasOwnProperty.call(state.settings, key)) {
                        state.settings[key] = !state.settings[key];
                        saveToStorage(SETTINGS_KEY, state.settings);
                        if (!state.settings.flash) state.flash = 0;
                        if (!state.settings.screenShake) state.shake = 0;
                    }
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
