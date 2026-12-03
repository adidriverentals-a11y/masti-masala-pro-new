const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "masti-masala-check-"));
function check(source, label) {
  const file = path.join(tempDir, label.replace(/[^a-z0-9]/gi, "-") + ".mjs");
  fs.writeFileSync(file, source, "utf8");
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || "Unknown syntax error");
    throw new Error(label + " failed Node syntax validation");
  }
  console.log("OK " + label);
}

try {
  const html = fs.readFileSync("index.html", "utf8");
  const openingTag = '<script type="module">';
  const start = html.indexOf(openingTag);
  if (start < 0 || html.indexOf(openingTag, start + openingTag.length) >= 0) {
    throw new Error("Expected exactly one inline module script in index.html");
  }
  const bodyStart = start + openingTag.length;
  const end = html.indexOf("</script>", bodyStart);
  if (end < 0) throw new Error("Inline module script is not closed");
  check(html.slice(bodyStart, end), "index.html module");
  check(fs.readFileSync("firebase-config.js", "utf8"), "firebase-config.js");
  for (const id of ["auth", "dashboard", "calls", "localVideo", "remoteVideo", "incomingCalls", "hangupCall"]) {
    if (!html.includes('id="' + id + '"')) throw new Error("Required app element missing: " + id);
  }
  console.log("Masti Masala Pro web preflight passed.");
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
