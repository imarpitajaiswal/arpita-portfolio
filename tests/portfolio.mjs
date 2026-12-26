// Run npm run build, then npm test. Set CHROME_PATH if Chrome is not installed in the usual location.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright-core";
const live = process.env.CHECK_PRODUCTION === "1";
const base = live
  ? "https://arpita-portfolio-puce.vercel.app"
  : "http://127.0.0.1:3198";
const server = live
  ? null
  : spawn(
      process.execPath,
      [
        "node_modules/next/dist/bin/next",
        "start",
        "-p",
        "3198",
        "-H",
        "127.0.0.1",
      ],
      { stdio: "inherit" },
    );
const errors = [];
const external = new Set();
let browser;
try {
  if (live) {
    // The production alias may still serve the previous release during deployment.
    for (let attempt = 0; attempt < 36; attempt++) {
      const published = await fetch(base, {
        signal: AbortSignal.timeout(10000),
      })
        .then(
          async (response) =>
            response.ok &&
            (await response.text()).includes("Open to Remote Opportunities"),
        )
        .catch(() => false);
      if (published) break;
      if (attempt === 35)
        throw Error("Timed out waiting for the updated production page");
      await delay(5000);
    }
    console.log("Checking public deployment", base);
  }
  for (let i = 0; server && i < 60; i++) {
    if (server.exitCode !== null) throw Error("Test server stopped");
    if (
      await fetch(base)
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await delay(250);
  }
  browser = await chromium.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" },
  );
  for (const width of [390, 1440, 320, 768, 1024, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(8000);
    page.on("pageerror", (e) => errors.push(e.message));
    let submissions = 0;
    // Simulate both responses without delivering mail.
    await page.route("https://api.web3forms.com/**", (route) =>
      route.fulfill({
        headers: { "Access-Control-Allow-Origin": "*" },
        json: { success: ++submissions === 2 },
      }),
    );
    const response = await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    if (live) {
      assert.equal(
        await page.locator("meta[name=robots][content*=noindex]").count(),
        0,
      );
      assert.equal(await page.locator(".apps a").count(), 7);
    }
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.equal(await page.locator("#projects details").count(), 12);
    assert.ok(
      await page.locator(".portrait img").evaluate((el) => el.naturalWidth > 0),
    );
    assert.match(
      decodeURIComponent(
        await page.locator(".portrait img").evaluate((el) => el.currentSrc),
      ),
      /\/static\/media\/portrait\.[^/]+\.webp/,
    );
    assert.equal(await page.locator(".hero .expertise li").count(), 6);
    assert.equal(await page.locator(".internships article").count(), 3);
    assert.equal(await page.locator("#education article").count(), 2);
    for (const section of [".hero", "#contact"]) {
      const social = page.locator(section + " .social");
      assert.equal(await social.locator("a svg:visible").count(), 5);
      assert.deepEqual(
        await social
          .locator("a")
          .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href"))),
        [
          "https://github.com/imarpitajaiswal",
          "https://www.linkedin.com/in/imarpitajaiswal/",
          "https://medium.com/@imarpitajaiswal",
          "https://x.com/imarpitajaiswal",
          "mailto:jaiswalarpita222@gmail.com",
        ],
      );
    }
    const links = await page
      .locator("a")
      .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
    for (const url of links) {
      assert.ok(url && url !== "#");
      if (url.startsWith("#")) assert.equal(await page.locator(url).count(), 1);
      if (url.startsWith("https:") && !url.startsWith("https://github.com/"))
        external.add(url);
    }
    if (width < 761) {
      await page.locator(".menu").click();
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("nav").isVisible(), false);
      await page.locator(".menu").click();
    }
    await page.locator('nav a[href="#projects"]').click();
    await page.waitForURL(base + "/#projects");
    const top = (await page.locator("#projects").boundingBox()).y;
    assert.ok(top >= 60 && top < 110);
    await page
      .locator("#projects details")
      .evaluateAll((nodes) => nodes.forEach((d) => (d.open = true)));
    assert.deepEqual(
      await page.evaluate(() =>
        [...document.querySelectorAll("main *")]
          .filter(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 1 ||
              el.getBoundingClientRect().left < -1,
          )
          .map((el) => el.tagName),
      ),
      [],
    );
    if (width === 390 || width === 1440) {
      for (const img of await page.locator("figure img").all()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((el) => el.decode());
      }
      await page.locator(".hero .resume-button").click();
      assert.equal(await page.locator("a[download]:visible").count(), 2);
      for (const a of await page.locator("a[download]:visible").all()) {
        const [file] = await Promise.all([
          page.waitForEvent("download"),
          a.click(),
        ]);
        const path = await a.getAttribute("href");
        assert.deepEqual(
          await readFile(await file.path()),
          await readFile("public" + path),
        );
      }
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#resumes").isVisible(), false);
      await page.locator("#contact .resume-button").click();
      await page.locator("#resumes .dismiss").click();
      const values = page.locator("#risk-demo dd");
      assert.deepEqual(await values.allTextContents(), [
        "115",
        "78",
        "51",
        "37",
      ]);
      await page.locator("#threshold").press("ArrowRight");
      assert.deepEqual(await values.allTextContents(), [
        "111",
        "78",
        "51",
        "33",
      ]);
      await page.locator("#model").selectOption("Forest");
      assert.deepEqual(await values.allTextContents(), [
        "106",
        "74",
        "55",
        "32",
      ]);
      await page.getByRole("searchbox").fill("FAISS");
      assert.equal(await page.locator("#faq summary").count(), 1);
      await page.locator("#faq summary").click();
      assert.ok(await page.locator("#faq details[open]").isVisible());
      if (!live) {
        const submit = page.locator("form button");
        await submit.click();
        assert.equal(await page.locator("form:invalid").count(), 1);
        await page.fill("#name", "Example recruiter");
        await page.fill("#email", "sample@example.com");
        await page.fill("#message", " ".repeat(14));
        await submit.click();
        await page.locator("form p.error").waitFor();
        assert.equal(submissions, 0);
        await page.fill("#message", "Example recruitment message");
        await submit.click();
        await page.getByText(/Please retry/).waitFor();
        assert.ok(await page.inputValue("#message"));
        await submit.click();
        await page.locator("form p.sent").waitFor();
        assert.equal(await page.inputValue("#message"), "");
        assert.equal(submissions, 2);
      }
    }
    await page.close();
    console.log("Passed at " + width + " px");
  }
  assert.deepEqual(errors, []);
  // Report third-party availability separately from the local test results.
  if (process.env.CHECK_PUBLIC_LINKS === "1") {
    const check = async (url) => {
      const page = await browser.newPage();
      try {
        if (url.includes("enterprise-agentic-rag")) {
          const health = await browser.newPage();
          try {
            await health.goto("https://enterprise-agentic-rag.onrender.com/", {
              waitUntil: "domcontentloaded",
              timeout: 70000,
            });
            await health
              .getByText(/healthy/)
              .waitFor({ timeout: 70000 })
              .catch(() => {});
            console.log(
              "Demo: RAG health",
              await health.title(),
              (await health.locator("body").innerText()).slice(0, 90),
            );
          } finally {
            await health.close();
          }
        }
        let result = await page.goto(url, {
          waitUntil: "domcontentloaded",
          timeout: 70000,
        });
        if (url.includes("ai-resume-analyzer")) {
          await page
            .locator("input[type=file]")
            .waitFor({ state: "attached", timeout: 85000 })
            .catch(() => {});
          if (await page.locator("input[type=file]").count())
            result = await page.reload({ waitUntil: "domcontentloaded" });
        }
        if (url.includes("streamlit.app")) {
          await page
            .waitForEvent("framenavigated", {
              predicate: (frame) =>
                frame !== page.mainFrame() && frame.url().includes("streamlit"),
              timeout: 6000,
            })
            .catch(() => {});
        }
        const app =
          page
            .frames()
            .find(
              (f) => f !== page.mainFrame() && f.url().includes("streamlit"),
            ) || page.mainFrame();
        if (url.includes("streamlit.app"))
          await app
            .locator(
              'h1,h2,[data-testid="stException"],[data-testid="stAlert"]',
            )
            .first()
            .waitFor({ timeout: 22000 })
            .catch(() => {});
        if (url.includes("enterprise-agentic-rag"))
          await page
            .getByText(/WebSocket connection established/i)
            .waitFor({ timeout: 65000 })
            .catch(() => {});
        console.log(
          "Demo:",
          url,
          result?.status(),
          new URL(page.url()).hostname,
          await page.title(),
          (await app.locator("body").innerText({ timeout: 4000 }))
            .replace(/\s+/g, " ")
            .slice(0, 180),
        );
      } catch {
        console.log("::warning::Could not check " + url);
      } finally {
        await page.close();
      }
    };
    await Promise.all(
      [...external]
        .filter(
          (url) => !url.includes("linkedin.com") && !url.includes("medium.com"),
        )
        .map(check),
    );
  }
} finally {
  await browser?.close();
  server?.kill();
}
