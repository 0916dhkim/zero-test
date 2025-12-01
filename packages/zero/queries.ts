import { syncedQuery } from "@rocicorp/zero";
import { builder } from "./schema";
import { z } from "zod";

export const messagesQuery = syncedQuery("messages", z.any(), () => {
  return builder.messageTable
    .where("id", "IS NOT", null)
    .orderBy("createdAt", "asc");
});
