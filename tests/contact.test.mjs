import assert from "node:assert/strict";
import test from "node:test";

test("Contact API validates submissions and builds a safe replyable email", async t => {
  // This test runs in its own process and intercepts Resend before any network request.
  process.env.RESEND_API_KEY = "re_test";
  process.env.EMAIL_FROM = "sender@example.org";
  process.env.EMAIL_TO = "recipient@example.org";
  const requests = [];
  t.mock.method(globalThis, "fetch", async (_, options) => {
    requests.push(JSON.parse(options.body));
    return Response.json({ id: "local-test" });
  });
  const { default: handler } = await import("../api/contact.js");
  const response = {
    status(code) { this.code = code; return this; },
    json(data) { return { code: this.code, data }; },
  };
  const submit = body => handler({ method: "POST", body }, response);
  const payload = { name: " Test ", email: " test@example.org ", message: "<em>Hello</em>" };

  assert.equal((await handler({ method: "GET" }, response)).code, 405);
  for (const body of [null, {}, { ...payload, name: " " }, { ...payload, email: "invalid" },
    { ...payload, message: "x".repeat(5001) }]) {
    assert.equal((await submit(body)).code, 400);
  }
  assert.equal(requests.length, 0);
  assert.deepEqual(await submit(payload), { code: 200, data: { success: true } });
  assert.equal(requests.length, 1);
  assert.equal(requests[0].reply_to, "test@example.org");
  assert.match(requests[0].html, /&lt;em&gt;Hello&lt;\/em&gt;/);
});
