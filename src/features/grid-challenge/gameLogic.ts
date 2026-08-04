export interface GridDot {
  id: number;
  x: number; // % of container width
  y: number; // % of container height
}

export interface SymmetryChallenge {
  gridA: boolean[][];
  gridB: boolean[][];
  size: number;
  isSymmetric: boolean;
  label: string;
}

export interface LevelConfig {
  dotsToRemember: number;
  totalDots: number;
  gridSize: number;
  symmetryDisplayMs: number;
  blinkDurationMs: number;
}

export function getLevelConfig(level: number): LevelConfig {
  const tier = level <= 4 ? 0 : level <= 9 ? 1 : 2; // beginner, intermediate, advanced
  return {
    dotsToRemember: [3, 5, 7][tier],
    totalDots: [12, 18, 24][tier],
    gridSize: [5, 6, 7][tier],
    symmetryDisplayMs: [6000, 4500, 3500][tier],
    blinkDurationMs: [1800, 1300, 900][tier],
  };
}

export function generateDots(count: number): GridDot[] {
  const dots: GridDot[] = [];
  const MIN_DIST = 14;
  let attempts = 0;

  while (dots.length < count && attempts < 3000) {
    attempts++;
    const x = 4 + Math.random() * 92;
    const y = 6 + Math.random() * 82;

    const tooClose = dots.some((d) => {
      const dx = d.x - x;
      const dy = (d.y - y) * 2.2;
      return Math.sqrt(dx * dx + dy * dy) < MIN_DIST;
    });

    if (!tooClose) dots.push({ id: dots.length, x, y });
  }

  return dots;
}

// ── NEWSymmetry helpers ─────────────────────────────────────────────────────

// Generate structured base grids instead of random noise
function buildStructuredGrid(size: number): boolean[][] {
  const grid = Array.from({ length: size }, () => Array(size).fill(false));
  const pattern = Math.floor(Math.random() * 8);

  switch (pattern) {
    case 0: // Horizontal stripe
      for (let r = 0; r < size; r++) {
        if (r % 2 === 0) grid[r] = new Array(size).fill(true);
      }
      break;
    case 1: // Vertical stripe
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = c % 2 === 0;
        }
      }
      break;
    case 2: // Diagonal
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = (r + c) % 2 === 0;
        }
      }
      break;
    case 3: // Cross / X shape
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = (r === Math.floor(size / 2)) || (c === Math.floor(size / 2));
        }
      }
      break;
    case 4: // Checkerboard 2x2
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = (Math.floor(r / 2) + Math.floor(c / 2)) % 2 === 0;
        }
      }
      break;
    case 5: // Diamond
      const center = Math.floor(size / 2);
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const dist = Math.abs(r - center) + Math.abs(c - center);
          grid[r][c] = dist <= Math.floor(size / 3);
        }
      }
      break;
    case 6: // Bottom-left cluster
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = r >= Math.floor(size / 2) && c <= Math.floor(size / 2);
        }
      }
      break;
    case 7: // Random blob with density filter
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          grid[r][c] = Math.random() > 0.55;
        }
      }
      break;
  }
  return grid;
}

function flipH(g: boolean[][]): boolean[][] {
  return g.map((row) => [...row].reverse());
}

function flipV(g: boolean[][]): boolean[][] {
  return [...g].reverse();
}

function rot180(g: boolean[][]): boolean[][] {
  return [...g].reverse().map((row) => [...row].reverse());
}

function rot90(g: boolean[][]): boolean[][] {
  const size = g.length;
  const newGrid: boolean[][] = Array.from({ length: size }, () => new Array(size));
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      newGrid[c][size - 1 - r] = g[r][c];
    }
  }
  return newGrid;
}

function mutate(g: boolean[][], n: number): boolean[][] {
  const clone = g.map((r) => [...r]);
  const size = g.length;
  const seen = new Set<number>();
  let placed = 0;
  let tries = 0;
  while (placed < n && tries < 300) {
    tries++;
    const r = Math.floor(Math.random() * size);
    const c = Math.floor(Math.random() * size);
    const key = r * 100 + c;
    if (!seen.has(key)) {
      seen.add(key);
      clone[r][c] = !clone[r][c];
      placed++;
    }
  }
  return clone;
}

const LABELS = [
  'Same pattern?',
  'Mirror image?',
  'Flipped vertically?',
  'Rotated 180°?',
  'Same pattern?',
  'Rotated 90°?',
  'Are these symmetric?',
];

export function generateSymmetryChallenge(size: number): SymmetryChallenge {
  const gridA = buildStructuredGrid(size);
  const isSymmetric = Math.random() < 0.55;
  let gridB: boolean[][];
  let label: string;

  if (isSymmetric) {
    const pick = Math.floor(Math.random() * 5);
    switch (pick) {
      case 0: gridB = gridA.map((r) => [...r]); label = LABELS[0]; break;
      case 1: gridB = flipH(gridA); label = LABELS[1]; break;
      case 2: gridB = flipV(gridA); label = LABELS[2]; break;
      case 3: gridB = rot180(gridA); label = LABELS[3]; break;
      case 4: gridB = rot90(gridA); label = LABELS[5]; break;
      default: gridB = gridA.map((r) => [...r]); label = LABELS[0];
    }
  } else {
    label = LABELS[6];
    gridB = mutate(gridA, 2 + Math.floor(Math.random() * (size / 2)));
  }

  return { gridA, gridB, size, isSymmetric, label };
}