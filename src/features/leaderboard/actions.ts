"use server";

import { db } from "@/lib/db";
import { gameScores } from "@/lib/schema";
import { desc, max } from "drizzle-orm";

export type LeaderboardEntry = {
  rank: number;
  playerName: string;
  score: number;
};

export async function getLeaderboard(gameId?: string): Promise<LeaderboardEntry[]> {
  try {
    if (gameId) {
      const scores = await db
        .select({ playerName: gameScores.playerName, maxScore: max(gameScores.score) })
        .from(gameScores)
        .where(gameId ? undefined : undefined)
        .groupBy(gameScores.playerName)
        .orderBy(desc(max(gameScores.score)))
        .limit(30);

      return scores
        .filter((s) => s.playerName)
        .map((s, i) => ({
          rank: i + 1,
          playerName: s.playerName ?? "Anonymous",
          score: s.maxScore ?? 0,
        }));
    } else {
      const allBest = await db
        .select({
          playerName: gameScores.playerName,
          gameId: gameScores.gameId,
          bestScore: max(gameScores.score),
        })
        .from(gameScores)
        .groupBy(gameScores.playerName, gameScores.gameId);

      const userTotals = new Map<string, number>();
      for (const row of allBest) {
        if (row.playerName) {
          userTotals.set(row.playerName, (userTotals.get(row.playerName) ?? 0) + (row.bestScore ?? 0));
        }
      }

      const sorted = Array.from(userTotals.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 50);

      return sorted.map(([name, score], i) => ({
        rank: i + 1,
        playerName: name,
        score,
      }));
    }
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return [];
  }
}
