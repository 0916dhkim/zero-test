import { serve } from "@hono/node-server";
import { Pool } from "pg";
import { handleGetQueriesRequest, PushProcessor } from "@rocicorp/zero/server";
import { ReadonlyJSONValue, withValidation } from "@rocicorp/zero";
import { schema } from "@zero-test/zero/schema";
import { messagesQuery } from "@zero-test/zero/queries";
import { Hono } from "hono";
import { createMutators } from "@zero-test/zero/mutators";
import { zeroNodePg } from "@rocicorp/zero/server/adapters/pg";

const app = new Hono();

app.get("/", (c) => c.text("Hello Node.js!"));

app.post("/get-queries", async (c) => {
  return await c.json(
    await handleGetQueriesRequest(getQuery, schema, c.req.raw)
  );
});

app.post("/push", async (c) => {
  const result = await processor.process(createMutators(), c.req.raw);
  return await c.json(result);
});

const validated = Object.fromEntries(
  [messagesQuery].map((q) => [q.queryName, withValidation(q)])
);

function getQuery(name: string, args: readonly ReadonlyJSONValue[]) {
  const q = validated[name];
  if (!q) {
    throw new Error(`No such query: ${name}`);
  }
  return {
    // First param is the context for contextful queries.
    // `args` are validated using the `parser` you provided with
    // the query definition.
    query: q(undefined, ...args),
  };
}

const pool = new Pool({
  // TODO: Use env var
  connectionString: "postgresql://wow:wow@localhost:5432/wow",
});

// PushProcessor is provided by Zero to encapsulate a standard
// implementation of the push protocol.
const processor = new PushProcessor(zeroNodePg(schema, pool));

serve({
  fetch: app.fetch,
  port: 5000,
});
