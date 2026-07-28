"use server";

import { db } from "@/lib/db";
import { gameScores } from "@/lib/schema";
import { randomUUID } from "crypto";

/**
 * Save a game score with a player name.
 */
export async function saveScore(gameId: string, score: number, playerName: string = "Anonymous") {
  try {
    await db.insert(gameScores).values({
      id: randomUUID(),
      playerName,
      gameId,
      score,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to save score:", error);
    return { success: false, error: "Failed to save score" };
  }
}
