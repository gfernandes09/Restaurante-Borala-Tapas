const { execSync, spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const args = new Set(process.argv.slice(2));
const shouldReset = args.has("--reset") || args.has("--clean");
const port = 3000;
const currentNodeMajor = Number(process.versions.node.split(".")[0] || "0");
const lockFile = path.join(process.cwd(), ".dev-server.lock");

function terminateProcessTree(pid) {
  if (!Number.isFinite(pid) || pid <= 0 || pid === process.pid) return;
  try {
    if (process.platform === "win32") {
      execSync(`taskkill /PID ${pid} /T /F`, { stdio: "ignore" });
    } else {
      process.kill(pid, "SIGKILL");
    }
  } catch {
    // Best effort cleanup.
  }
}

function acquireSingleInstanceLock() {
  try {
    const existingRaw = fs.readFileSync(lockFile, "utf8");
    const existingPid = Number(existingRaw.trim());
    if (Number.isFinite(existingPid) && existingPid > 0 && existingPid !== process.pid) {
      terminateProcessTree(existingPid);
    }
  } catch {
    // No previous lock.
  }

  try {
    fs.writeFileSync(lockFile, String(process.pid), "utf8");
  } catch {
    // Best effort lock.
  }

  const cleanupLock = () => {
    try {
      const current = fs.readFileSync(lockFile, "utf8").trim();
      if (current === String(process.pid)) {
        fs.rmSync(lockFile, { force: true });
      }
    } catch {
      // Ignore cleanup failures.
    }
  };

  process.on("exit", cleanupLock);
  process.on("SIGINT", () => {
    cleanupLock();
    process.exit(130);
  });
  process.on("SIGTERM", () => {
    cleanupLock();
    process.exit(143);
  });
}

function killPortOnWindows(targetPort) {
  try {
    const output = execSync(`netstat -ano | findstr :${targetPort}`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });

    const pids = new Set();
    for (const rawLine of output.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      const parts = line.split(/\s+/);
      const state = parts[3];
      const pid = Number(parts[4]);
      if (state === "LISTENING" && Number.isFinite(pid) && pid > 0 && pid !== process.pid) {
        pids.add(pid);
      }
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
      } catch {
        // Ignore if process already exited.
      }
    }

    return pids.size;
  } catch {
    return 0;
  }
}

function killPortOnUnix(targetPort) {
  try {
    const output = execSync(`lsof -ti tcp:${targetPort}`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });

    const pids = Array.from(
      new Set(
        output
          .split(/\r?\n/)
          .map((line) => Number(line.trim()))
          .filter((pid) => Number.isFinite(pid) && pid > 0 && pid !== process.pid)
      )
    );

    for (const pid of pids) {
      try {
        process.kill(pid, "SIGKILL");
      } catch {
        // Ignore if process already exited.
      }
    }

    return pids.length;
  } catch {
    return 0;
  }
}

function removeBuildCaches() {
  for (const dirName of [".next", ".next-dev"]) {
    const fullPath = path.join(process.cwd(), dirName);
    try {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } catch {
      // Best effort cleanup.
    }
  }
}

acquireSingleInstanceLock();

const killed = process.platform === "win32" ? killPortOnWindows(port) : killPortOnUnix(port);

if (shouldReset) {
  removeBuildCaches();
}

if (killed > 0) {
  console.log(`[dev] Freed port ${port} by terminating ${killed} process(es).`);
}
if (shouldReset) {
  console.log("[dev] Cleared .next and .next-dev caches.");
}

const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const nextBinRelative = path.join("node_modules", "next", "dist", "bin", "next");
const devArgs = [nextBin, "dev", "--turbopack", "-p", String(port)];

const shouldUseNode22 = currentNodeMajor >= 25;
let child;

if (shouldUseNode22) {
  console.log("[dev] Using Node 22 runtime for Next.js dev stability.");
  if (process.platform === "win32") {
    const command = `npx -y node@22 ${nextBinRelative} dev --turbopack -p ${port}`;
    child = spawn("cmd.exe", ["/d", "/s", "/c", command], {
      cwd: process.cwd(),
      stdio: "inherit",
      env: process.env,
      windowsHide: false,
    });
  } else {
    child = spawn("npx", ["-y", "node@22", ...devArgs], {
      cwd: process.cwd(),
      stdio: "inherit",
      env: process.env,
    });
  }
} else {
  child = spawn(process.execPath, devArgs, {
    cwd: process.cwd(),
    stdio: "inherit",
    env: process.env,
  });
}

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
