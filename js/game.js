import { LEVELS } from './levels.js';
import {
  PhysicsWorld,
  dist,
  clamp,
  closestPointOnSegment,
  segmentsIntersect,
} from './physics.js';
import { GameRenderer } from './renderer.js';
import { sound } from './audio.js';

const STORAGE_KEY = 'gamedvat_completed_v3';
const RING_CIRCUMFERENCE = 2 * Math.PI * 28; // r=28

class AnimalDivideGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.levelNumEl = document.getElementById('level-num');
    this.levelNameEl = document.getElementById('level-name');
    this.levelSubEl = document.getElementById('level-sub');
    this.progressText = document.getElementById('progress-text');
    this.countSheepEl = document.getElementById('count-sheep');
    this.countWolfEl = document.getElementById('count-wolf');

    this.countdownRing = document.getElementById('countdown-ring');
    this.ringProgress = document.getElementById('ring-progress');
    this.countdownBadge = document.getElementById('countdown-badge');
    this.drawStatusEl = document.getElementById('draw-status');
    this.toastEl = document.getElementById('toast');

    this.resultOverlay = document.getElementById('result-overlay');
    this.resultRibbon = document.getElementById('result-ribbon');
    this.resultArtImg = document.getElementById('result-art-img');
    this.resultTitle = document.getElementById('result-title');
    this.resultDesc = document.getElementById('result-desc');
    this.btnModalRetry = document.getElementById('btn-modal-retry');
    this.btnModalNext = document.getElementById('btn-modal-next');

    this.levelsOverlay = document.getElementById('levels-overlay');
    this.levelsTabs = document.getElementById('levels-tabs');
    this.levelsGrid = document.getElementById('levels-grid');
    this.levelPage = 0;

    this.btnLevels = document.getElementById('btn-levels');
    this.btnCloseLevels = document.getElementById('btn-close-levels');
    this.btnUndo = document.getElementById('btn-undo');
    this.btnClear = document.getElementById('btn-clear');
    this.btnHint = document.getElementById('btn-hint');
    this.btnReset = document.getElementById('btn-reset');
    this.btnHome = document.getElementById('btn-home');
    this.btnSound = document.getElementById('btn-sound');
    this.iconSoundOn = document.getElementById('icon-sound-on');
    this.iconSoundOff = document.getElementById('icon-sound-off');

    // Start Screen DOM
    this.startScreen = document.getElementById('start-screen');
    this.btnPlay = document.getElementById('btn-play');
    this.startProgressText = document.getElementById('start-progress-text');

    this.renderer = new GameRenderer(this.canvas, 600);
    this.world = new PhysicsWorld(this.renderer.arena);
    this.world.onBump = () => sound.playBump();
    this.world.onFight = () => sound.playFight();

    this.completedLevels = this.loadProgress();
    this.currentLevelIdx = 0;

    // Trạng thái game
    this.phase = 'drawing'; // 'drawing' | 'simulating' | 'win' | 'lose'
    this.isPointerDown = false;
    this.drawPath = [];
    this.drawStartPost = null;
    this.drawEndTarget = null;
    this.drawBlocked = false;
    this.touchedAnimalId = null;
    this.touchedTimer = 0;
    this.showHint = false;

    this.time = 0;
    this.simTotalTime = 5;
    this.simTimeLeft = 5;
    this.lastShownSecond = -1;
    this.loseDelayTimer = 0;
    this.toastTimer = 0;

    this.bindEvents();
    this.renderer.resize();
    this.updateProgressUI();
    this.loadLevel(0);

    this.lastFrame = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.completedLevels]));
    } catch {
      // ignore
    }
    this.updateProgressUI();
  }

  updateProgressUI() {
    this.progressText.textContent = `${this.completedLevels.size}/${LEVELS.length}`;
    if (this.startProgressText) {
      this.startProgressText.textContent = `Đã vượt qua ${this.completedLevels.size} / ${LEVELS.length} màn`;
    }
  }

  updateDrawButtons() {
    const hasPartialRope = this.phase === 'drawing' && this.drawPath.length > 1;
    this.btnUndo.disabled = !hasPartialRope;
    this.btnClear.disabled = !hasPartialRope;
    if (hasPartialRope && !this.isPointerDown) {
      this.drawStatusEl.classList.remove('hidden');
    } else {
      this.drawStatusEl.classList.add('hidden');
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.renderer.resize());

    this.canvas.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    window.addEventListener('pointermove', (e) => this.onPointerMove(e));
    window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    window.addEventListener('pointercancel', (e) => this.onPointerUp(e));

    window.addEventListener('keydown', (e) => {
      if (this.phase !== 'drawing') return;
      if ((e.ctrlKey && e.key.toLowerCase() === 'z') || e.key === 'Backspace') {
        if (this.drawPath.length > 1) {
          e.preventDefault();
          this.undoSegment();
        }
      }
    });

    this.btnPlay.addEventListener('click', () => {
      sound.ensureContext();
      sound.playSnap();
      this.startScreen.classList.add('hidden');
    });

    this.btnHome.addEventListener('click', () => {
      this.updateProgressUI();
      this.startScreen.classList.remove('hidden');
    });

    this.btnUndo.addEventListener('click', () => this.undoSegment());
    this.btnClear.addEventListener('click', () => this.clearDraftRope());
    this.btnReset.addEventListener('click', () => this.loadLevel(this.currentLevelIdx));

    this.btnHint.addEventListener('click', () => {
      const level = LEVELS[this.currentLevelIdx];
      if (!level.hintPath) {
        this.showToast('Màn thử thách cuối: hãy tự sáng tạo đường vẽ!');
        return;
      }
      this.showHint = !this.showHint;
      this.btnHint.classList.toggle('active', this.showHint);
    });

    this.btnSound.addEventListener('click', () => {
      const on = sound.toggle();
      this.iconSoundOn.classList.toggle('hidden', !on);
      this.iconSoundOff.classList.toggle('hidden', on);
    });

    this.btnLevels.addEventListener('click', () => {
      this.levelPage = Math.floor(this.currentLevelIdx / 40);
      this.renderLevelsGrid();
      this.levelsOverlay.classList.remove('hidden');
    });
    this.btnCloseLevels.addEventListener('click', () => {
      this.levelsOverlay.classList.add('hidden');
    });
    this.levelsOverlay.addEventListener('click', (e) => {
      if (e.target === this.levelsOverlay) this.levelsOverlay.classList.add('hidden');
    });

    this.btnModalRetry.addEventListener('click', () => {
      this.loadLevel(this.currentLevelIdx);
    });
    this.btnModalNext.addEventListener('click', () => {
      const next = (this.currentLevelIdx + 1) % LEVELS.length;
      this.loadLevel(next);
    });
  }

  undoSegment(steps = 14) {
    if (this.phase !== 'drawing' || this.drawPath.length <= 1) return;
    sound.playUndo();
    const newLen = Math.max(1, this.drawPath.length - steps);
    this.drawPath = this.drawPath.slice(0, newLen);
    this.drawBlocked = false;
    if (this.drawPath.length <= 1) {
      this.clearDraftRope(true);
    } else {
      this.updateDrawButtons();
    }
  }

  clearDraftRope(silent = false) {
    if (this.phase !== 'drawing') return;
    if (!silent && this.drawPath.length > 1) sound.playCancel();
    this.drawPath = [];
    this.drawStartPost = null;
    this.drawEndTarget = null;
    this.drawBlocked = false;
    this.isPointerDown = false;
    this.updateDrawButtons();
  }

  renderLevelsGrid() {
    const pageSize = 40;
    const totalPages = Math.ceil(LEVELS.length / pageSize);

    // Render tabs 1-40, 41-80, ...
    this.levelsTabs.innerHTML = '';
    for (let p = 0; p < totalPages; p++) {
      const start = p * pageSize + 1;
      const end = Math.min(LEVELS.length, (p + 1) * pageSize);
      const tab = document.createElement('button');
      tab.className = 'tab-btn' + (p === this.levelPage ? ' active' : '');
      tab.textContent = `${start}-${end}`;
      tab.addEventListener('click', () => {
        this.levelPage = p;
        this.renderLevelsGrid();
      });
      this.levelsTabs.appendChild(tab);
    }

    this.levelsGrid.innerHTML = '';
    const startIdx = this.levelPage * pageSize;
    const endIdx = Math.min(LEVELS.length, startIdx + pageSize);

    for (let idx = startIdx; idx < endIdx; idx++) {
      const lvl = LEVELS[idx];
      const done = this.completedLevels.has(lvl.id);
      const btn = document.createElement('button');
      btn.className = 'level-tile';
      if (idx === this.currentLevelIdx) btn.classList.add('current');
      if (done) btn.classList.add('completed');

      const num = document.createElement('span');
      num.textContent = lvl.id;
      btn.appendChild(num);

      const sub = document.createElement('small');
      sub.textContent = done ? '✓' : `${lvl.animals.length} con`;
      btn.appendChild(sub);

      btn.addEventListener('click', () => {
        this.levelsOverlay.classList.add('hidden');
        this.loadLevel(idx);
      });
      this.levelsGrid.appendChild(btn);
    }
    this.levelsGrid.scrollTop = 0;
  }

  loadLevel(idx) {
    this.currentLevelIdx = idx;
    const level = LEVELS[idx];
    this.world.initAnimals(level.animals);
    this.renderer.confetti = [];

    this.phase = 'drawing';
    this.isPointerDown = false;
    this.drawPath = [];
    this.drawStartPost = null;
    this.drawEndTarget = null;
    this.drawBlocked = false;
    this.touchedAnimalId = null;
    this.touchedTimer = 0;
    this.showHint = false;
    this.btnHint.classList.remove('active');

    this.simTotalTime = level.countdown || 5;
    this.simTimeLeft = this.simTotalTime;
    this.lastShownSecond = -1;
    this.loseDelayTimer = 0;

    const sheepCount = level.animals.filter((a) => a.type === 'sheep').length;
    const wolfCount = level.animals.filter((a) => a.type === 'wolf').length;
    this.countSheepEl.textContent = String(sheepCount);
    this.countWolfEl.textContent = String(wolfCount);

    this.levelNumEl.textContent = String(level.id);
    this.levelNameEl.textContent = level.name;
    this.levelSubEl.textContent = `Màn ${level.id} / ${LEVELS.length}`;

    this.countdownRing.classList.add('hidden');
    this.resultOverlay.classList.add('hidden');
    this.updateDrawButtons();
  }

  showToast(msg, duration = 2.0) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    this.toastTimer = duration;
  }

  getCanvasPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * this.renderer.size;
    const y = ((e.clientY - rect.top) / rect.height) * this.renderer.size;
    return { x, y };
  }

  onPointerDown(e) {
    if (this.phase !== 'drawing') return;
    if (!this.levelsOverlay.classList.contains('hidden')) return;
    if (!this.startScreen.classList.contains('hidden')) return;

    const pos = this.getCanvasPos(e);
    const { topPost, bottomPost } = this.renderer;
    const snapRadius = 40;

    if (this.drawPath.length > 1) {
      const tip = this.drawPath[this.drawPath.length - 1];
      if (dist(pos, tip) <= 44) {
        sound.ensureContext();
        this.isPointerDown = true;
        this.drawBlocked = false;
        this.updateDrawButtons();
        return;
      }

      let bestIdx = -1;
      let bestDist = 28;
      for (let i = 1; i < this.drawPath.length - 1; i++) {
        const d = dist(pos, this.drawPath[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx > 0) {
        sound.ensureContext();
        sound.playUndo();
        this.drawPath = this.drawPath.slice(0, bestIdx + 1);
        this.isPointerDown = true;
        this.drawBlocked = false;
        this.updateDrawButtons();
        return;
      }

      const startPt = this.drawStartPost === 'top' ? topPost : bottomPost;
      if (dist(pos, startPt) <= snapRadius) {
        this.startDrawing(this.drawStartPost, startPt);
        return;
      }

      this.showToast('Chạm vào đầu dây (vòng vàng) để vẽ tiếp!', 1.8);
      return;
    }

    if (dist(pos, topPost) <= snapRadius) {
      this.startDrawing('top', topPost);
    } else if (dist(pos, bottomPost) <= snapRadius) {
      this.startDrawing('bottom', bottomPost);
    } else {
      this.showToast('Kéo dây bắt đầu từ chốt gỗ trên cùng hoặc dưới cùng!', 1.8);
    }
  }

  startDrawing(from, startPt) {
    sound.ensureContext();
    this.isPointerDown = true;
    this.drawStartPost = from;
    this.drawEndTarget = from === 'top' ? 'bottom' : 'top';
    this.drawPath = [{ x: startPt.x, y: startPt.y }];
    this.drawBlocked = false;
    sound.playDrawTick();
    this.updateDrawButtons();
  }

  onPointerMove(e) {
    if (!this.isPointerDown || this.phase !== 'drawing') return;

    const raw = this.getCanvasPos(e);
    const { arena, topPost, bottomPost } = this.renderer;
    const targetPost = this.drawEndTarget === 'bottom' ? bottomPost : topPost;

    const p = {
      x: clamp(raw.x, arena.x + 6, arena.x + arena.w - 6),
      y: clamp(raw.y, arena.y + 6, arena.y + arena.h - 6),
    };

    // Tự động lùi dây khi kéo ngược dọc thân dây
    if (this.drawPath.length > 4) {
      const tip = this.drawPath[this.drawPath.length - 1];
      const tipDist = dist(p, tip);
      const lookBack = Math.min(10, this.drawPath.length - 2);
      let backIdx = -1;
      let backDist = 20;

      for (let k = 2; k <= lookBack; k++) {
        const idx = this.drawPath.length - 1 - k;
        const dBack = dist(p, this.drawPath[idx]);
        if (dBack < backDist && dBack < tipDist * 0.85) {
          backDist = dBack;
          backIdx = idx;
        }
      }
      if (backIdx >= 1) {
        this.drawPath = this.drawPath.slice(0, backIdx + 1);
        this.drawBlocked = false;
        sound.playUndo();
        this.updateDrawButtons();
        return;
      }
    }

    const last = this.drawPath[this.drawPath.length - 1];
    const d = dist(last, p);
    if (d < 5) return;

    if (this.drawPath.length > 6 && dist(raw, targetPost) <= 34) {
      if (!this.findHitAnimal(last, targetPost) && !this.segmentSelfIntersects(last, targetPost)) {
        this.drawPath.push({ x: targetPost.x, y: targetPost.y });
        this.finishDrawing();
        return;
      }
    }

    const steps = Math.max(1, Math.ceil(d / 7));
    let blocked = false;

    for (let s = 1; s <= steps; s++) {
      const curLast = this.drawPath[this.drawPath.length - 1];
      const remDist = dist(curLast, p);
      if (remDist < 5) break;

      const stepSize = Math.min(7, remDist);
      const dirX = (p.x - curLast.x) / remDist;
      const dirY = (p.y - curLast.y) / remDist;
      let nextPt = {
        x: clamp(curLast.x + dirX * stepSize, arena.x + 6, arena.x + arena.w - 6),
        y: clamp(curLast.y + dirY * stepSize, arena.y + 6, arena.y + arena.h - 6),
      };

      const hitAnimal = this.findHitAnimal(curLast, nextPt);
      if (hitAnimal) {
        this.touchedAnimalId = hitAnimal.id;
        this.touchedTimer = 0.25;

        const slidPt = this.slideAroundAnimal(curLast, nextPt, p, hitAnimal);
        if (slidPt && dist(curLast, slidPt) >= 3.5) {
          nextPt = slidPt;
        } else {
          blocked = true;
          break;
        }
      }

      if (this.segmentSelfIntersects(curLast, nextPt)) {
        blocked = true;
        break;
      }

      this.drawPath.push(nextPt);
      sound.playDrawTick();

      if (this.drawPath.length > 6 && dist(nextPt, targetPost) <= 30) {
        if (!this.findHitAnimal(nextPt, targetPost)) {
          this.drawPath.push({ x: targetPost.x, y: targetPost.y });
          this.finishDrawing();
          return;
        }
      }
    }

    if (blocked && !this.drawBlocked) {
      sound.playBlocked();
    }
    this.drawBlocked = blocked;
    this.updateDrawButtons();
  }

  slideAroundAnimal(curLast, nextPt, cursorPt, animal) {
    const { arena } = this.renderer;
    const safeR = animal.radius + 5.5;

    const cx = curLast.x - animal.x;
    const cy = curLast.y - animal.y;
    const cl = Math.hypot(cx, cy) || 1;
    const ux = cx / cl;
    const uy = cy / cl;

    const t1 = { x: -uy, y: ux };
    const t2 = { x: uy, y: -ux };
    const toCursorX = cursorPt.x - curLast.x;
    const toCursorY = cursorPt.y - curLast.y;
    const dot1 = t1.x * toCursorX + t1.y * toCursorY;
    const dot2 = t2.x * toCursorX + t2.y * toCursorY;
    const tangent = dot1 >= dot2 ? t1 : t2;

    const candX = curLast.x + tangent.x * 7;
    const candY = curLast.y + tangent.y * 7;
    const dx = candX - animal.x;
    const dy = candY - animal.y;
    const dl = Math.hypot(dx, dy) || 1;

    const slid = {
      x: clamp(animal.x + (dx / dl) * safeR, arena.x + 6, arena.x + arena.w - 6),
      y: clamp(animal.y + (dy / dl) * safeR, arena.y + 6, arena.y + arena.h - 6),
    };

    for (const other of this.world.animals) {
      if (other.id === animal.id) continue;
      const cp = closestPointOnSegment(other.x, other.y, curLast.x, curLast.y, slid.x, slid.y);
      if (Math.hypot(other.x - cp.x, other.y - cp.y) < other.radius + 3.5) {
        return null;
      }
    }
    return slid;
  }

  findHitAnimal(a, b) {
    for (const animal of this.world.animals) {
      const cp = closestPointOnSegment(animal.x, animal.y, a.x, a.y, b.x, b.y);
      const minD = animal.radius + 3.5;
      if (Math.hypot(animal.x - cp.x, animal.y - cp.y) < minD) {
        return animal;
      }
    }
    return null;
  }

  segmentSelfIntersects(a, b) {
    const limit = this.drawPath.length - 4;
    for (let i = 0; i < limit; i++) {
      if (segmentsIntersect(this.drawPath[i], this.drawPath[i + 1], a, b)) {
        return true;
      }
    }
    return false;
  }

  onPointerUp() {
    if (!this.isPointerDown || this.phase !== 'drawing') return;
    this.isPointerDown = false;
    this.drawBlocked = false;

    if (this.drawPath.length <= 2) {
      this.drawPath = [];
      this.drawStartPost = null;
      this.drawEndTarget = null;
    }
    this.updateDrawButtons();
  }

  finishDrawing() {
    this.isPointerDown = false;
    this.phase = 'simulating';
    this.drawEndTarget = null;
    this.showHint = false;
    this.btnHint.classList.remove('active');
    this.updateDrawButtons();

    sound.playSnap();
    this.world.lockRope(this.drawPath, this.renderer.topPost, this.renderer.bottomPost);
    this.drawPath = [];

    const level = LEVELS[this.currentLevelIdx];
    this.simTotalTime = level.countdown || 5;
    this.simTimeLeft = this.simTotalTime;
    this.lastShownSecond = Math.ceil(this.simTimeLeft);
    this.countdownBadge.textContent = String(this.lastShownSecond);
    this.ringProgress.style.strokeDashoffset = '0';
    this.countdownRing.classList.remove('hidden');
  }

  triggerWin() {
    this.phase = 'win';
    this.countdownRing.classList.add('hidden');
    sound.playWin();
    this.renderer.spawnConfetti();

    const level = LEVELS[this.currentLevelIdx];
    this.completedLevels.add(level.id);
    this.saveProgress();

    this.resultRibbon.textContent = 'CHIẾN THẮNG';
    this.resultRibbon.classList.remove('lose', 'warn');
    this.resultArtImg.src = 'icons/result-win.svg';
    this.resultArtImg.alt = 'Chiến thắng qua màn';

    this.resultTitle.textContent = `Qua Màn ${level.id}!`;
    const isLast = this.currentLevelIdx === LEVELS.length - 1;
    this.resultDesc.textContent = isLast
      ? `Xuất sắc! Bạn đã chinh phục tất cả ${LEVELS.length} màn chơi!`
      : 'Đàn cừu bên Trái và đàn sói bên Phải đã được ngăn cách an toàn!';
    this.btnModalNext.textContent = isLast ? 'Chơi từ Màn 1' : 'Màn tiếp theo';
    this.btnModalNext.classList.remove('hidden');

    setTimeout(() => {
      if (this.phase === 'win') {
        this.resultOverlay.classList.remove('hidden');
      }
    }, 550);
  }

  triggerLose(reason) {
    this.phase = 'lose';
    this.countdownRing.classList.add('hidden');
    sound.playLose();

    this.resultRibbon.classList.remove('lose', 'warn');
    if (reason === 'wrong_side') {
      this.resultRibbon.textContent = 'ĐỔI NGƯỢC RỒI';
      this.resultRibbon.classList.add('warn');
      this.resultArtImg.src = 'icons/result-wrong-side.svg';
      this.resultArtImg.alt = 'Chia nhầm chuồng';
      this.resultTitle.textContent = 'Ngược chuồng rồi!';
      this.resultDesc.textContent = 'Nhớ đưa Cừu sang bên Trái và Sói sang bên Phải nhé!';
    } else if (reason === 'eaten') {
      this.resultRibbon.textContent = 'THỬ LẠI NHÉ';
      this.resultRibbon.classList.add('lose');
      this.resultArtImg.src = 'icons/result-eaten.svg';
      this.resultArtImg.alt = 'Sói đã ăn mất cừu';
      this.resultTitle.textContent = 'Cừu bị ăn mất rồi!';
      this.resultDesc.textContent = 'Vẫn còn Sói ở cùng phía với Cừu. Hãy vẽ lại khéo hơn nhé!';
    } else {
      this.resultRibbon.textContent = 'THỬ LẠI NHÉ';
      this.resultRibbon.classList.add('lose');
      this.resultArtImg.src = 'icons/result-wrong-side.svg';
      this.resultArtImg.alt = 'Chưa tách đúng chuồng';
      this.resultTitle.textContent = 'Chưa tách đúng chuồng!';
      this.resultDesc.textContent = 'Đảm bảo toàn bộ Cừu ở bên Trái và toàn bộ Sói ở bên Phải.';
    }
    this.btnModalNext.classList.add('hidden');
    this.resultOverlay.classList.remove('hidden');
  }

  update(dt) {
    this.time += dt;

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toastEl.classList.add('hidden');
      }
    }

    if (this.touchedTimer > 0) {
      this.touchedTimer -= dt;
      if (this.touchedTimer <= 0) {
        this.touchedAnimalId = null;
      }
    }

    if (this.phase === 'drawing') {
      for (const a of this.world.animals) {
        a.animPhase += dt * 3.2;
      }
    } else if (this.phase === 'simulating') {
      const { sheepEaten } = this.world.step(dt);

      // Cập nhật số Cừu còn sống trên HUD
      const aliveSheep = this.world.animals.filter((a) => a.type === 'sheep' && a.alive).length;
      this.countSheepEl.textContent = String(aliveSheep);

      if (sheepEaten && this.loseDelayTimer === 0) {
        this.loseDelayTimer = 0.85;
      }

      if (this.loseDelayTimer > 0) {
        this.loseDelayTimer -= dt;
        if (this.loseDelayTimer <= 0) {
          this.triggerLose('eaten');
          return;
        }
      } else {
        this.simTimeLeft -= dt;
        const frac = clamp(this.simTimeLeft / this.simTotalTime, 0, 1);
        this.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - frac));

        const sec = Math.max(0, Math.ceil(this.simTimeLeft));
        if (sec !== this.lastShownSecond && sec > 0) {
          this.lastShownSecond = sec;
          this.countdownBadge.textContent = String(sec);
          sound.playCountdown(sec);
        }

        if (this.simTimeLeft <= 0) {
          const res = this.world.evaluateResult();
          if (res.status === 'win') {
            this.triggerWin();
          } else {
            this.triggerLose(res.reason);
          }
        }
      }
    } else if (this.phase === 'win' || this.phase === 'lose') {
      this.world.step(dt * 0.4);
      this.renderer.updateConfetti(dt);
    }
  }

  loop(now) {
    const dt = Math.min(0.04, (now - this.lastFrame) / 1000);
    this.lastFrame = now;

    this.update(dt);

    const level = LEVELS[this.currentLevelIdx];
    this.renderer.render({
      time: this.time,
      phase: this.phase,
      world: this.world,
      drawPath: this.drawPath,
      drawBlocked: this.drawBlocked,
      isPointerDown: this.isPointerDown,
      touchedAnimalId: this.touchedAnimalId,
      drawEndTarget: this.drawEndTarget,
      showHint: this.showHint,
      hintPath: level.hintPath,
    });

    requestAnimationFrame((t) => this.loop(t));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new AnimalDivideGame();
});
