"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface QuestionSetupProps {
  gameName: string;
  categories: string[];
  onStart: (category: string, count: number) => void;
}

const PRESET_COUNTS = [5, 10, 15, 25, 50];

export default function QuestionSetup({ gameName, categories, onStart }: QuestionSetupProps) {
  const [category, setCategory] = useState(categories[0]);
  const [count, setCount] = useState(10);
  const [customCount, setCustomCount] = useState("");

  const handleCount = (n: number) => {
    setCount(n);
    setCustomCount("");
  };

  const handleCustom = (val: string) => {
    const num = parseInt(val);
    if (!isNaN(num) && num > 0) {
      setCount(num);
      setCustomCount(val);
    } else {
      setCustomCount(val);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{gameName}</h1>
          <p className="text-muted-foreground">Choose category and number of questions</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium mb-3 block">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    category === cat
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-card border border-border/50 hover:border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">Number of Questions</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {PRESET_COUNTS.map((n) => (
                <button
                  key={n}
                  onClick={() => handleCount(n)}
                  className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                    count === n && !customCount
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border/50 hover:border-border"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              max="200"
              placeholder="Custom..."
              value={customCount}
              onChange={(e) => handleCustom(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-card border border-border/50 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <button
            onClick={() => onStart(category, count)}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Start Game
          </button>
        </div>
      </motion.div>
    </div>
  );
}
