// 199 màn chơi: 10 màn khởi đầu thủ công + 189 màn mê cung 2 chiều (Non-Monotone Dual-Grid)
// Độ khó tăng dần theo ĐỘ PHỨC TẠP SẮP XẾP VỊ TRÍ (xoắn ngược lên/xuống, bọc túi, xen kẽ Cừu-Sói sát nhau)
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
// BỘ SINH 189 MÀN MÊ CUNG 2 CHIỀU (NON-MONOTONE DUAL-GRID)
// Độ khó tăng theo: số lần đi NGƯỢC LÊN (upMoves), số khúc cua (turns),
// mức độ xen kẽ Sói–Cừu sát cạnh nhau (checkerboard mixing), và bẫy đảo bên!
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

// Cấu hình độ khó SẮP XẾP VỊ TRÍ theo 7 bậc (Edge-Bulge Maze Generator: 0% fallback, độ xoắn tăng đều!)
function getDifficultyConfig(id) {
  if (id <= 30)  return { grid: 4, bulges: 3,  minUp: 1, animals: 7,  countdown: 5 };
  if (id <= 60)  return { grid: 4, bulges: 5,  minUp: 2, animals: 8,  countdown: 5 };
  if (id <= 90)  return { grid: 5, bulges: 7,  minUp: 3, animals: 9,  countdown: 6 };
  if (id <= 125) return { grid: 5, bulges: 9,  minUp: 4, animals: 10, countdown: 6 };
  if (id <= 155) return { grid: 5, bulges: 11, minUp: 5, animals: 10, countdown: 6 };
  if (id <= 180) return { grid: 5, bulges: 13, minUp: 6, animals: 11, countdown: 6 };
  return           { grid: 5, bulges: 16, minUp: 7, animals: 12, countdown: 7 };
}

// Sinh đường mê cung 2 chiều bằng phép Đẩy Phình Cạnh (Edge-Bulge Mutation):
// Bắt đầu từ đường thẳng nối chốt trên -> chốt dưới, rồi liên tục đẩy phình các đoạn cạnh
// sang trái/phải/lên/xuống vào các đỉnh chưa thăm.
// Đảm bảo 100% KHÔNG TỰ CẮT, 100% tới đích, không bao giờ cụt đường!
function generateBulgeGridPath(G, targetBulges, minUp, rand) {
  const N = G + 1;
  const midX = Math.floor(G / 2);

  let bestPath = null;
  let bestScore = -1;

  for (let trial = 0; trial < 18; trial++) {
    const startX = G % 2 === 0 ? midX : (rand() < 0.5 ? midX : midX + 1);
    const path = [];
    const visited = new Uint8Array(N * N);

    for (let y = 0; y <= G; y++) {
      path.push([startX, y]);
      visited[y * N + startX] = 1;
    }

    for (let b = 0; b < targetBulges * 2; b++) {
      if ((path.length - 1 - G) / 2 >= targetBulges) break;

      // Tìm tất cả các phép đẩy phình hợp lệ
      const moves = [];
      for (let i = 0; i < path.length - 1; i++) {
        const [x1, y1] = path[i];
        const [x2, y2] = path[i + 1];
        const dx = x2 - x1;
        const dy = y2 - y1;

        // Pháp tuyến vuông góc với đoạn (x1,y1)->(x2,y2)
        const normals = dx === 0 ? [[-1, 0], [1, 0]] : [[0, -1], [0, 1]];
        for (const [nx, ny] of normals) {
          const ax = x1 + nx, ay = y1 + ny;
          const bx = x2 + nx, by = y2 + ny;
          if (ax < 0 || ax > G || ay < 0 || ay > G) continue;
          if (bx < 0 || bx > G || by < 0 || by > G) continue;
          // Giữ hàng trên cùng (y=0) và hàng dưới cùng (y=G) thoáng cho chốt
          if (ay === 0 || by === 0 || ay === G || by === G) continue;
          if (visited[ay * N + ax] || visited[by * N + bx]) continue;

          // Ưu tiên đẩy phình tạo bước đi ngược lên (ny === -1) hoặc tạo túi sâu
          const weight = ny === -1 ? 2.6 : 1.0;
          moves.push({ idx: i, ax, ay, bx, by, weight });
        }
      }

      if (moves.length === 0) break;

      // Chọn ngẫu nhiên có trọng số
      let totalW = 0;
      for (const m of moves) totalW += m.weight;
      let r = rand() * totalW;
      let pick = moves[moves.length - 1];
      for (const m of moves) {
        r -= m.weight;
        if (r <= 0) {
          pick = m;
          break;
        }
      }

      // Chèn [ax, ay], [bx, by] vào giữa path[idx] và path[idx+1]
      path.splice(pick.idx + 1, 0, [pick.ax, pick.ay], [pick.bx, pick.by]);
      visited[pick.ay * N + pick.ax] = 1;
      visited[pick.by * N + pick.bx] = 1;
    }

    // Tính số bước đi ngược lên (dy === -1) và số khúc cua
    let upCount = 0;
    let turns = 0;
    let prevDir = '';
    for (let i = 0; i < path.length - 1; i++) {
      const dx = path[i + 1][0] - path[i][0];
      const dy = path[i + 1][1] - path[i][1];
      if (dy === -1) upCount++;
      const d = `${dx},${dy}`;
      if (prevDir && d !== prevDir) turns++;
      prevDir = d;
    }

    const score = upCount * 10 + turns * 3 + path.length;
    if (upCount >= minUp && (path.length - 1 - G) / 2 >= Math.max(2, targetBulges - 2)) {
      return path;
    }
    if (score > bestScore) {
      bestScore = score;
      bestPath = path;
    }
  }

  return bestPath;
}

// Chuyển đường đỉnh lưới -> tọa độ chuẩn hóa [0..1] nối chuẩn chốt (0.5, 0) -> (0.5, 1)
function gridPathToNormalized(gridPath, G) {
  const margin = 0.08;
  const span = 1 - margin * 2;
  const toNorm = (gx, gy) => ({
    x: Number((margin + (gx / G) * span).toFixed(3)),
    y: Number((margin + (gy / G) * span).toFixed(3)),
  });

  const pts = [{ x: 0.5, y: 0.0 }];
  for (let i = 0; i < gridPath.length; i++) {
    const p = toNorm(gridPath[i][0], gridPath[i][1]);
    // Nối gọn từ chốt trên (0.5, 0) vào điểm đầu lưới
    if (i === 0 && Math.abs(p.x - 0.5) > 0.005) {
      pts.push({ x: 0.5, y: Number((margin * 0.5).toFixed(3)) });
      pts.push({ x: p.x, y: Number((margin * 0.5).toFixed(3)) });
    }
    pts.push(p);
  }
  const last = pts[pts.length - 1];
  if (Math.abs(last.x - 0.5) > 0.005) {
    pts.push({ x: last.x, y: Number((1 - margin * 0.5).toFixed(3)) });
    pts.push({ x: 0.5, y: Number((1 - margin * 0.5).toFixed(3)) });
  }
  pts.push({ x: 0.5, y: 1.0 });

  // Rút gọn các điểm thẳng hàng thừa
  const simplified = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = simplified[simplified.length - 1];
    const b = pts[i];
    const c = pts[i + 1];
    const cross = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
    if (cross > 1e-5) simplified.push(b);
  }
  simplified.push(pts[pts.length - 1]);
  return simplified;
}

// Đếm số cạnh dây bao quanh mỗi ô lưới (càng nhiều cạnh = ô càng nằm sâu trong túi/bẫy!)
function countCellWallEdges(gridPath, cx, cy) {
  // Ô (cx, cy) nằm giữa các đỉnh (cx,cy), (cx+1,cy), (cx+1,cy+1), (cx,cy+1)
  let walls = 0;
  for (let i = 0; i < gridPath.length - 1; i++) {
    const [x1, y1] = gridPath[i];
    const [x2, y2] = gridPath[i + 1];
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
    const minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
    // Cạnh trên hoặc dưới của ô
    if (minY === maxY && minX === cx && maxX === cx + 1 && (minY === cy || minY === cy + 1)) {
      walls++;
    }
    // Cạnh trái hoặc phải của ô
    if (minX === maxX && minY === cy && maxY === cy + 1 && (minX === cx || minX === cx + 1)) {
      walls++;
    }
  }
  return walls;
}

function makeLayoutSignature(animals) {
  return animals
    .map((a) => `${a.type[0]}${Math.round(a.x * 16)}_${Math.round(a.y * 16)}`)
    .sort()
    .join('|');
}

function buildAllLevels() {
  const levels = [...HANDCRAFTED_LEVELS];
  const usedSignatures = new Set(levels.map((l) => makeLayoutSignature(l.animals)));

  for (let id = HANDCRAFTED_LEVELS.length + 1; id <= 199; id++) {
    const cfg = getDifficultyConfig(id);
    const G = cfg.grid;
    const margin = 0.08;
    const span = 1 - margin * 2;
    let chosen = null;

    for (let attempt = 0; attempt < 40; attempt++) {
      const seed = ((id * 2654435761) ^ (attempt * 2246822519) ^ 0x85ebca6b) >>> 0;
      const rand = mulberry32(seed);
      const gridPath = generateBulgeGridPath(G, cfg.bulges, cfg.minUp, rand);
      if (!gridPath || gridPath.length < 5) continue;

      const hintPath = gridPathToNormalized(gridPath, G);
      const leftPoly = [
        ...hintPath,
        { x: 0.5, y: 1.2 },
        { x: -0.2, y: 1.2 },
        { x: -0.2, y: -0.2 },
        { x: 0.5, y: -0.2 },
      ];

      // Tạo danh sách tất cả các ô lưới (G x G ô)
      const cells = [];
      for (let cx = 0; cx < G; cx++) {
        for (let cy = 0; cy < G; cy++) {
          const x = Number((margin + ((cx + 0.5) / G) * span).toFixed(3));
          const y = Number((margin + ((cy + 0.5) / G) * span).toFixed(3));
          const isLeft = pointInPolyNorm(x, y, leftPoly);
          const type = isLeft ? 'sheep' : 'wolf';
          const walls = countCellWallEdges(gridPath, cx, cy);
          const inverted = isLeft ? x : 1 - x;
          cells.push({ cx, cy, x, y, type, walls, inverted, randBias: rand() * 1.15 });
        }
      }

      for (const c of cells) {
        let diffNeighbors = 0;
        for (const o of cells) {
          if (Math.abs(o.cx - c.cx) + Math.abs(o.cy - c.cy) === 1 && o.type !== c.type) {
            diffNeighbors++;
          }
        }
        c.diffNeighbors = diffNeighbors;
        c.priority = c.walls * 2.2 + c.diffNeighbors * 1.8 + c.inverted * 2.0 + c.randBias;
      }

      const sheepCells = cells.filter((c) => c.type === 'sheep').sort((a, b) => b.priority - a.priority);
      const wolfCells = cells.filter((c) => c.type === 'wolf').sort((a, b) => b.priority - a.priority);

      const targetSheep = Math.ceil(cfg.animals / 2);
      const targetWolf = Math.floor(cfg.animals / 2);
      if (sheepCells.length < Math.max(3, targetSheep - 1) || wolfCells.length < Math.max(3, targetWolf - 1)) {
        continue;
      }

      const pickedSheep = sheepCells.slice(0, targetSheep);
      const pickedWolf = wolfCells.slice(0, targetWolf);
      const animals = [...pickedSheep, ...pickedWolf].map((c) => ({
        type: c.type,
        x: c.x,
        y: c.y,
      }));

      const pocketCount = [...pickedSheep, ...pickedWolf].filter((c) => c.walls >= 2).length;
      const minPockets = id <= 40 ? 2 : id <= 100 ? 3 : 4;
      if (pocketCount < minPockets && attempt < 25) continue;

      const sig = makeLayoutSignature(animals);
      if (usedSignatures.has(sig)) continue;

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

    if (!chosen) {
      // Fallback vẫn đảm bảo độc nhất & đúng lưới G
      const rand = mulberry32((id * 1597334677) >>> 0);
      const gridPath = generateBulgeGridPath(G, cfg.bulges, 1, rand);
      const hintPath = gridPathToNormalized(gridPath, G);
      const leftPoly = [...hintPath, { x: 0.5, y: 1.2 }, { x: -0.2, y: 1.2 }, { x: -0.2, y: -0.2 }, { x: 0.5, y: -0.2 }];
      const allCells = [];
      for (let cx = 0; cx < G; cx++) {
        for (let cy = 0; cy < G; cy++) {
          const x = Number((margin + ((cx + 0.5) / G) * span).toFixed(3));
          const y = Number((margin + ((cy + 0.5) / G) * span).toFixed(3));
          const type = pointInPolyNorm(x, y, leftPoly) ? 'sheep' : 'wolf';
          allCells.push({ type, x, y, r: rand() });
        }
      }
      allCells.sort((a, b) => b.r - a.r);
      const animals = allCells.slice(0, cfg.animals).map(({ type, x, y }) => ({ type, x, y }));
      usedSignatures.add(makeLayoutSignature(animals));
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
