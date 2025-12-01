import { uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const messageTable = pgTable("message", {
  id: uuid().primaryKey(),
  body: text().notNull(),
  createdAt: timestamp().notNull(),
});
