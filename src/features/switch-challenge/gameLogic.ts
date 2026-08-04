import { Puzzle, Symbol } from "@/types/game";
import { shuffle } from "@/lib/gameUtils";

// A rich pool of visually distinct symbols
const SYMBOL_POOL: Symbol[] = [
  "A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "R", "S", "T", "U", "V", "W", "Y", "Z",
  "1", "2", "3", "4", "5", "6", "7", "8", "9",
];

export interface SwitchPuzzle extends Puzzle {
  input: Symbol[];
  output: Symbol[];
  operators: number[][];
  correctOperatorIndex: number;
  layers: number;
  options: string[];
}

function identity(size: number): number[] {
  return Array.from({ length: size }, (_, i) => i + 1);
}

function reverse(size: number): number[] {
  return Array.from({ length: size }, (_, i) => size - i);
}

function rotateLeft(size: number, k = 1): number[] {
  return Array.from({ length: size }, (_, i) => ((i - k + size) % size) + 1);
}

function rotateRight(size: number, k = 1): number[] {
  return Array.from({ length: size }, (_, i) => ((i + k) % size) + 1);
}

function swapPairs(size: number): number[] {
  // 1,2 -> 2,1, 3,4 -> 4,3
  const op: number[] = [];
  for (let i = 0; i < size; i += 2) {
    op.push(i + 2);
    op.push(i + 1);
  }
  if (size % 2 === 1) op.push(size);
  return op;
}

function applyOperator(input: Symbol[], operator: number[]): Symbol[] {
  return operator.map((idx) => input[idx - 1]);
}

// Generate a "near-miss" distractor by perturbing the correct operator
function perturb(operator: number[]): number[] {
  const op = [...operator];
  // pick two random positions and swap them
  const i = Math.floor(Math.random() * op.length);
  let j = Math.floor(Math.random() * op.length);
  while (j === i) j = Math.floor(Math.random() * op.length);
  [op[i], op[j]] = [op[j], op[i]];
  return op;
}

// Generate 3 plausible distractors that look very similar to the correct operator
function generateDistractors(correct: number[], size: number): number[][] {
  const distractors: number[][] = [];
  const used = new Set<string>([correct.join(",")]);

  // 1. A perturbed version (2 random positions swapped)
  for (let attempt = 0; attempt < 10 && distractors.length < 1; attempt++) {
    const d = perturb(correct);
    if (!used.has(d.join(","))) {
      distractors.push(d);
      used.add(d.join(","));
    }
  }

  // 2. Reversed
  const rev = [...correct].reverse();
  if (!used.has(rev.join(","))) {
    distractors.push(rev);
    used.add(rev.join(","));
  }

  // 3. Rotated by 1 position
  const rot = [...correct.slice(1), correct[0]];
  if (!used.has(rot.join(","))) {
    distractors.push(rot);
    used.add(rot.join(","));
  }

  // 4. If still need more, perturb again
  while (distractors.length < 4) {
    const d = perturb(correct);
    if (!used.has(d.join(","))) {
      distractors.push(d);
      used.add(d.join(","));
    } else {
      // last resort: generate random permutation
      const r = shuffle(Array.from({ length: size }, (_, i) => i + 1));
      if (!used.has(r.join(","))) {
        distractors.push(r);
        used.add(r.join(","));
      }
    }
  }

  return distractors.slice(0, 4);
}

export function generateSwitchPuzzle(level: number): SwitchPuzzle {
  // Difficulty tier
  // Beginner (level 1-3): 4 symbols, 1 layer
  // Intermediate (level 4-7): 5 symbols, 1 layer
  // Advanced (level 8-10): 5 symbols, 2 layers (Operator 1 hidden)
  // Expert (level 11+): 6 symbols, 2 layers
  let size = 4;
  let layers = 1;

  if (level >= 4 && level <= 7) {
    size = 5;
    layers = 1;
  } else if (level >= 8 && level <= 10) {
    size = 5;
    layers = 2;
  } else if (level >= 11) {
    size = 6;
    layers = 2;
  }

  // Pick distinct symbols from pool
  const input = shuffle(SYMBOL_POOL).slice(0, size);

  // Choose operator: 70% chance of a named operator, 30% random permutation
  // (Random permutations are harder to spot by name, so we use them less often)
  let operator1: number[];
  const r = Math.random();
  if (r < 0.2) operator1 = identity(size);
  else if (r < 0.35) operator1 = reverse(size);
  else if (r < 0.5) operator1 = rotateLeft(size, 1);
  else if (r < 0.65) operator1 = rotateRight(size, 1);
  else if (r < 0.75 && size % 2 === 0) operator1 = swapPairs(size);
  else operator1 = shuffle(Array.from({ length: size }, (_, i) => i + 1));

  let output = applyOperator(input, operator1);

  let operator2: number[] | null = null;
  if (layers === 2) {
    // For 2-layer puzzles, Operator 2 is also typically a named operator
    const r2 = Math.random();
    if (r2 < 0.3) operator2 = identity(size);
    else if (r2 < 0.5) operator2 = reverse(size);
    else if (r2 < 0.7) operator2 = rotateLeft(size, 1);
    else if (r2 < 0.85) operator2 = rotateRight(size, 1);
    else operator2 = shuffle(Array.from({ length: size }, (_, i) => i + 1));
    output = applyOperator(output, operator2);
  }

  // The "correct operator" the user must identify
  // For 1-layer: just operator1
  // For 2-layer: operator2 (operator1 is hidden)
  const correctOperator = layers === 1 ? operator1 : operator2!;
  const distractors = generateDistractors(correctOperator, size);
  const options = shuffle([correctOperator, ...distractors]);

  return {
    grid: [],
    emptyCells: [],
    targetCell: { row: 0, col: 0 },
    answer: correctOperator.map(String).join(" "),
    options: options.map((op) => op.map(String).join(" ")),
    input,
    output,
    // For 2-layer: hide Operator 1 entirely (player must deduce both)
    // For 1-layer: show empty operators array
    operators: layers === 2 ? [] : [],
    correctOperatorIndex: options.findIndex((op) => op.join(",") === correctOperator.join(",")),
    layers,
  };
}

export function checkSwitchAnswer(puzzle: SwitchPuzzle, selected: string): boolean {
  return selected === puzzle.answer;
}
