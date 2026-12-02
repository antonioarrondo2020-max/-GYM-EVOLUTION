"use strict";
const fs = require("node:fs");
const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
if (!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(pkg.version || "")) {
  throw new Error("package.json debe contener una versión semántica válida.");
}
const parts = pkg.version.split(".");
const label = "V" + parts[0] + "." + parts[1];
const config = { semver: pkg.version, label, cache: "gym-evolution-" + pkg.version };
fs.writeFileSync("app-version.js", "self.GE_APP_VERSION = Object.freeze(" + JSON.stringify(config) + ");\n");
console.log("Versión generada: " + label + " (" + pkg.version + ")");

const swPath = "sw.js";
const swSource = fs.readFileSync(swPath, "utf8");
if (!swSource.includes('__GE_SW_BUILD_VERSION__')) {
  throw new Error("sw.js no contiene el marcador de versión del Service Worker.");
}
fs.writeFileSync(swPath, swSource.replace('__GE_SW_BUILD_VERSION__', pkg.version));
console.log("Huella del Service Worker actualizada: " + pkg.version);
