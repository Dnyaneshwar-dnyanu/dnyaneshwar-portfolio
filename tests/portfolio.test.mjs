// Run against the production build with local Chrome, or set BROWSER_CHANNEL=msedge.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import { preview } from "vite";

let server, browser, baseURL;

before(async () => {
  server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
  baseURL = "http://127.0.0.1:" + server.httpServer.address().port;
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
});

after(async () => {
  await browser?.close();
  await server?.close();
});

test("The initial HTML includes content, contact links and the sculpture fallback", async () => {
  const response = await fetch(baseURL);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1[^>]*Dnyaneshwar Bhajantri/);
  assert.match(html, /<h3>APIShield<\/h3>/);
  assert.match(html, /href="mailto:/);
  assert.match(html, /src="\/sculpture.webp"/);
});

for (const [width, height] of [[390, 844], [768, 1024], [1440, 900]]) {
  test("Navigation and projects at " + width + "px", async t => {
    const page = await browser.newPage({
      baseURL, viewport: { width, height }, hasTouch: width <= 768, reducedMotion: "reduce",
    });
    t.after(() => page.close());
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/#projects");
    await page.waitForSelector('nav a[href="#projects"][aria-current]', { state: "attached" });
    assert.equal(await page.locator("canvas").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const header = await page.locator("nav").boundingBox();
    assert.ok(Math.abs((await page.locator("#projects").boundingBox()).y - header.height) < 2);

    for (const opener of await page.locator(".cover, .archive button").all()) {
      await opener.click();
      const dialog = page.getByRole("dialog");
      await dialog.locator("img").evaluate(image => image.decode());
      assert.match(await dialog.locator("a").first().getAttribute("href"), /^https:\/\/github\.com\//);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
      assert.ok(await opener.evaluate(element => element === document.activeElement));
    }

    if (width < 761) {
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await menu.click();
    }
    await page.locator('nav a[href="#skills"]').click();
    await page.waitForURL("**/#skills");
    await page.goBack();
    await page.waitForURL("**/#projects");
    const download = page.waitForEvent("download");
    await page.locator("#hero a[download]").click();
    assert.match((await download).suggestedFilename(), /\.pdf$/);
    assert.deepEqual(errors, []);
  });
}

test("Contact validation, retry and clearing after success", async t => {
  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  t.after(() => page.close());
  const requests = [];
  await page.route("**/api/contact", route => {
    requests.push(route.request().postDataJSON());
    const success = requests.length > 1;
    return route.fulfill({ status: success ? 200 : 500, json: { success } });
  });
  await page.goto("/#contact");
  const message = page.getByLabel("Message", { exact: true });
  const send = page.getByRole("button", { name: "Send message" });
  await page.getByLabel("Your name").fill(" Test ");
  await page.getByLabel("Email address").fill("test@example.org");
  await message.fill("   ");
  await send.click();
  await page.getByText(/enter your name/).waitFor();
  assert.equal(requests.length, 0);
  await message.fill("Hello");
  await send.click();
  await page.getByText(/try again/).waitFor();
  assert.equal(await message.inputValue(), "Hello");
  await send.click();
  await page.getByText(/Message sent/).waitFor();
  assert.equal(await message.inputValue(), "");
  assert.deepEqual(requests[0], { name: "Test", email: "test@example.org", message: "Hello" });
  assert.deepEqual(requests[1], requests[0]);
});
