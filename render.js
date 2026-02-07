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

function adjustColor(color, amount) {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0'+Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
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
            const iw = img.naturalWidth;
            const ih = img.naturalHeight;
            const scale = Math.max(w / iw, h / ih);
            const dw = iw * scale;
            const dh = ih * scale;
            const dx = x + (w - dw) / 2;
            const dy = y + offsetY + (h - dh) / 2;
            ctx.drawImage(img, dx, dy, dw, dh);
            ctx.restore();
            return;
        }
        // Fallback if image fails to load
    }

    // Pixel-based button (original)
    // Deep Shadow
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(x + 4, y + offsetY + 4, w, h);
    
    let bx = x;
    let by = y + offsetY;
    if (isActive) { bx += 2; by += 2; }

    // Border
    ctx.fillStyle = "#000";
    ctx.fillRect(bx, by, w, h);

    // Face
    let faceTop = adjustColor(bg, isActive ? -5 : 35);
    let faceBottom = adjustColor(bg, isActive ? -35 : -10);
    if (isHover) {
        faceTop = adjustColor(bg, 45);
        faceBottom = adjustColor(bg, 5);
    }
    const faceGrad = ctx.createLinearGradient(bx, by, bx, by + h);
    faceGrad.addColorStop(0, faceTop);
    faceGrad.addColorStop(1, faceBottom);
    ctx.fillStyle = faceGrad;
    ctx.fillRect(bx + 2, by + 2, w - 4, h - 4);
    
    // Highlights (Top/Left)
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(bx + 2, by + 2, w - 4, 2);
    ctx.fillRect(bx + 2, by + 2, 2, h - 4);
    
    // Shadows (Bot/Right)
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(bx + 2, by + h - 4, w - 4, 2);
    ctx.fillRect(bx + w - 4, by + 2, 2, h - 4);

    if (isHover) {
        ctx.strokeStyle = "rgba(255,255,255,0.6)";
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 1, by + 1, w - 2, h - 2);
    }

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

function getGateRect(pipe) {
    if (!pipe || !pipe.gate) return null;
    const gap = state.pipes.gap;
    const size = pipe.gate.size;
    const range = Math.max(0, gap - size);
    const offset = (Math.sin(state.frames * pipe.gate.speed + pipe.gate.phase) * 0.5 + 0.5) * range;
    const pad = typeof pipe.gate.pad === 'number' ? pipe.gate.pad : 6;
    return {
        x: pipe.x + pad,
        y: pipe.y + offset,
        w: state.pipes.w - pad * 2,
        h: size
    };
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

        const gate = getGateRect(p);
        if (gate) {
            ctx.save();
            ctx.fillStyle = "#FF6F00";
            ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
            ctx.strokeStyle = "#FFD54F";
            ctx.lineWidth = 2;
            ctx.strokeRect(gate.x, gate.y, gate.w, gate.h);
            ctx.fillStyle = "rgba(0,0,0,0.2)";
            for (let gx = gate.x; gx < gate.x + gate.w; gx += 6) {
                ctx.fillRect(gx, gate.y, 3, gate.h);
            }
            ctx.restore();
        }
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
        const timeLeft = Math.max(0, level.surviveSeconds - Math.floor(boss.survivalTime));
        ctx.font = "14px 'Press Start 2P'";
        const txt = `PERFECT ${boss.perfects}/${level.perfectTarget}`;
        const timer = `SURVIVE ${timeLeft}s`;
        ctx.strokeText(txt, GW / 2, 70); ctx.fillText(txt, GW / 2, 70);
        ctx.strokeText(timer, GW / 2, 92); ctx.fillText(timer, GW / 2, 92);
        if (level.gate) {
            ctx.font = "8px 'Press Start 2P'";
            ctx.fillStyle = "#FFCC80";
            ctx.strokeText("GATE ACTIVE", GW / 2, 112); ctx.fillText("GATE ACTIVE", GW / 2, 112);
            ctx.fillStyle = "#FFF";
        }
        if (level.tutorial && state.settings.bossTips && Array.isArray(level.hints)) {
            ctx.font = "8px 'Press Start 2P'";
            ctx.fillStyle = "#B2EBF2";
            level.hints.slice(0, 2).forEach((hint, index) => {
                const y = 132 + index * 14;
                ctx.strokeText(hint, GW / 2, y);
                ctx.fillText(hint, GW / 2, y);
            });
            ctx.fillStyle = "#FFF";
        }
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
             const restartBtn = { ...UI.over.btnRestart, y: currentY + 190 };
             const okBtn = { ...UI.over.btnOk, y: currentY + 230 };
             drawPixelBtn(restartBtn);
             drawPixelBtn(okBtn);
             UI.over.btnRestart.y = restartBtn.y;
             UI.over.btnOk.y = okBtn.y;
        }
    }
}

function drawMenu() {
    const { totalCoins } = state;
    ctx.textAlign = "center";
    ctx.lineWidth = 5;
    ctx.font = "28px 'Press Start 2P'";
    const titleGrad = ctx.createLinearGradient(0, 40, 0, 110);
    titleGrad.addColorStop(0, "#FFCA28");
    titleGrad.addColorStop(1, "#FF5722");
    ctx.fillStyle = titleGrad;
    ctx.strokeStyle = "#FFF";
    ctx.strokeText("FLAPPY", GW / 2, 70); ctx.fillText("FLAPPY", GW / 2, 70);
    ctx.strokeText("BASKET", GW / 2, 105); ctx.fillText("BASKET", GW / 2, 105);
    ctx.font = "9px 'Press Start 2P'";
    ctx.fillStyle = "#B3E5FC";
    ctx.fillText("ULTIMATE ARCADE", GW / 2, 128);

    ctx.font = "10px 'Press Start 2P'";
    ctx.fillStyle = "#FBC02D";
    ctx.fillText(`TOTAL COINS: ${totalCoins}`, GW / 2, 150);
    if (state.globalScores.topScore !== null) {
        ctx.fillStyle = "#80DEEA";
        ctx.fillText(`LOCAL BEST: ${state.globalScores.topScore}`, GW / 2, 168);
    }

    const panelX = 22;
    const panelY = 165;
    const panelW = GW - 44;
    const panelH = 295;
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(panelX, panelY, panelW, panelH);
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 2;
    ctx.strokeRect(panelX, panelY, panelW, panelH);

    drawPixelBtn(UI.menu.btnPlay);
    drawPixelBtn(UI.menu.btnStory);
    drawPixelBtn(UI.menu.btnTutorial);
    drawPixelBtn(UI.menu.btnShop);
    drawPixelBtn(UI.menu.btnSettings);
    drawPixelBtn(UI.menu.btnDev);
    drawPixelBtn(UI.menu.btnGlobal);
    drawBird(GW / 2, 175);
}

function drawArcadeSelect() {
    ctx.fillStyle = "#102027"; ctx.fillRect(0,0,GW,GH);
    ctx.textAlign = "center";
    ctx.font = "18px 'Press Start 2P'";
    ctx.fillStyle = "#ECEFF1";
    ctx.fillText("ARCADE", GW / 2, 60);
    ctx.font = "10px 'Press Start 2P'";
    ctx.fillStyle = "#B2EBF2";
    ctx.fillText("SELECT DIFFICULTY", GW / 2, 90);
    drawPixelBtn(UI.arcadeSelect.btnBack);

    const sel = state.arcadeDifficulty || "NORMAL";
    const easyBtn = { ...UI.arcadeSelect.btnEasy };
    const normalBtn = { ...UI.arcadeSelect.btnNormal };
    const hardBtn = { ...UI.arcadeSelect.btnHard };
    if (sel === "EASY") easyBtn.bg = "#66BB6A";
    if (sel === "NORMAL") normalBtn.bg = "#64B5F6";
    if (sel === "HARD") hardBtn.bg = "#EF9A9A";
    drawPixelBtn(easyBtn);
    drawPixelBtn(normalBtn);
    drawPixelBtn(hardBtn);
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

    const level = STORY_LEVELS[state.activeStoryLevel];
    ctx.fillStyle = "#B2EBF2";
    ctx.font = "10px 'Press Start 2P'";
    ctx.fillText(level.name, GW/2, by + 20);

    ctx.fillStyle = "#FFF";
    const seconds = Math.floor(state.storyBoss.survivalTime);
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

function drawSettings() {
    ctx.fillStyle = "#1F2A30"; ctx.fillRect(0,0,GW,GH);
    ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center"; ctx.font = "18px 'Press Start 2P'"; ctx.fillText("SETTINGS", GW/2, 55);
    drawPixelBtn(UI.settings.btnBack);

    const options = [
        { key: 'sound', label: 'SOUND FX' },
        { key: 'screenShake', label: 'SCREEN SHAKE' },
        { key: 'flash', label: 'FLASH FX' },
        { key: 'ghostReplay', label: 'GHOST REPLAY' },
        { key: 'bossTips', label: 'BOSS TIPS' }
    ];

    const startY = 120;
    const rowH = 50;
    const labelX = 40;
    const btnW = 90;
    const btnH = 28;
    const btnX = GW - btnW - 30;
    if (!state.settingsButtons) state.settingsButtons = [];

    options.forEach((opt, i) => {
        const y = startY + i * rowH;
        ctx.textAlign = "left";
        ctx.fillStyle = "#CFD8DC";
        ctx.font = "10px 'Press Start 2P'";
        ctx.fillText(opt.label, labelX, y + 12);

        const enabled = !!state.settings[opt.key];
        const btn = {
            id: `setting_${opt.key}`,
            x: btnX,
            y: y,
            w: btnW,
            h: btnH,
            text: enabled ? "ON" : "OFF",
            bg: enabled ? "#43A047" : "#546E7A"
        };
        if (state.hoverBtn === btn.id) btn.bg = adjustColor(btn.bg, 25);
        drawPixelBtn(btn);
        state.settingsButtons[i] = btn;
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#90A4AE";
    ctx.font = "7px 'Press Start 2P'";
    ctx.fillText("SETTINGS SAVE AUTOMATICALLY", GW / 2, GH - 26);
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
    ctx.fillStyle = "#ECEFF1"; ctx.textAlign = "center";
    ctx.font = "16px 'Press Start 2P'"; ctx.fillText("LOCAL", GW/2, 44);
    ctx.font = "14px 'Press Start 2P'"; ctx.fillText("LEADERBOARD", GW/2, 66);
    const backBtn = { ...UI.global.btnBack, y: 12, h: 28 };
    drawPixelBtn(backBtn);
    UI.global.btnBack.y = backBtn.y;

    const { entries } = state.globalScores;
    ctx.font = "9px 'Press Start 2P'";
    ctx.fillStyle = "#B2EBF2";
    const playerLabel = `PLAYER: ${state.playerName || "PLAYER"}`.slice(0, 18);
    ctx.fillText(playerLabel, GW / 2, 92);
    ctx.fillStyle = "#CFD8DC";
    const playerBest = state.bestScore > 0 ? state.bestScore : "-";
    ctx.fillText(`BEST: ${playerBest}`, GW / 2, 110);
    ctx.fillText(`RUNS SAVED: ${entries.length}`, GW / 2, 128);

    const listX = 18;
    const listY = 146;
    const listW = GW - 36;
    const listH = 202;
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(listX, listY, listW, listH);
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 2;
    ctx.strokeRect(listX, listY, listW, listH);

    ctx.textAlign = "left";
    if (entries.length === 0) {
        ctx.fillStyle = "#CFD8DC";
        ctx.fillText("NO LOCAL SCORES YET.", 30, 150);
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
    ctx.fillStyle = "#90A4AE";
    ctx.font = "7px 'Press Start 2P'";
    ctx.fillText("SCORES SAVE AUTOMATICALLY", GW / 2, GH - 36);
    ctx.fillText("ON THIS DEVICE.", GW / 2, GH - 24);
}

function drawDebugOverlay() {
    if (!state.debug.enabled) return;
    const { bird, pipes } = state;
    const lines = [
        `FPS: ${state.debug.fps.toFixed(1)}`,
        `dt: ${(state.debug.dt * 1000).toFixed(2)}ms`,
        `substeps: ${state.debug.subSteps}`,
        `pipeTimer: ${pipes.timer.toFixed(2)}s`,
        `bird.y: ${bird.y.toFixed(1)}`,
        `bird.v: ${bird.velocity.toFixed(2)}`
    ];
    const padding = 6;
    const lineH = 12;
    const boxW = 170;
    const boxH = padding * 2 + lines.length * lineH;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(8, 8, boxW, boxH);
    ctx.fillStyle = "#00E676";
    ctx.font = "8px 'Press Start 2P'";
    ctx.textAlign = "left";
    let y = 8 + padding + 8;
    for (const line of lines) {
        ctx.fillText(line, 14, y);
        y += lineH;
    }
    ctx.restore();
}

function render() {
    const { current, shake, flash } = state;
    ctx.save();
    if (shake > 0) {
        const dx = (Math.random() - 0.5) * shake * 2; const dy = (Math.random() - 0.5) * shake * 2; ctx.translate(dx, dy);
    }
    
    if (current === 'SHOP') drawShop();
    else if (current === 'SETTINGS') drawSettings();
    else if (current === 'DEVLOG') drawDevlog();
    else if (current === 'GLOBAL') drawGlobalScores();
    else if (current === 'STORY_MAP') drawStoryMap();
    else if (current === 'ARCADE_SELECT') drawArcadeSelect();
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
            if (current === 'GAME' && state.settings.ghostReplay) drawGhostBird();
            drawBird(); drawScore();
        }
    }
    if (flash > 0 && state.settings.flash) { ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(flash * 0.3, 0.3)})`; ctx.fillRect(0, 0, GW, GH); }
    ctx.restore();
    drawDebugOverlay();
}
