// Hệ thống hình học, vật lý sợi dây đàn hồi (Verlet) & AI động vật

export function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

// Điểm gần nhất trên đoạn thẳng AB tới điểm P
export function closestPointOnSegment(px, py, ax, ay, bx, by) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq < 1e-6) {
    return { x: ax, y: ay, t: 0 };
  }
  const t = clamp(((px - ax) * abx + (py - ay) * aby) / lenSq, 0, 1);
  return {
    x: ax + abx * t,
    y: ay + aby * t,
    t,
  };
}

// Kiểm tra 2 đoạn thẳng AB và CD có giao nhau không (không tính chung đầu mút)
export function segmentsIntersect(a, b, c, d) {
  const ccw = (p1, p2, p3) =>
    (p3.y - p1.y) * (p2.x - p1.x) > (p2.y - p1.y) * (p3.x - p1.x);
  return (
    ccw(a, c, d) !== ccw(b, c, d) &&
    ccw(a, b, c) !== ccw(a, b, d)
  );
}

// Kiểm tra điểm có nằm trong đa giác hay không (Ray Casting)
export function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect =
      yi > py !== yj > py &&
      px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Xây dựng đa giác miền BÊN TRÁI từ sợi dây (từ chốt trên -> chốt dưới) + cạnh trái sân
export function buildLeftRegionPolygon(ropeNodes, arena) {
  const poly = [];
  // Đi dọc theo sợi dây từ trên xuống dưới
  for (let i = 0; i < ropeNodes.length; i++) {
    poly.push({ x: ropeNodes[i].x, y: ropeNodes[i].y });
  }
  // Đóng vòng sang cạnh dưới-trái và trên-trái (hơi nới ra ngoài biên để không dính lỗi biên)
  const pad = 40;
  poly.push({ x: arena.x + arena.w * 0.5, y: arena.y + arena.h + pad });
  poly.push({ x: arena.x - pad, y: arena.y + arena.h + pad });
  poly.push({ x: arena.x - pad, y: arena.y - pad });
  poly.push({ x: arena.x + arena.w * 0.5, y: arena.y - pad });
  return poly;
}

export function getSideOfRope(x, y, ropeNodes, arena) {
  const poly = buildLeftRegionPolygon(ropeNodes, arena);
  return pointInPolygon(x, y, poly) ? 'left' : 'right';
}

// Lấy mẫu lại đường vẽ sao cho các đốt dây cách đều nhau
export function resamplePath(points, spacing = 11) {
  if (points.length < 2) return points.map((p) => ({ x: p.x, y: p.y }));
  const result = [{ x: points[0].x, y: points[0].y }];
  let carry = 0;

  for (let i = 1; i < points.length; i++) {
    let prev = points[i - 1];
    const curr = points[i];
    let seg = dist(prev, curr);
    if (seg < 1e-4) continue;

    while (carry + seg >= spacing) {
      const remain = spacing - carry;
      const ratio = remain / seg;
      const nx = prev.x + (curr.x - prev.x) * ratio;
      const ny = prev.y + (curr.y - prev.y) * ratio;
      result.push({ x: nx, y: ny });
      prev = { x: nx, y: ny };
      seg = dist(prev, curr);
      carry = 0;
    }
    carry += seg;
  }

  const last = points[points.length - 1];
  if (dist(result[result.length - 1], last) > 2) {
    result.push({ x: last.x, y: last.y });
  }
  return result;
}

export class PhysicsWorld {
  constructor(arena) {
    this.arena = arena; // { x, y, w, h }
    this.ropeNodes = [];
    this.ropeRadius = 6;
    this.segLen = 11;
    this.minSegLen = 4;
    this.animals = [];
    this.fights = []; // Đám mây đánh nhau
    this.dusts = [];  // Bụi chạy
    this.time = 0;
    this.bumpCooldown = 0;
    this.onBump = null;
    this.onFight = null;
  }

  initAnimals(levelAnimals) {
    const { x, y, w, h } = this.arena;
    this.animals = levelAnimals.map((a, idx) => ({
      id: idx,
      type: a.type, // 'sheep' | 'wolf'
      x: x + a.x * w,
      y: y + a.y * h,
      vx: 0,
      vy: 0,
      radius: a.type === 'wolf' ? 21 : 20,
      facing: a.type === 'wolf' ? 1 : -1,
      alive: true,
      side: null,
      scared: false,
      animPhase: Math.random() * Math.PI * 2,
      lungeTimer: Math.random() * 1.2,
    }));
    this.fights = [];
    this.dusts = [];
    this.ropeNodes = [];
    this.time = 0;
  }

  // Khóa sợi dây khi nối từ chốt trên xuống chốt dưới và bắt đầu mô phỏng
  lockRope(rawPoints, topPost, bottomPost) {
    // Đảm bảo đầu 0 luôn là topPost, đầu cuối luôn là bottomPost
    const pts = rawPoints.map((p) => ({ x: p.x, y: p.y }));
    if (dist(pts[0], bottomPost) < dist(pts[0], topPost)) {
      pts.reverse();
    }
    pts[0] = { x: topPost.x, y: topPost.y };
    pts[pts.length - 1] = { x: bottomPost.x, y: bottomPost.y };

    const sampled = resamplePath(pts, 11);
    sampled[0] = { x: topPost.x, y: topPost.y };
    sampled[sampled.length - 1] = { x: bottomPost.x, y: bottomPost.y };

    this.ropeNodes = sampled.map((p, idx) => ({
      x: p.x,
      y: p.y,
      oldX: p.x,
      oldY: p.y,
      pinned: idx === 0 || idx === sampled.length - 1,
    }));

    // Tính chiều dài đốt ban đầu và chiều dài tối thiểu để dây căng thẳng vừa khít giữa 2 chốt
    const directDist = dist(topPost, bottomPost);
    const numSegs = Math.max(1, this.ropeNodes.length - 1);
    this.segLen = 11;
    this.minSegLen = Math.max(1.8, (directDist * 1.005) / numSegs);

    // Ghi nhận phía (left / right) của từng con vật theo tô-pô ban đầu
    for (const animal of this.animals) {
      animal.side = getSideOfRope(animal.x, animal.y, this.ropeNodes, this.arena);
    }
  }

  spawnDust(x, y, count = 1) {
    for (let i = 0; i < count; i++) {
      this.dusts.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + 10 + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 28,
        vy: -10 - Math.random() * 20,
        r: 4 + Math.random() * 5,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }

  step(dt) {
    this.time += dt;
    if (this.bumpCooldown > 0) this.bumpCooldown -= dt;

    // Cập nhật hiệu ứng bụi và mây đánh nhau
    for (let i = this.dusts.length - 1; i >= 0; i--) {
      const d = this.dusts[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt;
      d.r += dt * 5;
      if (d.life <= 0) this.dusts.splice(i, 1);
    }
    for (let i = this.fights.length - 1; i >= 0; i--) {
      const f = this.fights[i];
      f.life -= dt;
      f.phase += dt * 16;
      if (f.life <= 0) this.fights.splice(i, 1);
    }

    if (this.ropeNodes.length < 2) return { sheepEaten: false };

    // 1. Co ngắn chiều dài đốt dây dần dần (hiệu ứng dây thun kéo thẳng lùa động vật!)
    if (this.segLen > this.minSegLen) {
      const shrinkSpeed = Math.max(0.8, (this.segLen - this.minSegLen) * 2.4);
      this.segLen = Math.max(this.minSegLen, this.segLen - shrinkSpeed * dt);
    }

    const subSteps = 4;
    const subDt = dt / subSteps;
    let sheepEaten = false;

    for (let s = 0; s < subSteps; s++) {
      this.stepRopeVerlet();
      this.stepAnimalAI(subDt);
      this.solveConstraints();
      const eaten = this.checkWolfCatchSheep();
      if (eaten) sheepEaten = true;
    }

    return { sheepEaten };
  }

  stepRopeVerlet() {
    const damping = 0.82;
    for (const n of this.ropeNodes) {
      if (n.pinned) continue;
      const vx = (n.x - n.oldX) * damping;
      const vy = (n.y - n.oldY) * damping;
      n.oldX = n.x;
      n.oldY = n.y;
      n.x += vx;
      n.y += vy;
    }
  }

  stepAnimalAI(dt) {
    const aliveSheep = this.animals.filter((a) => a.type === 'sheep' && a.alive);
    const wolves = this.animals.filter((a) => a.type === 'wolf' && a.alive);

    // Chỉ cho Sói lao mạnh sau khi dây đã co được một chút (0.25s) để nhìn rõ pha kéo dây
    const chaseFactor = clamp((this.time - 0.15) / 0.5, 0.25, 1);

    for (const a of this.animals) {
      if (!a.alive) continue;

      let ax = 0;
      let ay = 0;

      if (a.type === 'wolf') {
        // Tìm con cừu gần nhất (ưu tiên cừu cùng phía!)
        let target = null;
        let bestScore = Infinity;
        for (const sh of aliveSheep) {
          const d = dist(a, sh);
          const sameSideBonus = sh.side === a.side ? 0.35 : 1.0;
          const score = d * sameSideBonus;
          if (score < bestScore) {
            bestScore = score;
            target = sh;
          }
        }

        if (target) {
          const dx = target.x - a.x;
          const dy = target.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          a.lungeTimer += dt;
          // Nhịp húc mạnh hơn định kỳ giống sói đang lao vào dây
          const lunge = 1 + 0.35 * Math.max(0, Math.sin(a.lungeTimer * 6));
          const speed = (target.side === a.side ? 235 : 175) * chaseFactor * lunge;
          ax = (dx / d) * speed;
          ay = (dy / d) * speed;
          if (Math.abs(dx) > 4) a.facing = dx >= 0 ? 1 : -1;
        }
      } else {
        // Cừu: kiểm tra sói gần nhất
        let nearestWolf = null;
        let nearestDist = Infinity;
        let sameSideThreat = false;

        for (const w of wolves) {
          const d = dist(a, w);
          if (w.side === a.side) sameSideThreat = true;
          if (d < nearestDist) {
            nearestDist = d;
            nearestWolf = w;
          }
        }

        a.scared = sameSideThreat || nearestDist < 130;

        if (nearestWolf && (sameSideThreat || nearestDist < 140)) {
          const dx = a.x - nearestWolf.x;
          const dy = a.y - nearestWolf.y;
          const d = Math.hypot(dx, dy) || 1;
          const fleeSpeed = sameSideThreat ? 145 : 75;
          ax = (dx / d) * fleeSpeed;
          ay = (dy / d) * fleeSpeed;
          if (Math.abs(dx) > 4) a.facing = dx >= 0 ? 1 : -1;
        } else {
          // Đi dạo nhẹ nhàng khi an toàn
          ax = Math.cos(this.time * 1.4 + a.id * 2.1) * 18;
          ay = Math.sin(this.time * 1.7 + a.id * 1.3) * 18;
        }
      }

      // Hòa vận tốc mượt
      a.vx = a.vx * 0.84 + ax * 0.16;
      a.vy = a.vy * 0.84 + ay * 0.16;
      a.x += a.vx * dt;
      a.y += a.vy * dt;

      const spd = Math.hypot(a.vx, a.vy);
      a.animPhase += dt * (3 + spd * 0.08);

      if (spd > 85 && Math.random() < 0.06) {
        this.spawnDust(a.x, a.y, 1);
      }
    }
  }

  solveConstraints() {
    const nodes = this.ropeNodes;
    const { x: ax, y: ay, w: aw, h: ah } = this.arena;
    const pad = 6;
    const iterations = 10;

    for (let iter = 0; iter < iterations; iter++) {
      // A. Ràng buộc độ dài từng đoạn dây
      for (let i = 0; i < nodes.length - 1; i++) {
        const p1 = nodes[i];
        const p2 = nodes[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const d = Math.hypot(dx, dy) || 1e-4;
        const diff = (d - this.segLen) / d;

        if (p1.pinned && p2.pinned) continue;
        if (p1.pinned) {
          p2.x -= dx * diff;
          p2.y -= dy * diff;
        } else if (p2.pinned) {
          p1.x += dx * diff;
          p1.y += dy * diff;
        } else {
          p1.x += dx * diff * 0.5;
          p1.y += dy * diff * 0.5;
          p2.x -= dx * diff * 0.5;
          p2.y -= dy * diff * 0.5;
        }
      }

      // B. Giữ các đốt dây bên trong hàng rào
      for (let i = 1; i < nodes.length - 1; i++) {
        const n = nodes[i];
        n.x = clamp(n.x, ax + pad, ax + aw - pad);
        n.y = clamp(n.y, ay + pad, ay + ah - pad);
      }

      // C. Va chạm Dây <-> Động vật
      for (const animal of this.animals) {
        if (!animal.alive) continue;
        const minDist = animal.radius + this.ropeRadius;

        for (let i = 0; i < nodes.length - 1; i++) {
          const p1 = nodes[i];
          const p2 = nodes[i + 1];
          const cp = closestPointOnSegment(animal.x, animal.y, p1.x, p1.y, p2.x, p2.y);
          let dx = animal.x - cp.x;
          let dy = animal.y - cp.y;
          let d = Math.hypot(dx, dy);

          if (d < minDist) {
            if (d < 1e-4) {
              // Dùng pháp tuyến đoạn dây nếu trùng tâm
              const sx = p2.x - p1.x;
              const sy = p2.y - p1.y;
              const sl = Math.hypot(sx, sy) || 1;
              // Bên trái của đường đi từ trên xuống có pháp tuyến (-sy, sx) hoặc (sy, -sx)
              dx = animal.side === 'left' ? -sy / sl : sy / sl;
              dy = animal.side === 'left' ? sx / sl : -sx / sl;
              d = 1;
            }
            const overlap = minDist - d;
            const nx = dx / d;
            const ny = dy / d;

            // Tỷ lệ đẩy: dây đẩy động vật 65%, động vật làm cong dây 35%
            const animalPush = 0.65;
            const ropePush = 0.35;

            animal.x += nx * overlap * animalPush;
            animal.y += ny * overlap * animalPush;

            const w1 = 1 - cp.t;
            const w2 = cp.t;
            if (!p1.pinned) {
              p1.x -= nx * overlap * ropePush * w1;
              p1.y -= ny * overlap * ropePush * w1;
            }
            if (!p2.pinned) {
              p2.x -= nx * overlap * ropePush * w2;
              p2.y -= ny * overlap * ropePush * w2;
            }

            // Âm thanh nhẹ khi sói húc mạnh vào dây
            if (animal.type === 'wolf' && overlap > 2.2 && this.bumpCooldown <= 0) {
              this.bumpCooldown = 0.35;
              if (this.onBump) this.onBump();
            }
          }
        }
      }

      // D. Va chạm Động vật <-> Động vật
      for (let i = 0; i < this.animals.length; i++) {
        const a = this.animals[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < this.animals.length; j++) {
          const b = this.animals[j];
          if (!b.alive) continue;
          // Nếu 1 sói + 1 cừu cùng phía thì cho phép chạm nhau để kích hoạt ăn thịt
          if (a.type !== b.type && a.side === b.side) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1e-4;
          const minD = a.radius + b.radius + 1;
          if (d < minD) {
            const push = (minD - d) * 0.5;
            const nx = dx / d;
            const ny = dy / d;
            a.x -= nx * push;
            a.y -= ny * push;
            b.x += nx * push;
            b.y += ny * push;
          }
        }
      }

      // E. Giữ động vật bên trong hàng rào
      for (const a of this.animals) {
        if (!a.alive) continue;
        a.x = clamp(a.x, ax + a.radius + 2, ax + aw - a.radius - 2);
        a.y = clamp(a.y, ay + a.radius + 2, ay + ah - a.radius - 2);
      }
    }

    // F. BẢO HIỂM TÔ-PÔ: Đảm bảo 100% không con vật nào bị ép xuyên qua sợi dây!
    const leftPoly = buildLeftRegionPolygon(nodes, this.arena);
    for (const a of this.animals) {
      if (!a.alive || !a.side) continue;
      const nowSide = pointInPolygon(a.x, a.y, leftPoly) ? 'left' : 'right';
      if (nowSide !== a.side) {
        // Tìm điểm gần nhất trên dây để kéo con vật trở về đúng phía của nó
        let bestDist = Infinity;
        let bestPt = null;
        let bestIdx = 0;
        for (let i = 0; i < nodes.length - 1; i++) {
          const cp = closestPointOnSegment(a.x, a.y, nodes[i].x, nodes[i].y, nodes[i + 1].x, nodes[i + 1].y);
          const d = Math.hypot(a.x - cp.x, a.y - cp.y);
          if (d < bestDist) {
            bestDist = d;
            bestPt = cp;
            bestIdx = i;
          }
        }
        if (bestPt) {
          // Đẩy con vật qua bên kia sợi dây (trở lại phía đúng) và kéo dây lùi nhẹ
          const dx = bestPt.x - a.x;
          const dy = bestPt.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const targetOffset = a.radius + this.ropeRadius + 2;
          a.x = clamp(bestPt.x + (dx / d) * targetOffset, ax + a.radius + 2, ax + aw - a.radius - 2);
          a.y = clamp(bestPt.y + (dy / d) * targetOffset, ay + a.radius + 2, ay + ah - a.radius - 2);

          const p1 = nodes[bestIdx];
          const p2 = nodes[bestIdx + 1];
          if (!p1.pinned) {
            p1.x -= (dx / d) * 4;
            p1.y -= (dy / d) * 4;
          }
          if (!p2.pinned) {
            p2.x -= (dx / d) * 4;
            p2.y -= (dy / d) * 4;
          }
        }
      }
    }
  }

  checkWolfCatchSheep() {
    let eaten = false;
    for (const w of this.animals) {
      if (w.type !== 'wolf' || !w.alive) continue;
      for (const s of this.animals) {
        if (s.type !== 'sheep' || !s.alive) continue;
        if (w.side !== s.side) continue; // Khác phía thì không ăn được
        const d = dist(w, s);
        if (d < w.radius + s.radius - 2) {
          s.alive = false;
          eaten = true;
          this.fights.push({
            x: (w.x + s.x) * 0.5,
            y: (w.y + s.y) * 0.5,
            life: 1.2,
            maxLife: 1.2,
            phase: 0,
          });
          if (this.onFight) this.onFight();
        }
      }
    }
    return eaten;
  }

  // Đánh giá kết quả cuối cùng khi hết giờ đếm ngược
  evaluateResult() {
    const aliveSheep = this.animals.filter((a) => a.type === 'sheep' && a.alive);
    const totalSheep = this.animals.filter((a) => a.type === 'sheep').length;
    if (aliveSheep.length < totalSheep) {
      return { status: 'lose', reason: 'eaten' };
    }

    const leftPoly = buildLeftRegionPolygon(this.ropeNodes, this.arena);
    let sheepLeft = 0, sheepRight = 0;
    let wolfLeft = 0, wolfRight = 0;

    for (const a of this.animals) {
      if (!a.alive) continue;
      const side = pointInPolygon(a.x, a.y, leftPoly) ? 'left' : 'right';
      if (a.type === 'sheep') {
        if (side === 'left') sheepLeft++;
        else sheepRight++;
      } else {
        if (side === 'left') wolfLeft++;
        else wolfRight++;
      }
    }

    if (sheepRight === 0 && wolfLeft === 0) {
      return { status: 'win' };
    }
    if (sheepLeft === 0 && wolfRight === 0) {
      return { status: 'lose', reason: 'wrong_side' };
    }
    return { status: 'lose', reason: 'mixed' };
  }
}
