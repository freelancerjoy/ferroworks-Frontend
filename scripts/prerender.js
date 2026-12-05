import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "../dist");

const ROUTES = [
  "/",
  "/diensten",
  "/diensten/engineering",
  "/diensten/productie",
  "/diensten/coating",
  "/diensten/montage",
  "/diensten/reparatie",
  "/sectoren",
  "/kwaliteit",
  "/over-ons",
  "/contact",
  "/projecten",
  "/blog",
  "/privacy-policy",
  "/algemene-voorwaarden",
];

// Simple static file server for dist/
function startServer(port = 4173) {
  const mimeTypes = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
  };

  const server = http.createServer((req, res) => {
    let reqPath = req.url.split("?")[0];
    let filePath = path.join(distDir, reqPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    if (!fs.existsSync(filePath)) {
      filePath = path.join(distDir, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";

    try {
      const content = fs.readFileSync(filePath);
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    } catch (err) {
      res.writeHead(500);
      res.end("Server error: " + err.message);
    }
  });

  return new Promise((resolve) => {
    server.listen(port, () => {
      resolve(server);
    });
  });
}

async function prerender() {
  // Preserve an empty root for route-specific server rendering.
  fs.copyFileSync(path.join(distDir, "index.html"), path.join(distDir, "index.ssr.html"));
  console.log("⚡ Starting Static Pre-renderer (SSG) for FerroWorks...");
  const port = 4173;
  const server = await startServer(port);

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    for (const route of ROUTES) {
      const url = `http://localhost:${port}${route}`;
      console.log(`  📄 Pre-rendering: ${route}`);
      await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });

      // Give a tiny moment for React dynamic state/CMS to settle
      await new Promise((r) => setTimeout(r, 400));

      const html = await page.content();

      const routeDir = route === "/" ? distDir : path.join(distDir, route.replace(/^\//, ""));
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }

      const outPath = path.join(routeDir, "index.html");
      fs.writeFileSync(outPath, html, "utf8");
    }

    console.log("✅ Successfully pre-rendered all static HTML pages for SEO!");
  } catch (err) {
    console.error("⚠️ Pre-render warning:", err.message);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

prerender();
