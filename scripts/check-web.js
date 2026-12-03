const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

function check(source, label, inputType) {
  const args = ["--check"];
  if (inputType) args.push("--input-type=" + inputType);
  const result = spawnSync(process.execPath, args, { input: source, encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write((result.stderr || result.stdout || "Unknown syntax error") + "\\n");
    throw new Error(label + " failed Node syntax validation");
  }
  console.log("OK " + label);
}

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script\\s+type=["']module["']\\s*>([\\s\\S]*?)<\\/script>/gi)];
if (scripts.length !== 1) throw new Error("Expected exactly one inline module script in index.html");
check(scripts[0][1], "index.html module", "module");
check(fs.readFileSync("firebase-config.js", "utf8"), "firebase-config.js", "module");
for (const id of ["auth", "dashboard", "calls", "localVideo", "remoteVideo", "incomingCalls", "hangupCall"]) {
  if (!html.includes('id="' + id + '"')) throw new Error("Required app element missing: " + id);
}
console.log("Masti Masala Pro web preflight passed.");
