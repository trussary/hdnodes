#!/usr/bin/env node
/**
 * Isolated Playwright browser session CLI for team-lead simulators.
 * Uses a single background Chromium daemon (/usr/bin/google-chrome) over a Unix domain socket,
 * spawning an isolated BrowserContext per simulator session.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const RUN_DIR = process.env.HDN_SIM_RUN_DIR || path.join("/tmp", "hdnodes-sim");
const SOCK = path.join(RUN_DIR, "browse.sock");
const BASE_DEFAULT = process.env.HDN_WEB_URL || "http://127.0.0.1:3100";

const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false },
  tablet: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

async function runDaemon() {
  const { chromium } = await import("playwright-core");
  fs.mkdirSync(RUN_DIR, { recursive: true });
  if (fs.existsSync(SOCK)) {
    try {
      fs.unlinkSync(SOCK);
    } catch {}
  }

  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  const sessions = new Map();
  let seq = 1;

  const server = http.createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const respond = (code, payload) => {
      res.writeHead(code, { "content-type": "application/json" });
      res.end(JSON.stringify(payload));
    };

    try {
      const msg = JSON.parse(raw || "{}");
      const { cmd } = msg;

      if (cmd === "ping") {
        return respond(200, { ok: true, sessions: Array.from(sessions.keys()) });
      }

      if (cmd === "stop") {
        for (const s of sessions.values()) await s.context.close().catch(() => {});
        sessions.clear();
        respond(200, { ok: true, stopped: true });
        setTimeout(async () => {
          await browser.close().catch(() => {});
          server.close(() => process.exit(0));
        }, 60);
        return;
      }

      if (cmd === "open") {
        const dev = DEVICES[msg.device] || DEVICES.desktop;
        const outDir = path.resolve(REPO, msg.out || ".team-lead/hdnodes-landing/artifacts/sim");
        fs.mkdirSync(outDir, { recursive: true });

        const context = await browser.newContext({
          viewport: dev.viewport,
          isMobile: dev.isMobile,
          hasTouch: dev.hasTouch,
          reducedMotion: msg.reducedMotion ? "reduce" : "no-preference",
          locale: msg.locale === "en" ? "en-US" : "vi-VN",
        });

        const page = await context.newPage();
        const logs = [];
        page.on("pageerror", (err) => logs.push(`[pageerror] ${err.message}`));
        page.on("console", (c) => {
          if (c.type() === "error") logs.push(`[console.error] ${c.text()}`);
        });
        page.on("response", (r) => {
          if (r.status() >= 400) logs.push(`[http ${r.status()}] ${r.url()}`);
        });

        let rawStart = msg.start || "/";
        if (msg.locale === "en" && !rawStart.includes("lang=")) {
          rawStart += (rawStart.includes("?") ? "&" : "?") + "lang=en";
        }
        const startUrl = new URL(rawStart, msg.base || BASE_DEFAULT).href;
        await page.goto(startUrl, { waitUntil: "networkidle", timeout: 20000 });
        await page.waitForTimeout(350);

        const sid = `s${String(seq++).padStart(3, "0")}`;
        sessions.set(sid, { context, page, logs, outDir, shotSeq: 1 });
        return respond(200, { ok: true, sid, url: page.url(), viewport: dev.viewport });
      }

      const s = sessions.get(msg.sid);
      if (!s) return respond(404, { ok: false, error: `Unknown session: ${msg.sid}` });
      const { page } = s;

      if (cmd === "close") {
        await s.context.close().catch(() => {});
        sessions.delete(msg.sid);
        return respond(200, { ok: true, closed: msg.sid });
      }

      if (cmd === "goto") {
        const targetUrl = msg.target.startsWith("http")
          ? msg.target
          : new URL(msg.target, page.url()).href;
        await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 20000 });
        await page.waitForTimeout(250);
        return respond(200, { ok: true, url: page.url() });
      }

      if (cmd === "scroll") {
        const dy = Number(msg.dy ?? 700);
        if (msg.to === "top") {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        } else if (msg.to === "bottom") {
          await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
        } else {
          await page.evaluate((delta) => window.scrollBy({ top: delta, behavior: "instant" }), dy);
        }
        await page.waitForTimeout(450);
        const scrollY = await page.evaluate(() => Math.round(window.scrollY));
        return respond(200, { ok: true, scrollY });
      }

      if (cmd === "click") {
        await page.locator(msg.target).first().click({ timeout: 8000 });
        await page.waitForTimeout(350);
        return respond(200, { ok: true, url: page.url() });
      }

      if (cmd === "fill") {
        await page.locator(msg.target).first().fill(msg.value ?? "", { timeout: 8000 });
        return respond(200, { ok: true });
      }

      if (cmd === "press") {
        await page.keyboard.press(msg.key || "Enter");
        await page.waitForTimeout(250);
        return respond(200, { ok: true });
      }

      if (cmd === "text") {
        const txt = msg.target
          ? await page.locator(msg.target).first().innerText({ timeout: 6000 })
          : await page.evaluate(() => document.body.innerText);
        return respond(200, { ok: true, text: txt.slice(0, 8000) });
      }

      if (cmd === "snapshot") {
        const items = await page.evaluate(() => {
          const out = [];
          const els = document.querySelectorAll("h1,h2,h3,a,button,input,textarea,select,[role='dialog'],[role='switch']");
          els.forEach((el, idx) => {
            const rect = el.getBoundingClientRect();
            const label =
              el.getAttribute("aria-label") ||
              (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 90) ||
              el.getAttribute("placeholder") ||
              el.getAttribute("name") ||
              "";
            out.push(
              `[${idx}] <${el.tagName.toLowerCase()}> "${label}" visible=${rect.width > 0 && rect.height > 0} top=${Math.round(rect.top + window.scrollY)}`
            );
          });
          const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
          return { overflowX, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, elements: out.slice(0, 140) };
        });
        return respond(200, { ok: true, ...items });
      }

      if (cmd === "shot") {
        const cleanName = (msg.name || `shot-${String(s.shotSeq++).padStart(2, "0")}`).replace(/[^a-zA-Z0-9_-]/g, "-");
        const file = path.join(s.outDir, `${cleanName}.png`);
        await page.screenshot({ path: file, fullPage: Boolean(msg.full) });
        return respond(200, { ok: true, path: file });
      }

      if (cmd === "console") {
        const drained = s.logs.splice(0, s.logs.length);
        return respond(200, { ok: true, errors: drained });
      }

      return respond(400, { ok: false, error: `Unknown command: ${cmd}` });
    } catch (err) {
      return respond(500, { ok: false, error: err instanceof Error ? err.message : String(err) });
    }
  });

  server.listen(SOCK);
}

function callDaemon(payload) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { socketPath: SOCK, path: "/rpc", method: "POST", headers: { "content-type": "application/json" } },
      async (res) => {
        let raw = "";
        for await (const chunk of res) raw += chunk;
        try {
          resolve(JSON.parse(raw));
        } catch (e) {
          reject(e);
        }
      }
    );
    req.on("error", reject);
    req.write(JSON.stringify(payload));
    req.end();
  });
}

async function ensureDaemon() {
  try {
    const res = await callDaemon({ cmd: "ping" });
    if (res?.ok) return;
  } catch {}
  fs.mkdirSync(RUN_DIR, { recursive: true });
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), "--daemon"], {
    detached: true,
    stdio: "ignore",
    env: process.env,
  });
  child.unref();
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 150));
    try {
      const res = await callDaemon({ cmd: "ping" });
      if (res?.ok) return;
    } catch {}
  }
  throw new Error("Timed out starting browse.mjs daemon");
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--daemon") {
    await runDaemon();
    return;
  }

  const cmd = args[0];
  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log(
      "Usage: node scripts/sim/browse.mjs <open|goto|scroll|click|fill|press|text|snapshot|shot|console|close|stop> ..."
    );
    return;
  }

  if (cmd === "stop" && !fs.existsSync(SOCK)) {
    console.log("stopped (no daemon running)");
    return;
  }

  await ensureDaemon();

  if (cmd === "open") {
    const opts = { cmd: "open", device: "desktop", start: "/", reducedMotion: false };
    for (let i = 1; i < args.length; i++) {
      if (args[i] === "--device") opts.device = args[++i];
      else if (args[i] === "--start") opts.start = args[++i];
      else if (args[i] === "--out") opts.out = args[++i];
      else if (args[i] === "--base") opts.base = args[++i];
      else if (args[i] === "--locale") opts.locale = args[++i];
      else if (args[i] === "--reduced-motion") opts.reducedMotion = true;
    }
    const res = await callDaemon(opts);
    if (!res.ok) throw new Error(res.error);
    console.log(`session=${res.sid} url=${res.url} viewport=${res.viewport.width}x${res.viewport.height}`);
    return;
  }

  if (cmd === "stop") {
    const res = await callDaemon({ cmd: "stop" });
    console.log(JSON.stringify(res));
    return;
  }

  const sid = args[1];
  let res;
  if (cmd === "close") res = await callDaemon({ cmd: "close", sid });
  else if (cmd === "goto") res = await callDaemon({ cmd: "goto", sid, target: args[2] });
  else if (cmd === "scroll") {
    const val = args[2];
    res =
      val === "top" || val === "bottom"
        ? await callDaemon({ cmd: "scroll", sid, to: val })
        : await callDaemon({ cmd: "scroll", sid, dy: Number(val ?? 700) });
  } else if (cmd === "click") res = await callDaemon({ cmd: "click", sid, target: args[2] });
  else if (cmd === "fill") res = await callDaemon({ cmd: "fill", sid, target: args[2], value: args[3] });
  else if (cmd === "press") res = await callDaemon({ cmd: "press", sid, key: args[2] });
  else if (cmd === "text") res = await callDaemon({ cmd: "text", sid, target: args[2] });
  else if (cmd === "snapshot") res = await callDaemon({ cmd: "snapshot", sid });
  else if (cmd === "shot") res = await callDaemon({ cmd: "shot", sid, name: args[2], full: args.includes("--full") });
  else if (cmd === "console") res = await callDaemon({ cmd: "console", sid });
  else throw new Error(`Unknown command: ${cmd}`);

  if (!res.ok) {
    console.error(`ERROR: ${res.error}`);
    process.exit(1);
  }

  if (cmd === "text") console.log(res.text);
  else if (cmd === "shot") console.log(res.path);
  else if (cmd === "snapshot") {
    console.log(`overflowX=${res.overflowX} (${res.scrollWidth}/${res.clientWidth})`);
    console.log(res.elements.join("\n"));
  } else console.log(JSON.stringify(res));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
