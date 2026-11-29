#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const languages = ["es", "en", "fr", "de", "it", "pt"];
const errors = [], warnings = [];
const read = (file) => fs.readFileSync(file, "utf8");

function loadDictionaries(source) {
  const marker = "})();", at = source.lastIndexOf(marker);
  if (at < 0) throw new Error("No se encontró el cierre esperado de i18n.js");
  const instrumented = source.slice(0, at) + "globalThis.__GE_LABELS__ = labels;\n" + source.slice(at);
  const sandbox = {
    window: { addEventListener() {} },
    document: { readyState: "loading", addEventListener() {} },
    localStorage: { getItem() { return "es"; }, setItem() {} }, console
  };
  vm.runInNewContext(instrumented, sandbox, { filename: "i18n.js", timeout: 5000 });
  return sandbox.__GE_LABELS__;
}
function translateLikeApp(input, dictionary) {
  if (Object.prototype.hasOwnProperty.call(dictionary, input)) return dictionary[input];
  let result = input;
  const entries = Object.entries(dictionary).filter(([key, value]) =>
    key.trim().length >= 3 && value !== undefined && key !== value && !/^\d+$/.test(key.trim())
  ).sort((a, b) => b[0].length - a[0].length);
  const isWord = (ch) => !!ch && /[\p{L}\p{N}_]/u.test(ch);
  for (const [key, value] of entries) {
    let from = 0, index;
    while ((index = result.indexOf(key, from)) !== -1) {
      const before = index > 0 ? result[index - 1] : "";
      const after = result[index + key.length] || "";
      if ((!isWord(key[0]) || !isWord(before)) && (!isWord(key[key.length - 1]) || !isWord(after))) {
        result = result.slice(0, index) + value + result.slice(index + key.length);
        from = index + String(value).length;
      } else from = index + key.length;
    }
  }
  return result;
}
function isCovered(value, dictionary) {
  if (Object.prototype.hasOwnProperty.call(dictionary, value)) return true;
  const keys = Object.keys(dictionary).filter(key => key.trim().length >= 3);
  return keys.some(key => value.includes(key)) || translateLikeApp(value, dictionary) !== value;
}
function decodeEntities(value) {
  return value.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function auditVisibleHtml(html, dictionaries) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "");
  const nodes = [...clean.matchAll(/>([^<>]+)</g)].map(m => decodeEntities(m[1]).replace(/\s+/g, " ").trim())
    .filter(value => value && /[\p{L}]/u.test(value));
  const version = JSON.parse(read("package.json")).version.split(".");
  const versionLabel = "V" + version[0] + "." + version[1];
  const escapedVersion = versionLabel.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\  const allow = /^(GYM EVOLUTION|EVO AI|V7\.6|RIR|kg|cm|kcal|g|ml|[A-Z0-9 ·–—+.,:/()-]+)$/u;");
  const allow = new RegExp("^(GYM EVOLUTION|EVO AI|" + escapedVersion + "|\\\\{\\\\{version\\\\}\\\\}|RIR|kg|cm|kcal|g|ml|[A-Z0-9 ·–—+.,:/()-]+)$", "u");
  const unique = [...new Set(nodes)].filter(value => !allow.test(value));
  for (const language of languages.filter(x => x !== "es")) {
    const missing = unique.filter(value => !isCovered(value, dictionaries[language] || {}));
    if (missing.length) errors.push(language + ": " + missing.length + " texto(s) visible(s) de index.html sin traducción detectada. Ejemplos: " + missing.slice(0, 8).join(" | "));
  }
}
function auditDynamicTrCalls(html, dictionaries) {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join("\n");
  const values = [], pattern = /\btr\(\s*(["'])([^"'\\]*(?:\\.[^"'\\]*)*)\1\s*\)/g;
  let match;
  while ((match = pattern.exec(scripts))) {
    const value = match[2].replace(/\\(['"\\])/g, "$1");
    if (value && /[\p{L}]/u.test(value)) values.push(value);
  }
  for (const language of languages.filter(x => x !== "es")) {
    const missing = [...new Set(values)].filter(value => !isCovered(value, dictionaries[language] || {}));
    if (missing.length) errors.push(language + ": " + missing.length + " texto(s) dinámico(s) usado(s) con tr() sin traducción. Ejemplos: " + missing.slice(0, 8).join(" | "));
  }
}
function checkJavaScriptSyntax(html) {
  for (const file of ["i18n.js", "update.js"]) {
    try { new vm.Script(read(file), { filename: file }); } catch (e) { errors.push(file + ": " + e.message); }
  }
  const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  let index = 0;
  for (const block of blocks) {
    if (/\bsrc\s*=/.test(block[1]) || !block[2].trim()) continue;
    index++;
    try { new vm.Script(block[2], { filename: "index.html:inline-script-" + index }); }
    catch (e) { errors.push("index.html script " + index + ": " + e.message); }
  }
}
try {
  const source = read("i18n.js"), html = read("index.html"), dictionaries = loadDictionaries(source);
  for (const language of languages) if (!dictionaries[language] || typeof dictionaries[language] !== "object") errors.push("No existe el diccionario requerido: " + language);
  const allKeys = new Set();
  for (const language of languages.filter(x => x !== "es")) for (const key of Object.keys(dictionaries[language] || {})) allKeys.add(key);
  console.log("GYM EVOLUTION — auditoría de idiomas");
  console.log("Idiomas: " + languages.join(", "));
  console.log("Claves de traducción detectadas: " + allKeys.size);
  for (const language of languages.filter(x => x !== "es")) {
    const dictionary = dictionaries[language] || {};
    const missing = [...allKeys].filter(key => !Object.prototype.hasOwnProperty.call(dictionary, key) || dictionary[key] === undefined || String(dictionary[key]).trim() === "");
    const identical = [...allKeys].filter(key => Object.prototype.hasOwnProperty.call(dictionary, key) && String(dictionary[key]).trim() === key.trim());
    console.log(language + ": " + Object.keys(dictionary).length + "/" + allKeys.size + " claves; " + missing.length + " ausentes; " + identical.length + " idénticas al original (revisión recomendada).");
    if (missing.length) errors.push(language + ": faltan " + missing.length + " claves. Ejemplos: " + missing.slice(0, 10).join(" | "));
    if (identical.length) warnings.push(language + ": " + identical.length + " traducciones idénticas al original; pueden ser nombres propios o términos técnicos y requieren revisión.");
  }
  auditVisibleHtml(html, dictionaries);
  auditDynamicTrCalls(html, dictionaries);
  checkJavaScriptSyntax(html);
  if (warnings.length) { console.log("\nAVISOS:"); warnings.forEach(x => console.log("⚠ " + x)); }
  if (errors.length) {
    console.error("\nRESULTADO: FAIL"); errors.forEach(x => console.error("✖ " + x)); process.exitCode = 1;
  } else console.log("\nRESULTADO: OK — cobertura comprobada y sintaxis JavaScript válida.");
} catch (e) { console.error("RESULTADO: FAIL — auditoría no ejecutable: " + e.stack); process.exitCode = 1; }
