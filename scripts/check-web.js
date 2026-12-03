const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

function check(source, label, inputType) {
  const args = ["--check"];
  if (inputType) args.push("--input-type=" + inputType);
  const result = spawnSync(process.execPath, args, { input: source, encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || "Unknown syntax error");
    throw new Error(label + " failed Node syntax validation");
  }
  console.log("OK " + label);
}

const html = fs.readFileSync("index.html", "utf8");
const openingTag = '<script type="module">';
const start = html.indexOf(openingTag);
if (start < 0 || html.indexOf(openingTag, start + openingTag.length) >= 0) {
  throw new Error("Expected exactly one inline module script in index.html");
}
const bodyStart = start + openingTag.length;
const end = html.indexOf("</script>", bodyStart);
if (end < 0) throw new Error("Inline module script is not closed");
check(html.slice(bodyStart, end), "index.html module", "module");
check(fs.readFileSync("firebase-config.js", "utf8"), "firebase-config.js", "module");
for (const id of ["auth", "dashboard", "calls", "localVideo", "remoteVideo", "incomingCalls", "hangupCall"]) {
  if (!html.includes('id="' + id + '"')) throw new Error("Required app element missing: " + id);
}
console.log("Masti Masala Pro web preflight passed.");
