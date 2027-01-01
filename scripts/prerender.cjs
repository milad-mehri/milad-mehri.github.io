const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const directory = process.env.BUILD_PATH || "build";
const index = path.join(directory, "index.html");
const html = fs.readFileSync(index, "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(directory, "asset-manifest.json"), "utf8"));
const dom = new JSDOM(html, { url: "https://milad-mehri.github.io/", runScripts: "outside-only" });
const { window } = dom;
window.TextEncoder = TextEncoder;
window.TextDecoder = TextDecoder;

// Render the same portfolio that visitors see, even when the browser blocks scripts.
const bundle = path.join(directory, manifest.files["main.js"]);
window.eval(fs.readFileSync(bundle, "utf8"));
window.setTimeout(() => {
  const root = window.document.getElementById("root");
  if (!root.querySelector("h1") || !root.querySelector("main")) {
    throw new Error("Portfolio did not render during the build");
  }
  fs.writeFileSync(index, html.replace('<div id="root"></div>', () => root.outerHTML));
  window.close();
}, 100);
