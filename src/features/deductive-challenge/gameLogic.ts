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

const SYMBOLS: Symbol[] = ["▲", "●", "■", "◆", "★", "✚", "✔", "♥", "▲", "◆", "⬥", "⬩"];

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

// Count how many options would satisfy the target cell (must be exactly 1 for a valid puzzle)
function countValidAnswersForCell(
  grid: (Symbol | null)[][],
  targetCell: { row: number; col: number },
  availableSymbols: Symbol[],
): Symbol[] {
  const size = grid.length;
  const valid: Symbol[] = [];
  for (const symbol of availableSymbols) {
    let ok = true;
    for (let i = 0; i < size; i++) {
      if ((grid[targetCell.row][i] !== null && grid[targetCell.row][i] === symbol) ||
          (grid[i][targetCell.col] !== null && grid[i][targetCell.col] === symbol)) {
        ok = false;
        break;
      }
    }
    if (ok) valid.push(symbol);
  }
  return valid; // must be exactly 1 unique element
}

export function generatePuzzle(level: number): Puzzle {
  const size = Math.min(3 + Math.floor((level - 1) / 3), 7);

  const shuffledSymbols = [...SYMBOLS].sort(() => Math.random() - 0.5);
  const availableSymbols = shuffledSymbols.slice(0, size);

  const grid = generateLatinSquare(size, availableSymbols);

  // Remove blanks (difficulty tuned per category)
  const blankRatios = [0.55, 0.45, 0.35]; // beginner, intermediate, advanced
  const tierIdx = level <= 5 ? 0 : level <= 10 ? 1 : 2;
  const numToRemove = Math.floor(size * size * blankRatios[tierIdx]);

  const allCells = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      allCells.push({ row: r, col: c });
    }
  }

  const shuffledCells = allCells.sort(() => Math.random() - 0.5);
  const emptyCells = shuffledCells.slice(0, numToRemove);

  // Pick a target cell that requires multi-step deduction
  // (target must be in a row/col with multiple blanks)
  for (let attempt = 0; attempt < 100; attempt++) {
    const targetCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const answer = grid[targetCell.row][targetCell.col]!;

    // Temporarily remove blanks
    for (const cell of emptyCells) grid[cell.row][cell.col] = null;

    // Check that the target requires multi-step deduction (row and col each have at least 2 blanks)
    const rowBlankCount = emptyCells.filter(c => c.row === targetCell.row).length;
    const colBlankCount = emptyCells.filter(c => c.col === targetCell.col).length;

    // Check uniqueness of answer
    const validAnswers = countValidAnswersForCell(grid, targetCell, availableSymbols);
    const isUnique = validAnswers.length === 1 && validAnswers[0] === answer;

    // Restore the grid
    for (const cell of emptyCells) grid[cell.row][cell.col] = null; // already null

    if (rowBlankCount >= 2 && colBlankCount >= 2 && isUnique) {
      // pick additional distractors that are wrong but plausible
      const plausibleDistractors: Symbol[] = [];
      for (const sym of availableSymbols) {
        if (sym === answer) continue;
        // is this symbol already present in same row or col? That's an obvious wrong answer
        let isEasy = false;
        for (let i = 0; i < size; i++) {
          if (grid[targetCell.row][i] === sym || grid[i][targetCell.col] === sym) {
            isEasy = true;
            break;
          }
        }
        if (!isEasy) plausibleDistractors.push(sym);
      }

      // Ensure 4 total options
      while (plausibleDistractors.length < 3) {
        const r = availableSymbols.find(s => s !== answer && !plausibleDistractors.includes(s));
        if (r) plausibleDistractors.push(r);
        else break;
      }

      const options = (() => {
        const set = [answer];
        for (const d of plausibleDistractors.slice(0, 3)) set.push(d);
        return set.sort(() => Math.random() - 0.5);
      })();

      return { grid: grid.map(r => [...r]), emptyCells, targetCell, answer, options };
    }
  }

  // Fallback to first available target cell
  const targetCell = emptyCells[0];
  const answer = grid[targetCell.row][targetCell.col]!;
  for (const cell of emptyCells) grid[cell.row][cell.col] = null;
  return { grid: grid.map(r => [...r]), emptyCells, targetCell, answer, options: [answer] };
}

export function checkAnswer(puzzle: Puzzle, symbol: Symbol): boolean {
  return symbol === puzzle.answer;
}