import { test } from "node:test";
import * as assert from "node:assert";
import { build } from "../helper";

function sessionCookie(setCookie: string | string[] | undefined): string {
  assert.ok(setCookie, "expected a set-cookie header");
  const cookies = Array.isArray(setCookie) ? setCookie : [setCookie];
  return cookies.map((c) => c.split(";")[0]).join("; ");
}

test("me route rejects unauthenticated requests", async (t) => {
  const app = await build(t);

  const res = await app.inject({ url: "/me" });

  assert.strictEqual(res.statusCode, 401);
});

test("sign up sets a session cookie that unlocks /me", async (t) => {
  const app = await build(t);
  const email = `test-${Date.now()}@example.com`;

  const signup = await app.inject({
    method: "POST",
    url: "/api/auth/sign-up/email",
    payload: {
      name: "Test User",
      email,
      password: "super-secret-password",
    },
  });
  assert.strictEqual(signup.statusCode, 200);

  const cookie = sessionCookie(signup.headers["set-cookie"]);

  const me = await app.inject({
    url: "/me",
    headers: { cookie },
  });
  assert.strictEqual(me.statusCode, 200);
  const body = JSON.parse(me.payload);
  assert.strictEqual(body.user.email, email);
  assert.strictEqual(body.user.role, "user");
});

test("sign in works and sign out invalidates the session", async (t) => {
  const app = await build(t);
  const email = `test-${Date.now()}-signin@example.com`;
  const password = "super-secret-password";

  await app.inject({
    method: "POST",
    url: "/api/auth/sign-up/email",
    payload: { name: "Test User", email, password },
  });

  const signin = await app.inject({
    method: "POST",
    url: "/api/auth/sign-in/email",
    payload: { email, password },
  });
  assert.strictEqual(signin.statusCode, 200);
  const cookie = sessionCookie(signin.headers["set-cookie"]);

  const signout = await app.inject({
    method: "POST",
    url: "/api/auth/sign-out",
    payload: {},
    headers: { cookie, origin: "http://localhost:3000" },
  });
  assert.strictEqual(signout.statusCode, 200);

  const meAfter = await app.inject({
    url: "/me",
    headers: { cookie },
  });
  assert.strictEqual(meAfter.statusCode, 401);
});
