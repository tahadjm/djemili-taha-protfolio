import fs from "fs";
import path from "path";
import { chromium } from "@playwright/test";

const BASE_URL = "http://localhost:8080";
const ARTIFACTS_DIR = path.resolve("artifacts/portfolio-audit");

const viewports = [
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false, hasTouch: false },
  { name: "desktop-1920", width: 1920, height: 1080, isMobile: false, hasTouch: false },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: "mobile-390", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "mobile-375", width: 375, height: 812, isMobile: true, hasTouch: true },
];

async function setupDirectories() {
  const dirs = [
    ARTIFACTS_DIR,
    path.join(ARTIFACTS_DIR, "videos"),
    path.join(ARTIFACTS_DIR, "console"),
    path.join(ARTIFACTS_DIR, "network"),
    ...viewports.map((v) => path.join(ARTIFACTS_DIR, "screenshots", v.name)),
  ];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
}

async function runAudit() {
  await setupDirectories();

  const browser = await chromium.launch({ headless: true });
  const auditLog = {
    viewports: {},
    routesTested: [],
    metadata: {},
    accessibility: {},
    overflows: {},
    failedRequests: [],
    consoleErrors: [],
  };

  console.log("--- Starting Playwright Portfolio Audit ---");

  for (const vp of viewports) {
    console.log(`\nTesting viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    const screenshotDir = path.join(ARTIFACTS_DIR, "screenshots", vp.name);
    const videoDir = path.join(ARTIFACTS_DIR, "videos", vp.name);

    if (!fs.existsSync(videoDir)) {
      fs.mkdirSync(videoDir, { recursive: true });
    }

    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
      hasTouch: vp.hasTouch,
      recordVideo: { dir: videoDir, size: { width: vp.width, height: vp.height } },
    });

    const page = await context.newPage();

    const consoleLogs = [];
    const networkLogs = [];

    page.on("console", (msg) => {
      const entry = { type: msg.type(), text: msg.text(), location: msg.location() };
      consoleLogs.push(entry);
      if (msg.type() === "error" || msg.type() === "warning") {
        auditLog.consoleErrors.push({ viewport: vp.name, ...entry });
      }
    });

    page.on("response", (resp) => {
      const entry = {
        url: resp.url(),
        status: resp.status(),
        contentType: resp.headers()["content-type"],
      };
      networkLogs.push(entry);
      if (resp.status() >= 400) {
        auditLog.failedRequests.push({ viewport: vp.name, ...entry });
      }
    });

    // 1. Open home page
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(1000); // allow animations/fonts to settle

    // 20. Check metadata on initial load
    if (vp.name === "desktop-1440") {
      const title = await page.title();
      const metaDesc = await page
        .$eval('meta[name="description"]', (el) => el.getAttribute("content"))
        .catch(() => null);
      const ogTitle = await page
        .$eval('meta[property="og:title"]', (el) => el.getAttribute("content"))
        .catch(() => null);
      const ogDesc = await page
        .$eval('meta[property="og:description"]', (el) => el.getAttribute("content"))
        .catch(() => null);
      const ogImage = await page
        .$eval('meta[property="og:image"]', (el) => el.getAttribute("content"))
        .catch(() => null);
      const favicon = await page
        .$eval('link[rel="icon"]', (el) => el.getAttribute("href"))
        .catch(() => null);

      auditLog.metadata = { title, metaDesc, ogTitle, ogDesc, ogImage, favicon };
    }

    // Check horizontal overflow
    const overflow = await page.evaluate(() => {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    auditLog.overflows[vp.name] = overflow;

    // 3. Above the fold
    await page.screenshot({ path: path.join(screenshotDir, `${vp.name}-above-the-fold.png`) });
    await page.screenshot({ path: path.join(screenshotDir, `${vp.name}-hero.png`) });

    // 7. Navigation menu test
    const menuButton = await page.$(
      'button[aria-label*="menu" i], button[aria-label*="navigation" i], header button:has(svg)',
    );
    if (menuButton && (await menuButton.isVisible())) {
      await menuButton.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(screenshotDir, `${vp.name}-navigation-open.png`) });
      // Test ESC key
      await page.keyboard.press("Escape");
      await page.waitForTimeout(300);
    }

    // Scroll through sections and screenshot each section
    const sections = [
      "services",
      "selected-work",
      "achievements",
      "experience",
      "tech-stack",
      "about",
      "contact",
    ];
    for (const sectionId of sections) {
      const el = await page.$(`#${sectionId}`);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(screenshotDir, `${vp.name}-${sectionId}.png`) });
      }
    }

    // 5. Full page screenshot
    (await page.scrollToTop?.()) || (await page.evaluate(() => window.scrollTo(0, 0)));
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(screenshotDir, `${vp.name}-full-page.png`),
      fullPage: true,
    });

    // 13 & 14. Contact form validation state
    const contactSection = await page.$("#contact");
    if (contactSection) {
      await contactSection.scrollIntoViewIfNeeded();
      const submitBtn = await page.$('#contact button[type="submit"]');
      if (submitBtn) {
        // Try submitting empty form to trigger validation errors
        await submitBtn.click();
        await page.waitForTimeout(500);
        await page.screenshot({
          path: path.join(screenshotDir, `${vp.name}-contact-validation.png`),
        });
      }
    }

    // Write console and network logs for this viewport
    fs.writeFileSync(
      path.join(ARTIFACTS_DIR, "console", `${vp.name}.json`),
      JSON.stringify(consoleLogs, null, 2),
    );
    fs.writeFileSync(
      path.join(ARTIFACTS_DIR, "network", `${vp.name}.json`),
      JSON.stringify(networkLogs, null, 2),
    );

    await page.close();
    await context.close();
  }

  // Deep interaction & feature verification on Desktop-1440
  console.log("\n--- Running Detailed Interaction & Route Tests ---");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // Test Route reloads & Case Studies
  const projectRoutes = ["/work", "/projects/ecotil", "/projects/ubma-ceil"];
  for (const route of projectRoutes) {
    console.log(`Testing direct route load: ${route}`);
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const slugName = route.replace(/\//g, "-").substring(1);
    await page.screenshot({
      path: path.join(
        ARTIFACTS_DIR,
        "screenshots/desktop-1440",
        `desktop-1440-route-${slugName}.png`,
      ),
      fullPage: true,
    });
    auditLog.routesTested.push(route);
  }

  // Keyboard navigation audit
  console.log("Testing keyboard navigation & focus states...");
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  const focusElements = [];
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press("Tab");
    const focusedInfo = await page.evaluate(() => {
      const el = document.activeElement;
      return {
        tag: el.tagName,
        id: el.id,
        class: el.className,
        text: el.innerText ? el.innerText.substring(0, 30) : "",
        ariaLabel: el.getAttribute("aria-label"),
        hasVisibleFocus:
          window.getComputedStyle(el).outlineStyle !== "none" ||
          window.getComputedStyle(el).boxShadow !== "none",
      };
    });
    focusElements.push(focusedInfo);
  }
  auditLog.accessibility.keyboardFocus = focusElements;

  // Touch size audit (<44px check)
  const smallTouchTargets = await page.evaluate(() => {
    const interactables = Array.from(
      document.querySelectorAll("a, button, input, select, textarea"),
    );
    return interactables
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          id: el.id,
          text: el.innerText ? el.innerText.substring(0, 30) : "",
          width: rect.width,
          height: rect.height,
          isSmall: rect.width < 44 || rect.height < 44,
        };
      })
      .filter((item) => item.isSmall);
  });
  auditLog.accessibility.smallTouchTargets = smallTouchTargets;

  // Image cropping and broken images check
  const imageAudit = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    return imgs.map((img) => ({
      src: img.src,
      alt: img.alt,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      renderedWidth: img.width,
      renderedHeight: img.height,
      isBroken: img.naturalWidth === 0,
      isStretched: Math.abs(img.naturalWidth / img.naturalHeight - img.width / img.height) > 0.3,
    }));
  });
  auditLog.imageAudit = imageAudit;

  // Form field inspection
  const formAudit = await page.evaluate(() => {
    const inputs = Array.from(
      document.querySelectorAll("#contact input, #contact textarea, #contact select"),
    );
    return inputs.map((input) => ({
      id: input.id,
      name: input.name,
      type: input.type,
      required: input.required,
      placeholder: input.placeholder,
      hasLabel: !!document.querySelector(`label[for="${input.id}"]`) || !!input.closest("label"),
    }));
  });
  auditLog.formAudit = formAudit;

  // Links inspection
  const linkAudit = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll("a"));
    return links.map((a) => ({
      text: a.innerText.trim(),
      href: a.getAttribute("href"),
      target: a.getAttribute("target"),
      rel: a.getAttribute("rel"),
    }));
  });
  auditLog.linkAudit = linkAudit;

  fs.writeFileSync(
    path.join(ARTIFACTS_DIR, "audit-summary.json"),
    JSON.stringify(auditLog, null, 2),
  );

  await context.close();
  await browser.close();
  console.log("\n--- Audit Complete! Summary saved to audit-summary.json ---");
}

runAudit().catch((err) => {
  console.error("Audit execution error:", err);
  process.exit(1);
});
