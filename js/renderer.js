// Renderer Canvas 2D phong cách hoạt hình nông trại giống video

export class GameRenderer {
  constructor(canvas, worldSize = 600) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.size = worldSize;
    this.arena = {
      x: 56,
      y: 72,
      w: worldSize - 112,
      h: worldSize - 118,
    };
    this.topPost = { x: this.arena.x + this.arena.w * 0.5, y: this.arena.y };
    this.bottomPost = { x: this.arena.x + this.arena.w * 0.5, y: this.arena.y + this.arena.h };

    // Tạo vài hạt cỏ và sỏi cố định cho sân nhìn sinh động
    this.sandSpecks = [];
    for (let i = 0; i < 42; i++) {
      this.sandSpecks.push({
        x: this.arena.x + 16 + Math.random() * (this.arena.w - 32),
        y: this.arena.y + 16 + Math.random() * (this.arena.h - 32),
        r: 1.5 + Math.random() * 2.5,
        alpha: 0.12 + Math.random() * 0.14,
      });
    }
    this.grassTufts = [];
    for (let i = 0; i < 24; i++) {
      // Đặt rải rác ngoài viền hàng rào
      const side = i % 4;
      let gx, gy;
      if (side === 0) { gx = 10 + Math.random() * (worldSize - 20); gy = 14 + Math.random() * 26; }
      else if (side === 1) { gx = 10 + Math.random() * (worldSize - 20); gy = worldSize - 10 - Math.random() * 24; }
      else if (side === 2) { gx = 8 + Math.random() * 28; gy = 60 + Math.random() * (worldSize - 100); }
      else { gx = worldSize - 8 - Math.random() * 28; gy = 60 + Math.random() * (worldSize - 100); }
      this.grassTufts.push({ x: gx, y: gy, s: 5 + Math.random() * 4 });
    }

    this.confetti = [];
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.scale = (rect.width * dpr) / this.size;
  }

  spawnConfetti() {
    this.confetti = [];
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ffffff'];
    for (let i = 0; i < 75; i++) {
      this.confetti.push({
        x: this.size * 0.5 + (Math.random() - 0.5) * 180,
        y: this.size * 0.35 + (Math.random() - 0.5) * 80,
        vx: (Math.random() - 0.5) * 320,
        vy: -140 - Math.random() * 240,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 12,
        w: 7 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 2.8,
      });
    }
  }

  updateConfetti(dt) {
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.vy += 420 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vrot * dt;
      c.life -= dt;
      if (c.life <= 0) this.confetti.splice(i, 1);
    }
  }

  render(state) {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.scale, this.scale);

    // 1. Nền cỏ xanh
    this.drawGrassBackground(ctx, state.time);

    // 2. Sân cát vàng ấm
    this.drawSandArena(ctx);

    // 3. Đường gợi ý (nếu bật)
    if (state.showHint && state.hintPath) {
      this.drawHintPath(ctx, state.hintPath, state.time);
    }

    // 4. Hàng rào gỗ bao quanh
    this.drawWoodenFence(ctx);

    // 5. Biển hiệu Cừu (trái) & Sói (phải)
    this.drawSignposts(ctx, state);

    // 6. Bụi chạy
    this.drawDusts(ctx, state.world.dusts);

    // 7. Sợi dây (đang vẽ hoặc đang mô phỏng vật lý)
    if (state.phase === 'drawing' && state.drawPath.length > 0) {
      this.drawRopePolyline(ctx, state.drawPath, state.drawBlocked ? '#c92a2a' : '#5a2e10', true);
    } else if (state.world.ropeNodes.length > 1) {
      this.drawRopePolyline(ctx, state.world.ropeNodes, '#5a2e10', false);
    }

    // 8. Chốt gỗ trên và dưới
    this.drawPost(ctx, this.topPost.x, this.topPost.y, state.phase === 'drawing' && state.drawPath.length === 0, state.time, state.drawEndTarget === 'top');
    this.drawPost(ctx, this.bottomPost.x, this.bottomPost.y, false, state.time, state.drawEndTarget === 'bottom');

    // 9. Vẽ động vật (sắp xếp theo y để có chiều sâu tự nhiên)
    const sortedAnimals = [...state.world.animals]
      .filter((a) => a.alive)
      .sort((a, b) => a.y - b.y);
    for (const a of sortedAnimals) {
      if (state.touchedAnimalId === a.id && state.phase === 'drawing') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + 7, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#f59e0b';
        ctx.stroke();
        ctx.restore();
      }
      if (a.type === 'sheep') {
        this.drawSheep(ctx, a, state.time);
      } else {
        this.drawWolf(ctx, a, state.time);
      }
    }

    // 10. Đám mây đánh nhau cartoon
    for (const f of state.world.fights) {
      this.drawFightCloud(ctx, f);
    }

    // 11. Đầu dây đang vẽ / chờ vẽ tiếp
    if (state.phase === 'drawing' && state.drawPath.length > 1) {
      const tip = state.drawPath[state.drawPath.length - 1];
      const waiting = !state.isPointerDown;
      ctx.save();
      if (waiting) {
        const pulseR = 19 + Math.sin(state.time * 6) * 4;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.34)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#f59e0b';
        ctx.stroke();

        // Nút tròn đầu dây sáng nổi bật
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#fef3c7';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#78350f';
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 13, 0, Math.PI * 2);
        ctx.fillStyle = state.drawBlocked ? 'rgba(239, 68, 68, 0.35)' : 'rgba(255, 224, 130, 0.45)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = state.drawBlocked ? '#ef4444' : '#78350f';
        ctx.stroke();
      }
      ctx.restore();
    }

    // 12. Pháo giấy khi chiến thắng
    this.drawConfetti(ctx);

    ctx.restore();
  }

  drawGrassBackground(ctx, time) {
    ctx.fillStyle = '#48c736';
    ctx.fillRect(0, 0, this.size, this.size);

    // Cụm cỏ nhẹ nhàng
    ctx.strokeStyle = '#36a827';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (const g of this.grassTufts) {
      const sway = Math.sin(time * 2 + g.x * 0.05) * 1.5;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x - g.s * 0.5 + sway, g.y - g.s);
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x + g.s * 0.4 + sway, g.y - g.s * 0.9);
      ctx.stroke();
    }
  }

  drawSandArena(ctx) {
    const { x, y, w, h } = this.arena;
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, '#ebd093');
    grad.addColorStop(1, '#dfc07c');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Viền bóng đổ trong sân sát hàng rào
    ctx.strokeStyle = 'rgba(130, 88, 34, 0.18)';
    ctx.lineWidth = 8;
    ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);

    // Chấm sỏi nhỏ
    for (const sp of this.sandSpecks) {
      ctx.fillStyle = `rgba(145, 102, 42, ${sp.alpha})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawHintPath(ctx, hintPath, time) {
    const { x, y, w, h } = this.arena;
    ctx.save();
    ctx.beginPath();
    hintPath.forEach((p, idx) => {
      const px = x + p.x * w;
      const py = y + p.y * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([12, 12]);
    ctx.lineDashOffset = -time * 36;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(217, 119, 6, 0.65)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  drawWoodenFence(ctx) {
    const { x, y, w, h } = this.arena;
    const railColor = '#d49a57';
    const railDark = '#a86f32';
    const outline = '#47260d';

    // Thanh ngang trên/dưới & thanh dọc trái/phải
    ctx.save();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = outline;

    const drawBar = (bx, by, bw, bh) => {
      ctx.fillStyle = railColor;
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = railDark;
      if (bw > bh) ctx.fillRect(bx, by + bh * 0.62, bw, bh * 0.38);
      else ctx.fillRect(bx + bw * 0.62, by, bw * 0.38, bh);
      ctx.strokeRect(bx, by, bw, bh);
    };

    // 4 cạnh hàng rào
    drawBar(x - 10, y - 10, w + 20, 12);
    drawBar(x - 10, y + h - 2, w + 20, 12);
    drawBar(x - 10, y - 8, 12, h + 16);
    drawBar(x + w - 2, y - 8, 12, h + 16);

    // Các trụ cọc gỗ dọc theo 4 cạnh
    const drawStake = (sx, sy) => {
      ctx.fillStyle = '#c48341';
      ctx.beginPath();
      ctx.roundRect(sx - 7, sy - 7, 14, 14, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e6b174';
      ctx.fillRect(sx - 4, sy - 4, 5, 5);
    };

    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      drawStake(x + t * w, y - 4);
      drawStake(x + t * w, y + h + 4);
    }
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      drawStake(x - 4, y + t * h);
      drawStake(x + w + 4, y + t * h);
    }
    ctx.restore();
  }

  drawSignposts(ctx, state) {
    const leftX = this.arena.x + this.arena.w * 0.25;
    const rightX = this.arena.x + this.arena.w * 0.75;
    const signY = 34;

    this.drawSingleSign(ctx, leftX, signY, 'sheep', state);
    this.drawSingleSign(ctx, rightX, signY, 'wolf', state);
  }

  drawSingleSign(ctx, cx, cy, type) {
    ctx.save();
    // Chân cọc biển
    ctx.fillStyle = '#8b5225';
    ctx.strokeStyle = '#47260d';
    ctx.lineWidth = 2.2;
    ctx.fillRect(cx - 5, cy + 16, 10, 18);
    ctx.strokeRect(cx - 5, cy + 16, 10, 18);

    // Bảng gỗ vuông bo góc
    ctx.fillStyle = '#e7c38a';
    ctx.beginPath();
    ctx.roundRect(cx - 32, cy - 24, 64, 46, 8);
    ctx.fill();
    ctx.stroke();

    // Khung trong
    ctx.fillStyle = '#f5dfb8';
    ctx.beginPath();
    ctx.roundRect(cx - 26, cy - 18, 52, 34, 5);
    ctx.fill();

    // Vẽ biểu tượng đầu Cừu hoặc đầu Sói lên biển
    if (type === 'sheep') {
      // Đầu cừu mini
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#3b2b20';
      ctx.lineWidth = 1.8;
      // Bông trắng
      const puffs = [[-8, -5], [0, -8], [8, -5], [-10, 2], [10, 2], [0, 5]];
      ctx.beginPath();
      for (const [px, py] of puffs) {
        ctx.moveTo(cx + px + 7, cy + py);
        ctx.arc(cx + px, cy + py, 7, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();
      // Mặt cừu
      ctx.fillStyle = '#f3d1b0';
      ctx.beginPath();
      ctx.ellipse(cx + 3, cy + 2, 7.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Mắt
      ctx.fillStyle = '#1f1610';
      ctx.beginPath();
      ctx.arc(cx + 2, cy + 1, 1.4, 0, Math.PI * 2);
      ctx.arc(cx + 6.5, cy + 1, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Đầu sói mini
      ctx.fillStyle = '#6e849c';
      ctx.strokeStyle = '#242e38';
      ctx.lineWidth = 1.8;
      // Tai nhọn
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 4);
      ctx.lineTo(cx - 12, cy - 15);
      ctx.lineTo(cx - 2, cy - 8);
      ctx.moveTo(cx + 2, cy - 8);
      ctx.lineTo(cx + 10, cy - 15);
      ctx.lineTo(cx + 10, cy - 4);
      ctx.fill();
      ctx.stroke();
      // Mặt sói
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Mõm
      ctx.fillStyle = '#b9c8d8';
      ctx.beginPath();
      ctx.ellipse(cx - 6, cy + 4, 7, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Mũi đen
      ctx.fillStyle = '#1b2229';
      ctx.beginPath();
      ctx.arc(cx - 12, cy + 3, 2.2, 0, Math.PI * 2);
      ctx.fill();
      // Mắt vàng dữ tợn
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx - 2, cy - 1, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy - 1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(cx - 2.3, cy - 1, 1.1, 0, Math.PI * 2);
      ctx.arc(cx + 4.7, cy - 1, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawPost(ctx, x, y, pulse, time, highlightTarget) {
    ctx.save();
    if (pulse || highlightTarget) {
      const r = 18 + Math.sin(time * 6) * 4;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = highlightTarget
        ? 'rgba(34, 197, 94, 0.32)'
        : 'rgba(251, 191, 36, 0.35)';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = highlightTarget ? '#16a34a' : '#f59e0b';
      ctx.stroke();
    }

    // Chốt gỗ trụ tròn nổi bật
    ctx.fillStyle = '#7c4318';
    ctx.strokeStyle = '#3b1c07';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 12, 20, 24, 6);
    ctx.fill();
    ctx.stroke();

    // Mặt trên chốt
    ctx.fillStyle = '#b9773f';
    ctx.beginPath();
    ctx.ellipse(x, y - 6, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawRopePolyline(ctx, pts, color, isDrawing) {
    if (pts.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Bóng đổ dưới dây
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y + 4);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y + 4);
    }
    ctx.strokeStyle = 'rgba(65, 38, 12, 0.28)';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Viền đậm bên ngoài dây
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = '#2d1405';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Thân dây màu nâu đậm
    ctx.strokeStyle = color;
    ctx.lineWidth = 9.5;
    ctx.stroke();

    // Đường sáng mảnh tạo độ tròn 3D cho dây
    ctx.strokeStyle = isDrawing ? '#a46434' : '#8d5327';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  drawSheep(ctx, a, time) {
    ctx.save();
    const bob = Math.sin(a.animPhase) * (a.scared ? 2.6 : 1.3);
    const legSwing = Math.sin(a.animPhase * 1.4) * 3.5;

    ctx.translate(a.x, a.y);

    // Bóng dưới chân
    ctx.fillStyle = 'rgba(80, 56, 22, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 15, 17, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(a.facing, 1);
    ctx.translate(0, bob);

    // 4 chân nhỏ
    ctx.strokeStyle = '#3b2b20';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 7); ctx.lineTo(-9 - legSwing * 0.4, 15);
    ctx.moveTo(-2, 8); ctx.lineTo(-2 + legSwing * 0.4, 16);
    ctx.moveTo(5, 8);  ctx.lineTo(5 - legSwing * 0.4, 16);
    ctx.moveTo(10, 7); ctx.lineTo(11 + legSwing * 0.4, 15);
    ctx.stroke();

    // Thân len trắng bông xù
    ctx.fillStyle = '#fcfaf5';
    ctx.strokeStyle = '#3b2b20';
    ctx.lineWidth = 2.2;
    const puffs = [
      [-10, -3, 9.5],
      [-2, -9, 10.5],
      [7, -6, 9.5],
      [-12, 4, 8.5],
      [0, 5, 10],
      [10, 3, 9],
    ];
    ctx.beginPath();
    for (const [px, py, pr] of puffs) {
      ctx.moveTo(px + pr, py);
      ctx.arc(px, py, pr, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Che đường viền bên trong để thân len liền khối mềm mại
    ctx.fillStyle = '#fcfaf5';
    ctx.beginPath();
    ctx.ellipse(-1, -1, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tai cừu
    ctx.fillStyle = '#ecc5a0';
    ctx.beginPath();
    ctx.ellipse(9, -6, 5.5, 3, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Đầu cừu
    ctx.fillStyle = '#f3d1b0';
    ctx.beginPath();
    ctx.ellipse(13, -1, 8.5, 7, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Chỏm len trên trán
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(11, -7, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Mắt
    if (a.scared) {
      // Mắt trợn tròn hoảng hốt
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(16, -2, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(16.6, -2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#1f1610';
      ctx.beginPath();
      ctx.arc(16, -2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Miệng nhỏ
    ctx.strokeStyle = '#6b4734';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (a.scared) {
      ctx.arc(18, 2.5, 1.8, 0, Math.PI * 2);
    } else {
      ctx.arc(17.5, 2, 2, 0.1, Math.PI - 0.1);
    }
    ctx.stroke();

    ctx.restore();
  }

  drawWolf(ctx, a, time) {
    ctx.save();
    const runBob = Math.sin(a.animPhase * 1.1) * 2.5;
    const legSwing = Math.sin(a.animPhase * 1.5) * 5;

    ctx.translate(a.x, a.y);

    // Bóng dưới chân
    ctx.fillStyle = 'rgba(70, 48, 20, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 17, 19, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(a.facing, 1);
    ctx.translate(0, runBob);

    ctx.strokeStyle = '#232d38';
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';

    // Đuôi xù vẫy
    const tailWag = Math.sin(time * 10 + a.id) * 0.25;
    ctx.save();
    ctx.translate(-14, 1);
    ctx.rotate(-0.4 + tailWag);
    ctx.fillStyle = '#5c728a';
    ctx.beginPath();
    ctx.ellipse(-6, -2, 9, 4.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Chân sói
    ctx.strokeStyle = '#232d38';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-9, 7); ctx.lineTo(-11 - legSwing * 0.5, 16);
    ctx.moveTo(-3, 8); ctx.lineTo(-3 + legSwing * 0.5, 16);
    ctx.moveTo(6, 8);  ctx.lineTo(6 - legSwing * 0.5, 16);
    ctx.moveTo(11, 7); ctx.lineTo(13 + legSwing * 0.5, 16);
    ctx.stroke();

    // Thân sói
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#6f87a1';
    ctx.beginPath();
    ctx.ellipse(-1, 2, 15, 10.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bụng sáng màu
    ctx.fillStyle = '#bac9d9';
    ctx.beginPath();
    ctx.ellipse(0, 5.5, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tai nhọn
    ctx.fillStyle = '#5c728a';
    ctx.beginPath();
    ctx.moveTo(4, -9);
    ctx.lineTo(2, -21);
    ctx.lineTo(10, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(10, -10);
    ctx.lineTo(14, -21);
    ctx.lineTo(17, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Đầu sói
    ctx.fillStyle = '#6f87a1';
    ctx.beginPath();
    ctx.ellipse(10, -6, 10.5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Mõm nhọn
    ctx.fillStyle = '#c5d2e0';
    ctx.beginPath();
    ctx.ellipse(18, -3, 8, 4.8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Răng nanh trắng
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(16, 0.5);
    ctx.lineTo(18, 4);
    ctx.lineTo(20, 0.5);
    ctx.fill();

    // Mũi đen
    ctx.fillStyle = '#182026';
    ctx.beginPath();
    ctx.arc(25, -4, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Mắt vàng hung dữ + lông mày cau
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(13.5, -8, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(14.3, -8, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1c242b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, -12);
    ctx.lineTo(16.5, -9.8);
    ctx.stroke();

    ctx.restore();
  }

  drawDusts(ctx, dusts) {
    for (const d of dusts) {
      const alpha = Math.max(0, (d.life / d.maxLife) * 0.55);
      ctx.fillStyle = `rgba(255, 248, 232, ${alpha})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawFightCloud(ctx, f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    const scale = 0.85 + Math.sin(f.phase) * 0.14;
    ctx.scale(scale, scale);

    // Đám mây đánh nhau hoạt hình
    ctx.fillStyle = '#fff9eb';
    ctx.strokeStyle = '#5c4630';
    ctx.lineWidth = 2.5;
    const puffs = [
      [0, -14, 15],
      [15, -5, 14],
      [12, 11, 14],
      [-5, 14, 15],
      [-16, 4, 14],
      [-12, -10, 14],
    ];
    ctx.beginPath();
    for (const [px, py, pr] of puffs) {
      const jx = Math.cos(f.phase + px) * 2.5;
      const jy = Math.sin(f.phase + py) * 2.5;
      ctx.moveTo(px + jx + pr, py + jy);
      ctx.arc(px + jx, py + jy, pr, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Vài tia sét / sao đánh nhau
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💥', Math.cos(f.phase * 0.7) * 6, Math.sin(f.phase * 0.7) * 6);
    ctx.restore();
  }

  drawConfetti(ctx) {
    for (const c of this.confetti) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.globalAlpha = Math.min(1, c.life);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
      ctx.restore();
    }
  }
}
