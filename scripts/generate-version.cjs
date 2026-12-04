"use strict";
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
if (!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(pkg.version || "")) {
  throw new Error("package.json debe contener una versión semántica válida.");
}

// Every published commit gets a distinct Service Worker identity. This is
// essential: a static package version alone cannot invalidate an installed
// worker when several fixes are published without bumping package.json.
const revision = (process.env.GITHUB_SHA || execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim()).slice(0, 12);
if (!/^[0-9a-f]{7,40}$/i.test(revision)) {
  throw new Error("No se pudo determinar una revisión única para la publicación.");
}

const parts = pkg.version.split(".");
const label = "V" + parts[0] + "." + parts[1];
const buildId = pkg.version + "+" + revision;
const config = {
  semver: pkg.version,
  label,
  buildId,
  revision,
  cache: "gym-evolution-" + buildId.replace(/[^0-9A-Za-z-]/g, "-")
};
fs.writeFileSync("app-version.js", "self.GE_APP_VERSION = Object.freeze(" + JSON.stringify(config) + ");\n");
console.log("Versión generada: " + label + " (" + buildId + ")");

const swPath = "sw.js";
const marker = "__GE_SW_BUILD_VERSION__";
const swSource = fs.readFileSync(swPath, "utf8");
if (!swSource.includes(marker)) {
  throw new Error("sw.js no contiene el marcador de versión del Service Worker.");
}
fs.writeFileSync(swPath, swSource.replace(marker, buildId));
console.log("Identidad única del Service Worker generada: " + buildId);
