import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(currentDir, "..");
const backendDir = path.resolve(frontendDir, "..", "backend");
const isWindows = process.platform === "win32";

function npmProcessArgs(args) {
  return isWindows ? ["cmd.exe", ["/d", "/s", "/c", "npm", ...args]] : ["npm", args];
}

function isBackendReady() {
  return new Promise((resolve) => {
    const request = http.get("http://localhost:4000/health", (response) => {
      response.resume();
      resolve(response.statusCode === 200);
    });
    request.on("error", () => resolve(false));
    request.setTimeout(800, () => {
      request.destroy();
      resolve(false);
    });
  });
}

function startProcess(name, command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    stdio: "inherit",
    shell: false,
    env: process.env,
  });

  child.on("exit", (code, signal) => {
    if (signal) {
      console.log(`${name} stopped (${signal})`);
      return;
    }
    if (code) {
      console.error(`${name} exited with code ${code}`);
    }
  });

  return child;
}

const children = [];

if (!(await isBackendReady())) {
  console.log("Starting backend API on http://localhost:4000");
  children.push(startProcess("backend", ...npmProcessArgs(["run", "dev"]), backendDir));
} else {
  console.log("Backend API already running on http://localhost:4000");
}

children.push(startProcess("frontend", ...npmProcessArgs(["run", "dev:vite"]), frontendDir));

function stopAll() {
  for (const child of children) {
    if (!child.killed) child.kill("SIGTERM");
  }
}

process.on("SIGINT", () => {
  stopAll();
  process.exit(0);
});

process.on("SIGTERM", () => {
  stopAll();
  process.exit(0);
});
