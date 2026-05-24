import { spawn } from "node:child_process";
import { createConnection } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(rootDir, "..");
const backendDir = path.join(projectRoot, "backend");

function waitForPort(port, host = "127.0.0.1", timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const startedAt = Date.now();

    const check = () => {
      const socket = createConnection({ port, host });
      socket.once("connect", () => {
        socket.end();
        resolve();
      });
      socket.once("error", () => {
        if (Date.now() - startedAt > timeoutMs) {
          reject(new Error(`Timeout waiting for ${host}:${port}`));
          return;
        }
        setTimeout(check, 300);
      });
    };

    check();
  });
}

function spawnProcess(command, args, options = {}) {
  const child = spawn(command, args, {
    cwd: projectRoot,
    stdio: "inherit",
    shell: true,
    ...options
  });

  child.on("exit", (code) => {
    if (typeof code === "number" && code !== 0) {
      process.exitCode = code;
    }
  });

  return child;
}

const backend = spawnProcess("go", ["run", "."], { cwd: backendDir });

await waitForPort(8080).catch((error) => {
  console.error("[dev] backend not ready:", error.message);
  backend.kill();
  process.exit(1);
});

const web = spawnProcess("pnpm", ["vite", "--host", "127.0.0.1", "--port", "5180"]);

const shutdown = () => {
  web.kill();
  backend.kill();
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
