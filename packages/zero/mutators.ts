import { Transaction } from "@rocicorp/zero";
import { Schema } from "./schema"; // Path to your schema

export function createMutators() {
  return {
    messageTable: {
      insert: async (tx: Transaction<Schema>, { body }: { body: string }) => {
        // Validate title length. Legacy issues are exempt.
        if (body.length > 100) {
          throw new Error(`Body is too long`);
        }
        await tx.mutate.messageTable.insert({
          id: crypto.randomUUID(),
          body,
          createdAt: Date.now(),
        });
      },
    },
  } as const;
}
