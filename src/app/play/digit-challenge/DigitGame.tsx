"use client";

import { useEffect, useState, useCallback } from "react";
import Container from "@/components/common/Container";
import GamePage from "@/components/common/GamePage";
import { generateDigitProblem, checkAnswer, DigitProblem } from "@/features/digit-challenge/gameLogic";
import DigitChallengeUI from "@/components/games/DigitGameUI";
import QuestionSetup from "@/components/common/QuestionSetup";
import { saveScore } from "@/features/scoring/actions";

const TIME_PER_QUESTION = 30;
const MAX_WRONG = 3;

const CATEGORIES: Record<string, { min: number; max: number }> = {
  Beginner: { min: 1, max: 2 },
  Intermediate: { min: 3, max: 5 },
  Advanced: { min: 6, max: 8 },
};

function generateLevels(category: string, count: number): number[] {
  const { min, max } = CATEGORIES[category];
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export default function DigitGame() {
  const [phase, setPhase] = useState<"setup" | "playing" | "results">("setup");
  const [levels, setLevels] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [problem, setProblem] = useState<DigitProblem | null>(null);
  const [userDigits, setUserDigits] = useState<number[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  useEffect(() => {
    if (phase === "results" && !isScoreSaved) {
      saveScore("digit-challenge", correctCount);
      setIsScoreSaved(true);
    }
  }, [phase, correctCount, isScoreSaved]);

  useEffect(() => {
    if (phase !== "playing" || !levels.length) return;
    const p = generateDigitProblem(levels[currentIndex]);
    setProblem(p);
    setUserDigits([]);
    setIsAnswered(false);
    setIsCorrect(null);
    setTimeLeft(TIME_PER_QUESTION);
  }, [currentIndex, levels, phase]);

  useEffect(() => {
    if (phase !== "playing" || isAnswered) return;
    if (timeLeft <= 0) {
      timeOutWrong();
      return;
    }
    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, isAnswered, phase]);

  const advance = useCallback(() => {
    setCurrentIndex((i) => {
      if (i + 1 >= levels.length) {
        setPhase("results");
        return i;
      }
      return i + 1;
    });
  }, [levels.length]);

  const timeOutWrong = () => {
    setIsAnswered(true);
    setIsCorrect(false);
    setWrongCount((w) => {
      const nw = w + 1;
      if (nw >= MAX_WRONG) setTimeout(() => setPhase("results"), 900);
      return nw;
    });
    setTimeout(advance, 900);
  };

  const handleDigitClick = (d: number) => {
    if (!problem || isAnswered) return;
    if (userDigits.length >= problem.blanks) return;
    if (userDigits.includes(d)) return;
    setUserDigits((u) => [...u, d]);
  };

  const handleDelete = () => {
    if (isAnswered) return;
    setUserDigits((u) => u.slice(0, -1));
  };

  const handleSubmit = () => {
    if (!problem || isAnswered) return;
    if (userDigits.length !== problem.blanks) return;
    const { ok } = checkAnswer(problem, userDigits);
    setIsAnswered(true);
    setIsCorrect(ok);
    if (ok) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((w) => {
        const nw = w + 1;
        if (nw >= MAX_WRONG) setPhase("results");
        return nw;
      });
    }
    setTimeout(advance, 900);
  };

  const handleSetup = (category: string, count: number) => {
    const lvls = generateLevels(category, count);
    setLevels(lvls);
    setCurrentIndex(0);
    setCorrectCount(0);
    setWrongCount(0);
    setPhase("playing");
  };

  const resetGame = () => {
    setPhase("setup");
    setLevels([]);
    setCurrentIndex(0);
    setCorrectCount(0);
    setWrongCount(0);
    setIsScoreSaved(false);
  };

  const formatTime = (t: number) =>
    `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

  if (phase === "setup") {
    return (
      <Container>
        <QuestionSetup gameName="Digit Challenge" categories={Object.keys(CATEGORIES)} onStart={handleSetup} />
      </Container>
    );
  }

  return (
    <div>
      <div className="fixed inset-0 -z-0 bg-black/20" />
      <Container>
        <GamePage title="Digit Challenge" level={levels[currentIndex] || 1} timer={formatTime(TIME_PER_QUESTION)}>
          <DigitChallengeUI
            problem={problem}
            userDigits={userDigits}
            timeLeft={timeLeft}
            sessionTime={TIME_PER_QUESTION}
            isAnswered={isAnswered}
            isCorrect={isCorrect}
            correctCount={correctCount}
            wrongCount={wrongCount}
            gameStatus={phase === "results" ? "results" : "playing"}
            handleDigitClick={handleDigitClick}
            handleDelete={handleDelete}
            handleSubmit={handleSubmit}
            resetGame={resetGame}
          />
        </GamePage>
      </Container>
    </div>
  );
}
