import { schema } from "@zero-test/zero/schema";
import { createMutators } from "@zero-test/zero/mutators";
import { Zero } from "@rocicorp/zero";

export const clientZero = new Zero({
  schema,
  userID: "123",
  mutators: createMutators(),
  server: "http://localhost:4848",
});
