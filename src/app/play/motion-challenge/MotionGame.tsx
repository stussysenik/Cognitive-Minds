"use client";

import { useState, useEffect } from "react";
import Container from "@/components/common/Container";
import GamePage from "@/components/common/GamePage";
import MotionChallengeUI from "@/components/games/MotionChallenge/MotionChallengeUI";
import QuestionSetup from "@/components/common/QuestionSetup";
import { saveScore } from "@/features/scoring/actions";

const CATEGORIES: Record<string, { min: number; max: number }> = {
  Beginner: { min: 0, max: 4 },
  Intermediate: { min: 5, max: 9 },
  Advanced: { min: 10, max: 14 },
};

function generateIndices(category: string, count: number): number[] {
  const { min, max } = CATEGORIES[category];
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export default function MotionGame() {
  const [phase, setPhase] = useState<"setup" | "playing" | "results">("setup");
  const [gameKey, setGameKey] = useState(0);
  const [indices, setIndices] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  useEffect(() => {
    if (phase === "results" && !isScoreSaved) {
      const finalScore = correct * 4 - wrong;
      saveScore("motion-challenge", Math.max(0, finalScore));
      setIsScoreSaved(true);
    }
  }, [phase, correct, wrong, isScoreSaved]);

  const handleLevelComplete = () => {
    if (phase !== "playing") return;
    setCorrect((c) => c + 1);
    advance();
  };

  const handleSkipLevel = () => {
    if (phase !== "playing") return;
    setWrong((w) => w + 1);
    advance();
  };

  const advance = () => {
    setCurrentIndex((i) => {
      const next = i + 1;
      if (next >= indices.length) {
        setPhase("results");
        return i;
      }
      return next;
    });
  };

  const handleSetup = (category: string, count: number) => {
    const idx = generateIndices(category, count);
    setIndices(idx);
    setCurrentIndex(0);
    setCorrect(0);
    setWrong(0);
    setPhase("playing");
    setGameKey((k) => k + 1);
  };

  const resetGame = () => {
    setPhase("setup");
    setIndices([]);
    setCurrentIndex(0);
    setCorrect(0);
    setWrong(0);
    setIsScoreSaved(false);
  };

  if (phase === "setup") {
    return (
      <Container>
        <QuestionSetup gameName="Motion Challenge" categories={Object.keys(CATEGORIES)} onStart={handleSetup} />
      </Container>
    );
  }

  return (
    <Container>
      <GamePage title="Motion Challenge" level={currentIndex + 1} timer="">
        <MotionChallengeUI
          key={gameKey}
          levelIndex={currentIndex}
          indices={indices}
          onLevelComplete={handleLevelComplete}
          onSkipLevel={handleSkipLevel}
          gameStatus={phase === "results" ? "results" : "playing"}
          correct={correct}
          wrong={wrong}
          resetGame={resetGame}
        />
      </GamePage>
    </Container>
  );
}
