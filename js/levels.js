// 199 màn chơi: 16 màn thiết kế thủ công + 183 màn sinh theo thuật toán bảo chứng 100% giải được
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
  {
    id: 6,
    name: 'Đổi chỗ hoàn hảo',
    countdown: 6,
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
    id: 7,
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
    id: 8,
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
    name: 'Hai hòn đảo',
    countdown: 6,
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
];

// ============================================================================
// BỘ SINH 189 MÀN TIẾP THEO (TỔNG 199 MÀN) — BẢO CHỨNG 100% GIẢI ĐƯỢC + CÓ GỢI Ý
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

// Sinh đường dây đơn (không bao giờ tự cắt) đi từ (0.5, 0) xuống (0.5, 1)
function generateValidPath(id, rand) {
  const style = id % 4;
  const difficulty = Math.min(1, (id - 11) / 170);
  const pts = [{ x: 0.5, y: 0.0 }];

  if (style === 0) {
    // Kiểu 1: Sóng ngang Ziczac tăng dần số tầng (3 -> 6 tầng)
    const bands = 3 + Math.floor(difficulty * 3 + rand() * 0.99);
    const dirStart = rand() < 0.5 ? -1 : 1;
    for (let i = 0; i < bands; i++) {
      const y1 = 0.09 + (i / bands) * 0.82;
      const y2 = 0.09 + ((i + 0.55) / bands) * 0.82;
      const dir = i % 2 === 0 ? dirStart : -dirStart;
      const reach = 0.24 + rand() * 0.16; // 0.24..0.40 tính từ tâm 0.5
      const xPeak = Math.max(0.1, Math.min(0.9, 0.5 + dir * reach));
      pts.push({ x: xPeak, y: y1 });
      pts.push({ x: xPeak, y: y2 });
    }
    pts.push({ x: 0.5, y: 0.94 });
  } else if (style === 1) {
    // Kiểu 2: Chữ S lớn uốn lượn (hoán đổi đàn) + sóng phụ
    const flip = rand() < 0.5 ? 1 : -1;
    const xLeft = 0.11 + rand() * 0.06;
    const xRight = 0.83 + rand() * 0.06;
    const yMid = 0.42 + rand() * 0.16;
    const xA = flip > 0 ? xLeft : xRight;
    const xB = flip > 0 ? xRight : xLeft;

    pts.push({ x: 0.5, y: 0.09 });
    pts.push({ x: xA, y: 0.11 + rand() * 0.04 });
    pts.push({ x: xA, y: yMid - 0.06 });
    pts.push({ x: 0.5 + flip * 0.08, y: yMid });
    pts.push({ x: xB, y: yMid + 0.06 });
    pts.push({ x: xB, y: 0.88 - rand() * 0.04 });
    pts.push({ x: 0.5, y: 0.93 });
  } else if (style === 2) {
    // Kiểu 3: Sóng sin mượt nhiều nhịp (4 -> 8 nút y tăng dần nghiêm ngặt)
    const waves = 4 + Math.floor(difficulty * 4);
    const phase = rand() * Math.PI * 2;
    const amp = 0.26 + rand() * 0.13;
    for (let i = 1; i <= waves; i++) {
      const t = i / (waves + 1);
      const y = 0.08 + t * 0.84;
      const x = Math.max(0.11, Math.min(0.89, 0.5 + Math.sin(phase + i * 2.15) * amp));
      pts.push({ x, y });
    }
    pts.push({ x: 0.5, y: 0.95 });
  } else {
    // Kiểu 4: Bậc thang gấp khúc (tạo nhiều túi xen kẽ trái/phải)
    const steps = 3 + Math.floor(difficulty * 3);
    let side = rand() < 0.5 ? -1 : 1;
    let curY = 0.10;
    const stepY = 0.80 / steps;
    for (let i = 0; i < steps; i++) {
      const targetX = side < 0 ? 0.12 + rand() * 0.16 : 0.72 + rand() * 0.16;
      pts.push({ x: targetX, y: curY });
      curY += stepY * (0.45 + rand() * 0.2);
      pts.push({ x: targetX, y: Math.min(0.91, curY) });
      curY += stepY * 0.35;
      side = -side;
    }
    pts.push({ x: 0.5, y: 0.94 });
  }

  pts.push({ x: 0.5, y: 1.0 });
  return pts;
}

function generateLevel(id) {
  const rand = mulberry32(id * 2654435761 ^ 0x9e3779b9);
  const hintPath = generateValidPath(id, rand);

  // Đa giác miền BÊN TRÁI dùng để gán đúng loài (trái = cừu, phải = sói)
  const leftPoly = [
    ...hintPath,
    { x: 0.5, y: 1.2 },
    { x: -0.2, y: 1.2 },
    { x: -0.2, y: -0.2 },
    { x: 0.5, y: -0.2 },
  ];

  // Số lượng động vật tăng dần từ 7 con -> 14 con
  const totalTarget =
    id <= 30 ? 7 + (id % 2)
    : id <= 70 ? 8 + (id % 3)
    : id <= 120 ? 10 + (id % 3)
    : id <= 165 ? 11 + (id % 3)
    : 12 + (id % 3);

  const targetSheep = Math.ceil(totalTarget / 2);
  const targetWolf = Math.floor(totalTarget / 2);

  const sheepCandidates = [];
  const wolfCandidates = [];

  // Rải lưới ứng viên rộng khắp sân rồi xáo trộn
  for (let gx = 0.14; gx <= 0.86; gx += 0.06) {
    for (let gy = 0.14; gy <= 0.86; gy += 0.06) {
      const x = gx + (rand() - 0.5) * 0.025;
      const y = gy + (rand() - 0.5) * 0.025;
      if (minDistToPath(x, y, hintPath) < 0.072) continue;

      const isLeft = pointInPolyNorm(x, y, leftPoly);
      // Ưu tiên điểm "hack não" (cừu nằm nửa phải sân hoặc sói nằm nửa trái sân)
      const cleverScore = isLeft ? x : 1 - x;
      const item = { x: Number(x.toFixed(3)), y: Number(y.toFixed(3)), score: cleverScore + rand() * 0.35 };
      if (isLeft) sheepCandidates.push(item);
      else wolfCandidates.push(item);
    }
  }

  sheepCandidates.sort((a, b) => b.score - a.score);
  wolfCandidates.sort((a, b) => b.score - a.score);

  const animals = [];
  const minAnimalGap = 0.148;

  const tryPlace = (pool, type, maxCount) => {
    let placed = 0;
    for (const c of pool) {
      if (placed >= maxCount) break;
      let ok = true;
      for (const a of animals) {
        if (Math.hypot(a.x - c.x, a.y - c.y) < minAnimalGap) {
          ok = false;
          break;
        }
      }
      if (ok) {
        animals.push({ type, x: c.x, y: c.y });
        placed++;
      }
    }
  };

  tryPlace(sheepCandidates, 'sheep', targetSheep);
  tryPlace(wolfCandidates, 'wolf', targetWolf);

  const regionName = REGION_NAMES[Math.floor((id - 11) / 12) % REGION_NAMES.length];
  const countdown = totalTarget >= 12 ? 6 : 5;

  return {
    id,
    name: `${regionName} ${((id - 11) % 12) + 1}`,
    countdown,
    animals,
    hintPath,
  };
}

export const LEVELS = [
  ...HANDCRAFTED_LEVELS,
  ...Array.from({ length: 199 - HANDCRAFTED_LEVELS.length }, (_, i) =>
    generateLevel(HANDCRAFTED_LEVELS.length + 1 + i)
  ),
];
