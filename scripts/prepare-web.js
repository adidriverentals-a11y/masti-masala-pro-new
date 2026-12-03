const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
fs.mkdirSync(output, { recursive: true });

for (const file of ["index.html", "firebase-config.js"]) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error("Required web app file is missing: " + file);
  }
  fs.copyFileSync(source, path.join(output, file));
}
console.log("Prepared Masti Masala Pro web files for Android.");
