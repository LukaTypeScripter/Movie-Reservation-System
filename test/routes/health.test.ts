import { test } from "node:test";
import * as assert from "node:assert";
import { build } from "../helper";

test("health route reports ok", async (t) => {
  const app = await build(t);

  const res = await app.inject({
    url: "/health",
  });

  assert.strictEqual(res.statusCode, 200);
  const body = JSON.parse(res.payload);
  assert.strictEqual(body.status, "ok");
  assert.strictEqual(typeof body.uptime, "number");
  assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
});
