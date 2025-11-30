import { createBuilder, syncedQuery } from "@rocicorp/zero";
import { schema } from "./schema";
import { z } from "zod";

const builder = createBuilder(schema);

export const messagesQuery = syncedQuery("messages", z.any(), () => {
  return builder.message
    .where("id", "IS NOT", null)
    .orderBy("createdAt", "asc");
});
