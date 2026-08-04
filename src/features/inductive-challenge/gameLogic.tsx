export type Difficulty = 'Easy' | 'Medium' | 'Hard';

// ─────────────────────────────────────────────
// Figure visual types
// ─────────────────────────────────────────────

export interface LinesFigure {
  type: 'lines';
  count: number;
  brokenIndex?: number;
}

export interface CellGridFigure {
  type: 'cellgrid';
  rows: number;
  cols: number;
  filled: boolean[];
}

export interface ShapeRowFigure {
  type: 'shaperow';
  shapes: Array<{
    form: 'circle' | 'square' | 'triangle' | 'diamond' | 'plus';
    filled: boolean;
  }>;
}

export type FigureData = LinesFigure | CellGridFigure | ShapeRowFigure;

export interface InductivePuzzle {
  figures: FigureData[];
  oddIndex: number;
  rule: string;
  difficulty: Difficulty;
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function oddIndex(n: number): number {
  return Math.floor(Math.random() * n);
}

// ─────────────────────────────────────────────
// EASY generators (levels 1–4)
// ─────────────────────────────────────────────

function genEasyLineCount(n: number): { figures: LinesFigure[]; oddIndex: number; rule: string } {
  const count = 3 + Math.floor(Math.random() * 3); // 3–5
  const figures: LinesFigure[] = Array.from({ length: n }, () => ({ type: 'lines', count }));
  const odd = oddIndex(n);
  const diff = Math.random() < 0.5 ? 1 : -1;
  figures[odd] = { type: 'lines', count: Math.max(2, count + diff) };
  return { figures, oddIndex: odd, rule: `Most have ${count} lines — one does not` };
}

function genEasyBrokenLine(n: number): { figures: LinesFigure[]; oddIndex: number; rule: string } {
  const count = 4 + Math.floor(Math.random() * 2);
  const brokenAt = Math.floor(Math.random() * count);
  const figures: LinesFigure[] = Array.from({ length: n }, () => ({ type: 'lines', count, brokenIndex: brokenAt }));
  const odd = oddIndex(n);
  let oddBroken: number;
  do { oddBroken = Math.floor(Math.random() * count); } while (oddBroken === brokenAt);
  figures[odd] = { type: 'lines', count, brokenIndex: oddBroken };
  return { figures, oddIndex: odd, rule: `Same broken line on all — one breaks the pattern` };
}

function genCellGridCount(n: number): { figures: CellGridFigure[]; oddIndex: number; rule: string } {
  const rows = 2 + Math.floor(Math.random() * 2);
  const cols = 3;
  const total = rows * cols;
  const filledCount = 2 + Math.floor(Math.random() * (total - 3));
  function makeGrid(fc: number): CellGridFigure {
    const cells = Array<boolean>(total).fill(false);
    const indices = shuffle([...Array(total).keys()]).slice(0, fc);
    indices.forEach(i => { cells[i] = true; });
    return { type: 'cellgrid', rows, cols, filled: cells };
  }
  const figures: CellGridFigure[] = Array.from({ length: n }, () => makeGrid(filledCount));
  const odd = oddIndex(n);
  const diff = Math.random() < 0.5 ? 1 : -1;
  figures[odd] = makeGrid(Math.max(1, Math.min(total - 1, filledCount + diff)));
  return { figures, oddIndex: odd, rule: `All grids have ${filledCount} filled cells — one differs` };
}

function genShapeFill(n: number): { figures: ShapeRowFigure[]; oddIndex: number; rule: string } {
  const forms: ShapeRowFigure['shapes'][number]['form'][] = ['circle', 'square', 'triangle', 'diamond', 'plus'];
  const length = 4 + Math.floor(Math.random() * 2);
  const selected = shuffle(forms).slice(0, length);
  const baseFilled = selected.map(() => Math.random() < 0.5);
  function makeRow(overrideIndex?: number): ShapeRowFigure {
    const shapes = selected.map((form, i) => ({
      form,
      filled: overrideIndex === i ? !baseFilled[i] : baseFilled[i],
    }));
    return { type: 'shaperow', shapes };
  }
  const figures: ShapeRowFigure[] = Array.from({ length: n }, () => makeRow());
  const odd = oddIndex(n);
  const flipPos = Math.floor(Math.random() * length);
  figures[odd] = makeRow(flipPos);
  return { figures, oddIndex: odd, rule: `Same fill pattern everywhere — one shape flipped` };
}

// ─────────────────────────────────────────────
// MEDIUM generators (levels 5–7)
// ─────────────────────────────────────────────

function genShapeCount(n: number): { figures: ShapeRowFigure[]; oddIndex: number; rule: string } {
  const form = pick<ShapeRowFigure['shapes'][number]['form']>(['circle', 'square', 'triangle', 'diamond']);
  const count = 3 + Math.floor(Math.random() * 2);
  function makeRow(c: number): ShapeRowFigure {
    return { type: 'shaperow', shapes: Array.from({ length: c }, () => ({ form, filled: true })) };
  }
  const figures: ShapeRowFigure[] = Array.from({ length: n }, () => makeRow(count));
  const odd = oddIndex(n);
  const diff = Math.random() < 0.5 ? 1 : -1;
  figures[odd] = makeRow(Math.max(1, count + diff));
  return { figures, oddIndex: odd, rule: `Most contain ${count} ${form}s — one does not` };
}

function genRowBalance(n: number): { figures: CellGridFigure[]; oddIndex: number; rule: string } {
  const rows = 3;
  const cols = 3;
  const valPerRow = 1 + Math.floor(Math.random() * 2);
  function makeGrid(balanced: boolean): CellGridFigure {
    const cells = Array<boolean>(9).fill(false);
    for (let r = 0; r < rows; r++) {
      const target = balanced ? valPerRow : (r === 1 ? (valPerRow === 1 ? 2 : 1) : valPerRow);
      const indices = shuffle([...Array(cols).keys()]).slice(0, target);
      indices.forEach(c => { cells[r * cols + c] = true; });
    }
    return { type: 'cellgrid', rows, cols, filled: cells };
  }
  const figures: CellGridFigure[] = Array.from({ length: n }, () => makeGrid(true));
  const odd = oddIndex(n);
  figures[odd] = makeGrid(false);
  return { figures, oddIndex: odd, rule: `All grids have ${valPerRow} filled cells per row — one row breaks the rule` };
}

function genAllUniqueShapes(n: number): { figures: ShapeRowFigure[]; oddIndex: number; rule: string } {
  const forms: ShapeRowFigure['shapes'][number]['form'][] = ['circle', 'square', 'triangle', 'diamond', 'plus'];
  const length = Math.min(4 + Math.floor(Math.random() * 2), 5);
  const selected = shuffle(forms).slice(0, length);
  const figures: ShapeRowFigure[] = Array.from({ length: n }, () => ({
    type: 'shaperow',
    shapes: selected.map((f) => ({ form: f, filled: true })),
  }));
  const odd = oddIndex(n);
  const dupPos = Math.floor(Math.random() * (length - 1));
  const oddShapes = [...figures[odd].shapes];
  oddShapes[dupPos + 1] = { ...oddShapes[dupPos] };
  figures[odd] = { type: 'shaperow', shapes: oddShapes };
  return { figures, oddIndex: odd, rule: `All figures have exactly one of each shape — one repeats a form` };
}

// ─────────────────────────────────────────────
// HARD generators (levels 8–12+)
// ─────────────────────────────────────────────

function genColumnSymmetry(n: number): { figures: CellGridFigure[]; oddIndex: number; rule: string } {
  const rows = 3;
  const cols = 3;
  function makeSymGrid(): CellGridFigure {
    const cells = Array<boolean>(9).fill(false);
    for (let r = 0; r < rows; r++) {
      const val = Math.random() < 0.5;
      cells[r * cols] = val;
      cells[r * cols + 2] = val;
      cells[r * cols + 1] = Math.random() < 0.4;
    }
    return { type: 'cellgrid', rows, cols, filled: cells };
  }
  const figures: CellGridFigure[] = Array.from({ length: n }, () => makeSymGrid());
  const odd = oddIndex(n);
  const rowFlip = Math.floor(Math.random() * rows);
  const colFlip = Math.random() < 0.5 ? 0 : 2;
  figures[odd].filled[rowFlip * cols + colFlip] = !figures[odd].filled[rowFlip * cols + colFlip];
  return { figures, oddIndex: odd, rule: `All grids have symmetrical left/right columns — one breaks mirror rule` };
}

function genAlternatingFill(n: number): { figures: ShapeRowFigure[]; oddIndex: number; rule: string } {
  const forms: ShapeRowFigure['shapes'][number]['form'][] = ['circle', 'square', 'triangle', 'diamond', 'plus'];
  const length = 4 + Math.floor(Math.random() * 2);
  const selected = shuffle(forms).slice(0, length);
  function makeRow(toggleIdx?: number): ShapeRowFigure {
    return {
      type: 'shaperow',
      shapes: selected.map((form, i) => ({
        form,
        filled: toggleIdx === i ? (i % 2 !== 0) : (i % 2 === 0),
      })),
    };
  }
  const figures: ShapeRowFigure[] = Array.from({ length: n }, () => makeRow());
  const odd = oddIndex(n);
  const breakIdx = Math.floor(Math.random() * length);
  figures[odd] = makeRow(breakIdx);
  return { figures, oddIndex: odd, rule: `Fill alternates — one figure breaks the alternating sequence` };
}

// ─────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────

const EASY_GENERATORS = [genEasyLineCount, genEasyBrokenLine, genCellGridCount, genShapeFill];
const MEDIUM_GENERATORS = [genShapeCount, genRowBalance, genAllUniqueShapes];
const HARD_GENERATORS = [genColumnSymmetry, genAlternatingFill, genRowBalance, genShapeFill];

export function generatePuzzle(level: number): InductivePuzzle {
  const figureCount = level < 5 ? 6 : level < 10 ? 7 : 9;
  const difficulty: Difficulty = level <= 4 ? 'Easy' : level <= 9 ? 'Medium' : 'Hard';

  let pool = EASY_GENERATORS;
  if (difficulty === 'Medium') pool = MEDIUM_GENERATORS;
  else if (difficulty === 'Hard') pool = HARD_GENERATORS;

  const gen = pool[(level - 1) % pool.length];
  const result = gen(figureCount);

  return {
    figures: result.figures,
    oddIndex: result.oddIndex,
    rule: result.rule,
    difficulty,
  };
}

export function checkAnswer(puzzle: InductivePuzzle, selected: number): boolean {
  return selected === puzzle.oddIndex;
}