"use client";

import { useState } from "react";
import StartScreen from "./StartScreen";
import QuizScreen from "./QuizScreen";
import ResultScreen from "./ResultScreen";
import { AnimatePresence, motion } from "framer-motion";

type ViewState = 'start' | 'playing' | 'result';

export default function IQTestContainer() {
    const [viewState, setViewState] = useState<ViewState>('start');
    const [results, setResults] = useState<any>(null);

    const handleStart = () => {
        setViewState('playing');
    };

    const handleFinish = (resultsData: any) => {
        setResults(resultsData);
        setViewState('result');
    };

    const handleRetry = () => {
        setResults(null);
        setViewState('start');
    };

    return (
        <div className="w-full min-h-full">
            <AnimatePresence mode="wait">
                {viewState === 'start' && (
                    <motion.div
                        key="start"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    >
                        <StartScreen onStart={handleStart} />
                    </motion.div>
                )}
                {viewState === 'playing' && (
                    <motion.div
                        key="playing"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full"
                    >
                        <QuizScreen onFinish={handleFinish} />
                    </motion.div>
                )}
                {viewState === 'result' && results && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <ResultScreen results={results} onRetry={handleRetry} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
