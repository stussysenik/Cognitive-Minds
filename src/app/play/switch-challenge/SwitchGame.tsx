"use client";

import { useState, useEffect } from "react";
import { generateSwitchPuzzle, checkSwitchAnswer, SwitchPuzzle } from "@/features/switch-challenge/gameLogic";
import Container from "@/components/common/Container";
import GamePage from "@/components/common/GamePage";
import SwitchChallengeUI from "@/components/games/SwitchChallengeUI";
import QuestionSetup from "@/components/common/QuestionSetup";
import { formatTime } from "@/lib/gameUtils";
import { saveScore } from "@/features/scoring/actions";

const TIME_PER_QUESTION = 20;

const CATEGORIES: Record<string, { min: number; max: number }> = {
  Beginner: { min: 1, max: 3 },
  Intermediate: { min: 4, max: 7 },
  Advanced: { min: 8, max: 12 },
};

function generateLevels(category: string, count: number): number[] {
  const { min, max } = CATEGORIES[category];
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export default function SwitchGame() {
  const [phase, setPhase] = useState<"setup" | "playing" | "results">("setup");
  const [levels, setLevels] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [puzzle, setPuzzle] = useState<SwitchPuzzle | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  useEffect(() => {
    if (phase === "results" && !isScoreSaved) {
      saveScore("switch-challenge", correct);
      setIsScoreSaved(true);
    }
  }, [phase, correct, isScoreSaved]);

  useEffect(() => {
    if (phase !== "playing" || !levels.length) return;
    setPuzzle(generateSwitchPuzzle(levels[currentIndex]));
    setSelected(null);
    setIsAnswered(false);
    setIsCorrect(null);
    setTimeLeft(TIME_PER_QUESTION);
  }, [currentIndex, levels, phase]);

  useEffect(() => {
    if (phase !== "playing" || isAnswered) return;
    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }
    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, isAnswered, phase]);

  const advanceToNext = () => {
    if (currentIndex + 1 >= levels.length) {
      setPhase("results");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleTimeout = () => {
    setIsAnswered(true);
    setIsCorrect(false);
    setWrong((w) => w + 1);
    setTimeout(advanceToNext, 1200);
  };

  const handleSelect = (op: string) => {
    if (isAnswered || !puzzle) return;
    setSelected(op);
    const correctAns = checkSwitchAnswer(puzzle, op);
    setIsCorrect(correctAns);
    setIsAnswered(true);
    if (correctAns) setCorrect((c) => c + 1);
    else setWrong((w) => w + 1);
    setTimeout(advanceToNext, 1200);
  };

  const handleSetup = (category: string, count: number) => {
    const lvls = generateLevels(category, count);
    setLevels(lvls);
    setCurrentIndex(0);
    setCorrect(0);
    setWrong(0);
    setPhase("playing");
  };

  const resetGame = () => {
    setPhase("setup");
    setLevels([]);
    setCurrentIndex(0);
    setCorrect(0);
    setWrong(0);
    setIsScoreSaved(false);
  };

  if (phase === "setup") {
    return (
      <Container>
        <QuestionSetup gameName="Switch Challenge" categories={Object.keys(CATEGORIES)} onStart={handleSetup} />
      </Container>
    );
  }

  return (
    <Container>
      <GamePage title="Switch Operator Challenge" level={levels[currentIndex] || 1} timer={formatTime(TIME_PER_QUESTION)}>
        <SwitchChallengeUI
          puzzle={puzzle}
          isAnswered={isAnswered}
          isCorrect={isCorrect}
          selected={selected}
          handleSelect={handleSelect}
          timeLeft={timeLeft}
          gameStatus={phase === "results" ? "results" : "playing"}
          correct={correct}
          wrong={wrong}
          resetGame={resetGame}
        />
      </GamePage>
    </Container>
  );
}
