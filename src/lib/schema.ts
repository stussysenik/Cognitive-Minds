import {
  pgTable,
  text,
  boolean,
  integer,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const gameScores = pgTable(
  "game_score",
  {
    id: text("id").primaryKey(),
    playerName: text("playerName").notNull().default("Anonymous"),
    gameId: text("gameId").notNull(),
    score: integer("score").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => [index("game_score_game_idx").on(table.gameId)]
);

export const polls = pgTable("poll", {
  id: text("id").primaryKey(),
  question: text("question").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export const pollOptions = pgTable("poll_option", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
  votes: integer("votes").default(0).notNull(),
  isInput: boolean("isInput").default(false).notNull(),
  pollId: text("pollId")
    .notNull()
    .references(() => polls.id, { onDelete: "cascade" }),
});

export const broadcasts = pgTable("broadcast", {
  id: text("id").primaryKey(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  imageName: text("imageName"),
  totalCount: integer("totalCount").default(0).notNull(),
  sentCount: integer("sentCount").default(0).notNull(),
  failedCount: integer("failedCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const broadcastRecipients = pgTable(
  "broadcast_recipient",
  {
    id: text("id").primaryKey(),
    broadcastId: text("broadcastId")
      .notNull()
      .references(() => broadcasts.id, { onDelete: "cascade" }),
    userId: text("userId").notNull(),
    email: text("email").notNull(),
    status: text("status").notNull().default("pending"),
    error: text("error"),
    sentAt: timestamp("sentAt"),
  },
  (t) => [
    index("broadcast_recipient_broadcast_idx").on(t.broadcastId),
    index("broadcast_recipient_status_idx").on(t.broadcastId, t.status),
  ]
);
