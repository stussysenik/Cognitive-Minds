"use client";

import { useState, useEffect, useCallback } from "react";
import { generatePuzzle, checkAnswer, InductivePuzzle } from "@/features/inductive-challenge/gameLogic";
import Container from "@/components/common/Container";
import GamePage from "@/components/common/GamePage";
import InductiveChallengeUI from "@/components/games/InductiveChallengeUI";
import QuestionSetup from "@/components/common/QuestionSetup";
import { formatTime } from "@/lib/gameUtils";
import { saveScore } from "@/features/scoring/actions";

const TIME_PER_QUESTION = 30;

const CATEGORIES: Record<string, { min: number; max: number }> = {
  Beginner: { min: 1, max: 4 },
  Intermediate: { min: 5, max: 9 },
  Advanced: { min: 10, max: 14 },
};

function generateLevels(category: string, count: number): number[] {
  const { min, max } = CATEGORIES[category];
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export default function InductiveGame() {
  const [phase, setPhase] = useState<"setup" | "playing" | "results">("setup");
  const [levels, setLevels] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [puzzle, setPuzzle] = useState<InductivePuzzle | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  useEffect(() => {
    if (phase === "results" && !isScoreSaved) {
      saveScore("inductive-challenge", correct);
      setIsScoreSaved(true);
    }
  }, [phase, correct, isScoreSaved]);

  useEffect(() => {
    if (phase !== "playing" || !levels.length) return;
    setPuzzle(generatePuzzle(levels[currentIndex]));
    setSelected(null);
    setIsAnswered(false);
    setIsCorrect(null);
    setTimeLeft(TIME_PER_QUESTION);
  }, [currentIndex, levels, phase]);

  useEffect(() => {
    if (phase !== "playing" || isAnswered) return;
    if (timeLeft <= 0) {
      setIsAnswered(true);
      setIsCorrect(false);
      setWrong((w) => w + 1);
      setTimeout(advanceToNext, 1800);
      return;
    }
    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, isAnswered, phase]);

  const advanceToNext = useCallback(() => {
    setCurrentIndex((i) => {
      if (i + 1 >= levels.length) {
        setPhase("results");
        return i;
      }
      return i + 1;
    });
  }, [levels.length]);

  const handleSelect = (index: number) => {
    if (isAnswered || !puzzle) return;
    setSelected(index);
    const isRight = checkAnswer(puzzle, index);
    setIsCorrect(isRight);
    setIsAnswered(true);
    if (isRight) setCorrect((c) => c + 1);
    else setWrong((w) => w + 1);
    setTimeout(advanceToNext, 1800);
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
        <QuestionSetup gameName="Inductive Challenge" categories={Object.keys(CATEGORIES)} onStart={handleSetup} />
      </Container>
    );
  }

  return (
    <Container>
      <GamePage title="Inductive Challenge" level={levels[currentIndex] || 1} timer={formatTime(TIME_PER_QUESTION)}>
        <InductiveChallengeUI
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
          level={levels[currentIndex] || 1}
        />
      </GamePage>
    </Container>
  );
}
