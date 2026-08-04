export type Symbol = string;

export interface GridCell {
  value: Symbol | null;
  row: number;
  col: number;
}

export interface Puzzle {
  grid: (Symbol | null)[][];
  emptyCells: { row: number; col: number }[];
  targetCell: { row: number; col: number };
  answer: Symbol;
  options: Symbol[];
}

const SYMBOLS: Symbol[] = ["▲", "●", "■", "◆", "★", "✚", "✔", "♥", "⬥", "⬩"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateLatinSquare(size: number, symbols: Symbol[]): (Symbol | null)[][] {
  const grid: (Symbol | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));

  function isSafe(row: number, col: number, symbol: Symbol): boolean {
    for (let i = 0; i < size; i++) {
      if (grid[row][i] === symbol || grid[i][col] === symbol) return false;
    }
    return true;
  }

  function fill(row: number, col: number): boolean {
    if (row === size) return true;
    const nextRow = col === size - 1 ? row + 1 : row;
    const nextCol = col === size - 1 ? 0 : col + 1;
    for (const symbol of symbols) {
      if (isSafe(row, col, symbol)) {
        grid[row][col] = symbol;
        if (fill(nextRow, nextCol)) return true;
        grid[row][col] = null;
      }
    }
    return false;
  }

  fill(0, 0);
  return grid;
}

// Guaranteed 4 distinct options: the answer + 3 distinct distractors.
function buildOptions(answer: Symbol, pool: Symbol[]): Symbol[] {
  const distractors = shuffle(pool.filter((s) => s !== answer)).slice(0, 3);
  const set = new Set<Symbol>([answer, ...distractors]);
  // Ensure exactly 4 distinct options even if the pool was small.
  const extra = shuffle(SYMBOLS.filter((s) => s !== answer && !set.has(s)));
  for (const s of extra) {
    if (set.size >= 4) break;
    set.add(s);
  }
  return shuffle([...set]);
}

export function generatePuzzle(level: number): Puzzle {
  const size = Math.min(3 + Math.floor((level - 1) / 3), 7);

  const availableSymbols = shuffle(SYMBOLS).slice(0, size);

  const grid = generateLatinSquare(size, availableSymbols);

  // How many cells we blank OUTSIDE the target row/col (visual difficulty)
  const outerBlankRatios = [0.45, 0.5, 0.55]; // beginner, intermediate, advanced
  const tierIdx = level <= 5 ? 0 : level <= 10 ? 1 : 2;
  // How many extra blanks we allow inside the target's row/col (deduction difficulty)
  const rowColBlanks = level <= 5 ? 0 : level <= 10 ? 1 : 2;

  // Try up to a few target cells to find one with room to blank safely.
  const attempts = shuffle([...Array(size).keys()].flatMap((_) => Array(size).keys()).map((c, i) => ({
    row: Math.floor(i / size),
    col: i % size,
  })));

  for (const targetCell of attempts) {
    const answer = grid[targetCell.row][targetCell.col]!;

    // Symbols present in the target's row/col via the union of filled cells.
    // We must blank cells in row/col WITHOUT removing the last occurrence of
    // any symbol except the answer, so the answer stays uniquely deducible.
    const blankCells: { row: number; col: number }[] = [];

    // ── Row cells (except target) ──
    const rowCandidates = shuffle(
      Array.from({ length: size }, (_, c) => c).filter((c) => c !== targetCell.col)
    );
    let rowBlanks = rowColBlanks;
    for (const c of rowCandidates) {
      if (rowBlanks <= 0) break;
      const sym = grid[targetCell.row][c]!;
      // Can we blank this cell and still see `sym` in the target row or col?
      const stillInRow = rowCandidates.some(
        (c2) => c2 !== c && c2 !== targetCell.col && grid[targetCell.row][c2] === sym
      );
      const stillInCol = grid[targetCell.col] !== undefined &&
        grid.some((r, ri) => ri !== targetCell.row && r[targetCell.col] === sym);
      if (stillInRow || stillInCol) {
        blankCells.push({ row: targetCell.row, col: c });
        rowBlanks--;
      }
    }

    // ── Col cells (except target) ──
    const colCandidates = shuffle(
      Array.from({ length: size }, (_, r) => r).filter((r) => r !== targetCell.row)
    );
    let colBlanks = rowColBlanks;
    for (const r of colCandidates) {
      if (colBlanks <= 0) break;
      const sym = grid[r][targetCell.col]!;
      const stillInCol = colCandidates.some(
        (r2) => r2 !== r && r2 !== targetCell.row && grid[r2][targetCell.col] === sym
      );
      const stillInRow = grid[r] !== undefined &&
        grid[r].some((_, c2) => c2 !== targetCell.col && grid[r][c2] === sym);
      if (stillInRow || stillInCol) {
        blankCells.push({ row: r, col: targetCell.col });
        colBlanks--;
      }
    }

    // ── Cells outside the target row/col (safe to blank freely) ──
    const outerCells = shuffle(
      Array.from({ length: size * size }, (_, i) => ({ row: Math.floor(i / size), col: i % size })).filter(
        (cell) => cell.row !== targetCell.row && cell.col !== targetCell.col
      )
    );
    const numOuter = Math.floor((size * size - (size * 2 - 1)) * outerBlankRatios[tierIdx]);
    const outerBlanks = outerCells.slice(0, numOuter);

    const emptyCells = [targetCell, ...blankCells, ...outerBlanks];

    // Blank them in a working copy.
    const workingGrid = grid.map((r) => [...r]);
    for (const cell of emptyCells) workingGrid[cell.row][cell.col] = null;

    return {
      grid: workingGrid,
      emptyCells,
      targetCell,
      answer,
      options: buildOptions(answer, availableSymbols),
    };
  }

  // Fallback: single blank (target only) — always solvable, always 4 options.
  const targetCell = { row: 0, col: 0 };
  const answer = grid[0][0]!;
  const workingGrid = grid.map((r) => [...r]);
  workingGrid[0][0] = null;
  return {
    grid: workingGrid,
    emptyCells: [targetCell],
    targetCell,
    answer,
    options: buildOptions(answer, availableSymbols),
  };
}

export function checkAnswer(puzzle: Puzzle, symbol: Symbol): boolean {
  return symbol === puzzle.answer;
}
