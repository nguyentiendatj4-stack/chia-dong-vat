// 199 màn chơi: 10 màn khởi đầu thủ công + 189 màn sinh có độ khó tăng dần rõ rệt & KHÔNG trùng lặp
// Luật: Cừu (sheep) về bên TRÁI, Sói (wolf) về bên PHẢI.

const HANDCRAFTED_LEVELS = [
  {
    id: 1,
    name: 'Khởi động chữ S',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.23, y: 0.30 },
      { type: 'wolf', x: 0.44, y: 0.33 },
      { type: 'wolf', x: 0.35, y: 0.52 },
      { type: 'sheep', x: 0.56, y: 0.61 },
      { type: 'sheep', x: 0.72, y: 0.75 },
      { type: 'sheep', x: 0.70, y: 0.43 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.13 },
      { x: 0.12, y: 0.16 },
      { x: 0.10, y: 0.48 },
      { x: 0.28, y: 0.66 },
      { x: 0.51, y: 0.48 },
      { x: 0.72, y: 0.27 },
      { x: 0.88, y: 0.42 },
      { x: 0.87, y: 0.84 },
      { x: 0.50, y: 0.91 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 2,
    name: 'Hai hàng so le',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.25, y: 0.25 },
      { type: 'sheep', x: 0.75, y: 0.26 },
      { type: 'sheep', x: 0.26, y: 0.52 },
      { type: 'wolf', x: 0.74, y: 0.54 },
      { type: 'wolf', x: 0.28, y: 0.78 },
      { type: 'sheep', x: 0.74, y: 0.80 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.10 },
      { x: 0.10, y: 0.11 },
      { x: 0.10, y: 0.37 },
      { x: 0.58, y: 0.37 },
      { x: 0.58, y: 0.12 },
      { x: 0.90, y: 0.12 },
      { x: 0.90, y: 0.40 },
      { x: 0.52, y: 0.44 },
      { x: 0.52, y: 0.65 },
      { x: 0.12, y: 0.65 },
      { x: 0.12, y: 0.91 },
      { x: 0.56, y: 0.91 },
      { x: 0.56, y: 0.68 },
      { x: 0.90, y: 0.68 },
      { x: 0.90, y: 0.94 },
      { x: 0.50, y: 0.96 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 3,
    name: 'Gọng kìm',
    countdown: 5,
    animals: [
      { type: 'sheep', x: 0.30, y: 0.25 },
      { type: 'sheep', x: 0.72, y: 0.30 },
      { type: 'wolf', x: 0.50, y: 0.48 },
      { type: 'wolf', x: 0.26, y: 0.62 },
      { type: 'sheep', x: 0.72, y: 0.72 },
      { type: 'wolf', x: 0.42, y: 0.80 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.12 },
      { x: 0.86, y: 0.16 },
      { x: 0.86, y: 0.44 },
      { x: 0.58, y: 0.35 },
      { x: 0.28, y: 0.42 },
      { x: 0.12, y: 0.58 },
      { x: 0.15, y: 0.89 },
      { x: 0.56, y: 0.91 },
      { x: 0.60, y: 0.58 },
      { x: 0.86, y: 0.58 },
      { x: 0.86, y: 0.86 },
      { x: 0.50, y: 0.96 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 4,
    name: 'Giải cứu vòng vây',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.30, y: 0.24 },
      { type: 'wolf', x: 0.70, y: 0.24 },
      { type: 'wolf', x: 0.28, y: 0.76 },
      { type: 'wolf', x: 0.72, y: 0.76 },
      { type: 'sheep', x: 0.50, y: 0.42 },
      { type: 'sheep', x: 0.42, y: 0.56 },
      { type: 'sheep', x: 0.58, y: 0.56 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.12 },
      { x: 0.14, y: 0.14 },
      { x: 0.14, y: 0.36 },
      { x: 0.66, y: 0.36 },
      { x: 0.73, y: 0.65 },
      { x: 0.38, y: 0.66 },
      { x: 0.14, y: 0.66 },
      { x: 0.14, y: 0.89 },
      { x: 0.50, y: 0.92 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 5,
    name: 'Đổi chỗ hoàn hảo',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.20, y: 0.24 },
      { type: 'wolf', x: 0.35, y: 0.42 },
      { type: 'wolf', x: 0.20, y: 0.62 },
      { type: 'wolf', x: 0.36, y: 0.79 },
      { type: 'sheep', x: 0.78, y: 0.22 },
      { type: 'sheep', x: 0.64, y: 0.41 },
      { type: 'sheep', x: 0.80, y: 0.60 },
      { type: 'sheep', x: 0.64, y: 0.79 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.11 },
      { x: 0.10, y: 0.12 },
      { x: 0.09, y: 0.89 },
      { x: 0.48, y: 0.89 },
      { x: 0.51, y: 0.14 },
      { x: 0.90, y: 0.14 },
      { x: 0.91, y: 0.89 },
      { x: 0.50, y: 0.94 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 6,
    name: 'Hình thoi',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.50, y: 0.22 },
      { type: 'wolf', x: 0.22, y: 0.50 },
      { type: 'wolf', x: 0.78, y: 0.50 },
      { type: 'wolf', x: 0.50, y: 0.78 },
      { type: 'sheep', x: 0.24, y: 0.24 },
      { type: 'sheep', x: 0.76, y: 0.24 },
      { type: 'sheep', x: 0.24, y: 0.76 },
      { type: 'sheep', x: 0.76, y: 0.76 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.37, y: 0.14 },
      { x: 0.37, y: 0.36 },
      { x: 0.63, y: 0.36 },
      { x: 0.63, y: 0.12 },
      { x: 0.90, y: 0.12 },
      { x: 0.90, y: 0.38 },
      { x: 0.64, y: 0.39 },
      { x: 0.64, y: 0.62 },
      { x: 0.37, y: 0.62 },
      { x: 0.36, y: 0.39 },
      { x: 0.10, y: 0.39 },
      { x: 0.10, y: 0.62 },
      { x: 0.37, y: 0.65 },
      { x: 0.37, y: 0.90 },
      { x: 0.63, y: 0.90 },
      { x: 0.64, y: 0.64 },
      { x: 0.90, y: 0.64 },
      { x: 0.90, y: 0.91 },
      { x: 0.50, y: 0.95 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 7,
    name: 'Hai hòn đảo',
    countdown: 5,
    animals: [
      { type: 'wolf', x: 0.24, y: 0.24 },
      { type: 'sheep', x: 0.44, y: 0.24 },
      { type: 'wolf', x: 0.68, y: 0.24 },
      { type: 'sheep', x: 0.84, y: 0.24 },
      { type: 'sheep', x: 0.20, y: 0.74 },
      { type: 'wolf', x: 0.38, y: 0.74 },
      { type: 'sheep', x: 0.62, y: 0.74 },
      { type: 'wolf', x: 0.82, y: 0.74 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.09 },
      { x: 0.11, y: 0.10 },
      { x: 0.11, y: 0.38 },
      { x: 0.34, y: 0.38 },
      { x: 0.34, y: 0.13 },
      { x: 0.56, y: 0.13 },
      { x: 0.56, y: 0.39 },
      { x: 0.76, y: 0.39 },
      { x: 0.76, y: 0.12 },
      { x: 0.94, y: 0.12 },
      { x: 0.94, y: 0.46 },
      { x: 0.49, y: 0.48 },
      { x: 0.49, y: 0.60 },
      { x: 0.30, y: 0.60 },
      { x: 0.30, y: 0.89 },
      { x: 0.50, y: 0.89 },
      { x: 0.51, y: 0.60 },
      { x: 0.73, y: 0.60 },
      { x: 0.73, y: 0.91 },
      { x: 0.50, y: 0.95 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 8,
    name: 'Đường chéo tử thần',
    countdown: 6,
    animals: [
      { type: 'sheep', x: 0.22, y: 0.20 },
      { type: 'wolf', x: 0.48, y: 0.22 },
      { type: 'sheep', x: 0.78, y: 0.24 },
      { type: 'wolf', x: 0.24, y: 0.48 },
      { type: 'sheep', x: 0.52, y: 0.50 },
      { type: 'wolf', x: 0.78, y: 0.52 },
      { type: 'sheep', x: 0.24, y: 0.78 },
      { type: 'wolf', x: 0.52, y: 0.78 },
      { type: 'sheep', x: 0.78, y: 0.78 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.36, y: 0.12 },
      { x: 0.37, y: 0.35 },
      { x: 0.65, y: 0.35 },
      { x: 0.66, y: 0.12 },
      { x: 0.90, y: 0.13 },
      { x: 0.90, y: 0.37 },
      { x: 0.64, y: 0.42 },
      { x: 0.64, y: 0.63 },
      { x: 0.37, y: 0.62 },
      { x: 0.36, y: 0.37 },
      { x: 0.12, y: 0.37 },
      { x: 0.12, y: 0.63 },
      { x: 0.37, y: 0.66 },
      { x: 0.38, y: 0.90 },
      { x: 0.64, y: 0.90 },
      { x: 0.65, y: 0.66 },
      { x: 0.90, y: 0.66 },
      { x: 0.90, y: 0.91 },
      { x: 0.50, y: 0.95 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 9,
    name: 'Bẫy chữ U',
    countdown: 6,
    animals: [
      { type: 'wolf', x: 0.22, y: 0.22 },
      { type: 'wolf', x: 0.22, y: 0.50 },
      { type: 'wolf', x: 0.22, y: 0.78 },
      { type: 'wolf', x: 0.50, y: 0.78 },
      { type: 'wolf', x: 0.78, y: 0.78 },
      { type: 'sheep', x: 0.48, y: 0.30 },
      { type: 'sheep', x: 0.76, y: 0.26 },
      { type: 'sheep', x: 0.50, y: 0.54 },
      { type: 'sheep', x: 0.78, y: 0.52 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.10 },
      { x: 0.10, y: 0.10 },
      { x: 0.10, y: 0.90 },
      { x: 0.90, y: 0.90 },
      { x: 0.90, y: 0.66 },
      { x: 0.35, y: 0.66 },
      { x: 0.35, y: 0.16 },
      { x: 0.91, y: 0.16 },
      { x: 0.91, y: 0.64 },
      { x: 0.94, y: 0.64 },
      { x: 0.94, y: 0.94 },
      { x: 0.50, y: 0.96 },
      { x: 0.50, y: 1.00 },
    ],
  },
  {
    id: 10,
    name: 'Mê cung nông trại',
    countdown: 6,
    animals: [
      { type: 'wolf', x: 0.27, y: 0.20 },
      { type: 'wolf', x: 0.66, y: 0.23 },
      { type: 'sheep', x: 0.84, y: 0.20 },
      { type: 'sheep', x: 0.17, y: 0.39 },
      { type: 'wolf', x: 0.38, y: 0.43 },
      { type: 'sheep', x: 0.62, y: 0.42 },
      { type: 'sheep', x: 0.85, y: 0.47 },
      { type: 'sheep', x: 0.41, y: 0.63 },
      { type: 'wolf', x: 0.63, y: 0.63 },
      { type: 'wolf', x: 0.17, y: 0.67 },
      { type: 'sheep', x: 0.34, y: 0.83 },
      { type: 'wolf', x: 0.81, y: 0.77 },
    ],
    hintPath: [
      { x: 0.50, y: 0.00 },
      { x: 0.50, y: 0.08 },
      { x: 0.11, y: 0.08 },
      { x: 0.11, y: 0.28 },
      { x: 0.29, y: 0.32 },
      { x: 0.29, y: 0.54 },
      { x: 0.07, y: 0.54 },
      { x: 0.07, y: 0.82 },
      { x: 0.25, y: 0.77 },
      { x: 0.27, y: 0.56 },
      { x: 0.49, y: 0.54 },
      { x: 0.49, y: 0.32 },
      { x: 0.75, y: 0.32 },
      { x: 0.75, y: 0.10 },
      { x: 0.94, y: 0.10 },
      { x: 0.94, y: 0.58 },
      { x: 0.72, y: 0.54 },
      { x: 0.52, y: 0.56 },
      { x: 0.52, y: 0.92 },
      { x: 0.50, y: 1.00 },
    ],
  },
];

// ============================================================================
// BỘ SINH 189 MÀN TIẾP THEO (11 -> 199) — ĐỘ KHÓ TĂNG DẦN & 100% KHÔNG TRÙNG NHAU
// ============================================================================

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pointInPolyNorm(px, py, poly) {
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

function distToSegNorm(px, py, ax, ay, bx, by) {
  const abx = bx - ax;
  const aby = by - ay;
  const l2 = abx * abx + aby * aby;
  if (l2 < 1e-9) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / l2));
  return Math.hypot(px - (ax + abx * t), py - (ay + aby * t));
}

function minDistToPath(px, py, path) {
  let best = Infinity;
  for (let i = 0; i < path.length - 1; i++) {
    const d = distToSegNorm(px, py, path[i].x, path[i].y, path[i + 1].x, path[i + 1].y);
    if (d < best) best = d;
  }
  return best;
}

const REGION_NAMES = [
  'Thảo nguyên xanh',
  'Đồi gió lộng',
  'Suối rì rào',
  'Rừng thông cổ',
  'Bãi cát vàng',
  'Thung lũng sương',
  'Hẻm núi đá',
  'Đồng cỏ hoang',
  'Bến sông chiều',
  'Đỉnh mây trắng',
  'Mê cung gỗ',
  'Lâu đài cừu',
  'Hang sói xám',
  'Cánh đồng hoa',
  'Bão cát sa mạc',
  'Huyền thoại nông trại',
];

// 7 bậc độ khó tăng dần rõ rệt từ Màn 11 -> Màn 199
function getTierConfig(id) {
  if (id <= 30)  return { targetTotal: 7,  turns: 2, swapBias: 0.45, minGap: 0.160, pathPad: 0.068, countdown: 5 };
  if (id <= 60)  return { targetTotal: 8,  turns: 3, swapBias: 0.65, minGap: 0.152, pathPad: 0.066, countdown: 5 };
  if (id <= 90)  return { targetTotal: 10, turns: 4, swapBias: 0.85, minGap: 0.144, pathPad: 0.063, countdown: 5 };
  if (id <= 125) return { targetTotal: 11, turns: 4, swapBias: 1.05, minGap: 0.138, pathPad: 0.060, countdown: 6 };
  if (id <= 155) return { targetTotal: 12, turns: 5, swapBias: 1.25, minGap: 0.132, pathPad: 0.058, countdown: 6 };
  if (id <= 180) return { targetTotal: 14, turns: 5, swapBias: 1.45, minGap: 0.126, pathPad: 0.055, countdown: 6 };
  return           { targetTotal: 15, turns: 6, swapBias: 1.70, minGap: 0.120, pathPad: 0.053, countdown: 7 };
}

// 8 kiểu đường dây đơn (y tăng dần nghiêm ngặt -> 100% KHÔNG BAO GIỜ tự cắt!)
function generateValidPath(style, turns, rand) {
  const pts = [{ x: 0.5, y: 0.0 }];
  const clampX = (v) => Number(Math.max(0.09, Math.min(0.91, v)).toFixed(3));
  const clampY = (v) => Number(Math.max(0.07, Math.min(0.94, v)).toFixed(3));

  if (style === 0) {
    // 1. Ziczac hộp ngang đều
    const bands = turns;
    const startDir = rand() < 0.5 ? -1 : 1;
    for (let i = 0; i < bands; i++) {
      const y1 = 0.09 + (i / bands) * 0.81;
      const y2 = 0.09 + ((i + 0.58) / bands) * 0.81;
      const dir = i % 2 === 0 ? startDir : -startDir;
      const reach = 0.25 + rand() * 0.15;
      const xPeak = clampX(0.5 + dir * reach);
      pts.push({ x: xPeak, y: clampY(y1) });
      pts.push({ x: xPeak, y: clampY(y2) });
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else if (style === 1) {
    // 2. Đường sóng sin nhọn nhiều nhịp
    const count = turns + 2;
    const phase = rand() * Math.PI * 2;
    const freq = 1.65 + rand() * 0.75;
    for (let i = 1; i <= count; i++) {
      const y = 0.08 + (i / (count + 1)) * 0.84;
      const amp = 0.26 + (i % 2 === 0 ? 0.12 : 0.06) + rand() * 0.04;
      const x = clampX(0.5 + Math.sin(phase + i * freq) * amp);
      pts.push({ x, y: clampY(y) });
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else if (style === 2) {
    // 3. Chữ S rộng + gờ phụ ở giữa
    const dir = rand() < 0.5 ? -1 : 1;
    const xA = clampX(0.5 + dir * (0.33 + rand() * 0.07));
    const xB = clampX(0.5 - dir * (0.33 + rand() * 0.07));
    const ySplit = 0.38 + rand() * 0.24;
    pts.push({ x: 0.5, y: 0.08 });
    pts.push({ x: xA, y: clampY(0.11 + rand() * 0.04) });
    if (turns >= 4) {
      pts.push({ x: clampX(0.5 + dir * 0.12), y: clampY(ySplit * 0.58) });
      pts.push({ x: xA, y: clampY(ySplit * 0.85) });
    } else {
      pts.push({ x: xA, y: clampY(ySplit - 0.05) });
    }
    pts.push({ x: xB, y: clampY(ySplit + 0.05) });
    if (turns >= 5) {
      pts.push({ x: clampX(0.5 - dir * 0.10), y: clampY(ySplit + (0.9 - ySplit) * 0.52) });
      pts.push({ x: xB, y: clampY(0.87 - rand() * 0.03) });
    } else {
      pts.push({ x: xB, y: clampY(0.88 - rand() * 0.03) });
    }
    pts.push({ x: 0.5, y: 0.94 });
  } else if (style === 3) {
    // 4. Bậc thang bất đối xứng (túi sâu một bên, hẹp bên kia)
    const steps = turns + 1;
    let side = rand() < 0.5 ? -1 : 1;
    for (let i = 0; i < steps; i++) {
      const yTop = 0.09 + (i / steps) * 0.80;
      const yBot = 0.09 + ((i + 0.65) / steps) * 0.80;
      const depth = i % 2 === 0 ? 0.34 + rand() * 0.07 : 0.16 + rand() * 0.12;
      const xVal = clampX(0.5 + side * depth);
      pts.push({ x: xVal, y: clampY(yTop) });
      pts.push({ x: xVal, y: clampY(yBot) });
      side = -side;
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else if (style === 4) {
    // 5. Đường chéo Z răng cưa
    const segs = turns + 1;
    const startSide = rand() < 0.5 ? -1 : 1;
    for (let i = 0; i < segs; i++) {
      const y = 0.10 + (i / Math.max(1, segs - 1)) * 0.78;
      const side = i % 2 === 0 ? startSide : -startSide;
      const x = clampX(0.5 + side * (0.28 + rand() * 0.12));
      pts.push({ x, y: clampY(y) });
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else if (style === 5) {
    // 6. Vòng cung đôi (2 túi lớn trái-phải hoặc cùng phía có khấc giữa)
    const dir = rand() < 0.5 ? -1 : 1;
    const xOut = clampX(0.5 + dir * (0.35 + rand() * 0.05));
    const xIn = clampX(0.5 - dir * (0.14 + rand() * 0.14));
    const midY = 0.44 + rand() * 0.12;
    pts.push({ x: xOut, y: 0.11 });
    pts.push({ x: xOut, y: clampY(midY - 0.12) });
    pts.push({ x: xIn, y: clampY(midY) });
    pts.push({ x: xOut, y: clampY(midY + 0.12) });
    pts.push({ x: xOut, y: 0.87 });
    pts.push({ x: 0.5, y: 0.94 });
  } else if (style === 6) {
    // 7. Sóng tam giác lệch tâm
    const count = turns + 2;
    const bias = (rand() - 0.5) * 0.16;
    let side = rand() < 0.5 ? -1 : 1;
    for (let i = 1; i <= count; i++) {
      const y = 0.09 + (i / (count + 1)) * 0.82;
      const x = clampX(0.5 + bias + side * (0.22 + rand() * 0.14));
      pts.push({ x, y: clampY(y) });
      side = -side;
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else {
    // 8. Răng lược sâu (Comb)
    const teeth = Math.max(2, turns);
    const dir = rand() < 0.5 ? -1 : 1;
    const xEdge = clampX(0.5 + dir * (0.36 + rand() * 0.04));
    const xBack = clampX(0.5 - dir * (0.20 + rand() * 0.16));
    for (let i = 0; i < teeth; i++) {
      const yA = 0.09 + (i / teeth) * 0.80;
      const yB = 0.09 + ((i + 0.48) / teeth) * 0.80;
      pts.push({ x: xEdge, y: clampY(yA) });
      pts.push({ x: xBack, y: clampY(yB) });
    }
    pts.push({ x: 0.5, y: 0.95 });
  }

  pts.push({ x: 0.5, y: 1.0 });
  return pts;
}

function makeLayoutSignature(animals) {
  return animals
    .map((a) => `${a.type[0]}${Math.round(a.x * 12)}_${Math.round(a.y * 12)}`)
    .sort()
    .join('|');
}

function buildAllLevels() {
  const levels = [...HANDCRAFTED_LEVELS];
  const usedSignatures = new Set(levels.map((l) => makeLayoutSignature(l.animals)));

  for (let id = HANDCRAFTED_LEVELS.length + 1; id <= 199; id++) {
    const cfg = getTierConfig(id);
    let chosen = null;

    // Thử tối đa 25 biến thể cho mỗi màn để đảm bảo ĐỦ độ khó và 100% KHÔNG trùng màn trước
    for (let attempt = 0; attempt < 25; attempt++) {
      const seed = ((id * 2654435761) ^ (attempt * 2246822519) ^ 0x9e3779b9) >>> 0;
      const rand = mulberry32(seed);
      const style = (id + attempt * 3) % 8;
      const hintPath = generateValidPath(style, cfg.turns, rand);

      const leftPoly = [
        ...hintPath,
        { x: 0.5, y: 1.2 },
        { x: -0.2, y: 1.2 },
        { x: -0.2, y: -0.2 },
        { x: 0.5, y: -0.2 },
      ];

      const sheepPool = [];
      const wolfPool = [];
      const gridStep = cfg.targetTotal >= 13 ? 0.048 : 0.055;

      for (let gx = 0.12; gx <= 0.88; gx += gridStep) {
        for (let gy = 0.12; gy <= 0.88; gy += gridStep) {
          const x = gx + (rand() - 0.5) * 0.022;
          const y = gy + (rand() - 0.5) * 0.022;
          if (x < 0.11 || x > 0.89 || y < 0.11 || y > 0.89) continue;
          if (minDistToPath(x, y, hintPath) < cfg.pathPad) continue;

          const isLeft = pointInPolyNorm(x, y, leftPoly);
          // Độ khó càng cao càng ưu tiên đặt Cừu ở nửa phải & Sói ở nửa trái (hack não hơn!)
          const invertScore = isLeft ? x : 1 - x;
          const score = invertScore * cfg.swapBias + rand() * 0.55;
          const item = { x: Number(x.toFixed(3)), y: Number(y.toFixed(3)), score };
          if (isLeft) sheepPool.push(item);
          else wolfPool.push(item);
        }
      }

      sheepPool.sort((a, b) => b.score - a.score);
      wolfPool.sort((a, b) => b.score - a.score);

      const targetSheep = Math.ceil(cfg.targetTotal / 2);
      const targetWolf = Math.floor(cfg.targetTotal / 2);
      const animals = [];

      const tryPlace = (pool, type, maxCount) => {
        let count = 0;
        for (const c of pool) {
          if (count >= maxCount) break;
          let ok = true;
          for (const a of animals) {
            if (Math.hypot(a.x - c.x, a.y - c.y) < cfg.minGap) {
              ok = false;
              break;
            }
          }
          if (ok) {
            animals.push({ type, x: c.x, y: c.y });
            count++;
          }
        }
        return count;
      };

      const sCount = tryPlace(sheepPool, 'sheep', targetSheep);
      const wCount = tryPlace(wolfPool, 'wolf', targetWolf);

      const sig = makeLayoutSignature(animals);
      const meetsCount = sCount >= targetSheep - 1 && wCount >= targetWolf - 1 && sCount >= 3 && wCount >= 3;

      if (meetsCount && !usedSignatures.has(sig)) {
        usedSignatures.add(sig);
        const regionName = REGION_NAMES[Math.floor((id - 11) / 12) % REGION_NAMES.length];
        chosen = {
          id,
          name: `${regionName} ${((id - 11) % 12) + 1}`,
          countdown: cfg.countdown,
          animals,
          hintPath,
        };
        break;
      }
    }

    // Fallback an toàn nếu cực hiếm gặp
    if (!chosen) {
      const rand = mulberry32((id * 1597334677) >>> 0);
      const hintPath = generateValidPath(0, cfg.turns, rand);
      const leftPoly = [...hintPath, { x: 0.5, y: 1.2 }, { x: -0.2, y: 1.2 }, { x: -0.2, y: -0.2 }, { x: 0.5, y: -0.2 }];
      const animals = [];
      for (let gx = 0.14; gx <= 0.86; gx += 0.16) {
        for (let gy = 0.16; gy <= 0.84; gy += 0.18) {
          if (animals.length >= cfg.targetTotal) break;
          if (minDistToPath(gx, gy, hintPath) < 0.055) continue;
          const type = pointInPolyNorm(gx, gy, leftPoly) ? 'sheep' : 'wolf';
          animals.push({ type, x: Number(gx.toFixed(3)), y: Number(gy.toFixed(3)) });
        }
      }
      const regionName = REGION_NAMES[Math.floor((id - 11) / 12) % REGION_NAMES.length];
      chosen = {
        id,
        name: `${regionName} ${((id - 11) % 12) + 1}`,
        countdown: cfg.countdown,
        animals,
        hintPath,
      };
    }

    levels.push(chosen);
  }

  return levels;
}

export const LEVELS = buildAllLevels();
