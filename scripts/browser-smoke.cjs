"use strict";

const { chromium } = require("playwright");

const BASE_URL = process.env.GYM_EVOLUTION_URL || "http://127.0.0.1:4173/";
const languages = [
  { code: "es", nav: ["Inicio", "Rutina", "Nutrición", "EVO AI", "Progreso", "Perfil"], profile: "Mi perfil" },
  { code: "en", nav: ["Home", "Workout", "Nutrition", "EVO AI", "Progress", "Profile"], profile: "My profile" },
  { code: "fr", nav: ["Accueil", "Entraînement", "Nutrition", "EVO AI", "Progrès", "Profil"], profile: "Mon profil" },
  { code: "de", nav: ["Start", "Training", "Ernährung", "EVO AI", "Fortschritt", "Profil"], profile: "Mein Profil" },
  { code: "it", nav: ["Home", "Allenamento", "Nutrizione", "EVO AI", "Progressi", "Profilo"], profile: "Il mio profilo" },
  { code: "pt", nav: ["Início", "Treino", "Nutrição", "EVO AI", "Progresso", "Perfil"], profile: "O meu perfil" }
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const results = [];
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response || !response.ok()) throw new Error("La aplicación no responde correctamente: HTTP " + (response && response.status()));
    await page.waitForFunction(() => document.body.classList.contains("app-ready"), null, { timeout: 30000 });
    const packageVersion = require("../package.json").version.split(".");
    const expectedLabel = "V" + packageVersion[0] + "." + packageVersion[1];
    const versionState = await page.evaluate(() => ({
      generated: window.GE_APP_VERSION?.label,
      header: document.querySelector("header .tag")?.textContent || "",
      footer: document.querySelector("footer")?.textContent || ""
    }));
    if (versionState.generated !== expectedLabel || !versionState.header.includes(expectedLabel) || !versionState.footer.includes(expectedLabel)) {
      throw new Error("La versión generada no coincide con la versión visible: " + JSON.stringify(versionState) + "; esperada " + expectedLabel);
    }
    await page.locator('button[data-tab="profile"]').click();
    await page.locator("#geLanguage").waitFor({ state: "visible", timeout: 15000 });

    for (const language of languages) {
      await page.locator("#geLanguage").selectOption(language.code);
      await page.waitForFunction(code => window.GymI18n && window.GymI18n.language === code, language.code, { timeout: 10000 });
      const nav = await page.locator("#nav button").allTextContents();
      const normalizedNav = nav.map(value => value.replace(/\\s+/g, " ").trim());
      if (JSON.stringify(normalizedNav) !== JSON.stringify(language.nav)) {
        throw new Error(language.code + ": navegación incorrecta. Esperado " + JSON.stringify(language.nav) + "; recibido " + JSON.stringify(normalizedNav));
      }
      const heading = (await page.locator("#profile h1").innerText()).trim();
      if (heading !== language.profile) throw new Error(language.code + ": encabezado de perfil incorrecto: " + heading);
      const selectorHeading = (await page.locator("#profile .card h2").first().innerText()).trim();
      if (language.code === "fr" && selectorHeading !== "Langue") throw new Error("fr: el selector de idioma no está traducido.");
      const layout = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth
      }));
      if (layout.document > layout.viewport + 2 || layout.body > layout.viewport + 2) {
        throw new Error(language.code + ": desbordamiento horizontal en móvil: " + JSON.stringify(layout));
      }
      results.push(language.code + ": OK");
    }

    await page.locator("#geLanguage").selectOption("es");
    const privacy = await page.evaluate(() => {
      const keyA = "ge_v5_user_privacy-smoke-a";
      const keyB = "ge_v5_user_privacy-smoke-b";
      const guestKey = "ge_v5_guest";
      const payload = name => JSON.stringify({ profile: { name }, history: [], activeSession: { id: name } });
      localStorage.setItem(keyA, payload("ACCOUNT_A"));
      localStorage.setItem(keyB, payload("ACCOUNT_B"));
      localStorage.setItem(guestKey, payload("GUEST"));
      const a = loadUserLocalData("privacy-smoke-a");
      const b = loadUserLocalData("privacy-smoke-b");
      const guest = loadGuestLocalData();
      const result = {
        a: a.profile.name,
        b: b.profile.name,
        guest: guest.profile.name,
        activeSessionPreserved: a.activeSession?.id === "ACCOUNT_A",
        deleteControlPresent: !!document.querySelector("#deleteAccountOpen"),
        deleteControlDisabledWithoutAccount: document.querySelector("#deleteAccountOpen")?.disabled === true
      };
      localStorage.removeItem(keyA);
      localStorage.removeItem(keyB);
      localStorage.removeItem(guestKey);
      return result;
    });
    if (privacy.a !== "ACCOUNT_A" || privacy.b !== "ACCOUNT_B" || privacy.guest !== "GUEST" || !privacy.activeSessionPreserved || !privacy.deleteControlPresent || !privacy.deleteControlDisabledWithoutAccount) {
      throw new Error("Aislamiento local o controles de privacidad incorrectos: " + JSON.stringify(privacy));
    }
    results.push("aislamiento local por UID, invitado y sesión activa: OK");
    if (errors.length) throw new Error("Errores JavaScript del navegador: " + errors.join(" | "));
    console.log("GYM EVOLUTION — pruebas automáticas de navegador (390 × 844)");
    console.log(results.join("\n"));
    console.log("Inicio, seis idiomas, navegación, perfil y desbordamiento móvil: OK.");
  } catch (error) {
    console.error("PRUEBAS DE NAVEGADOR: FAIL");
    console.error(error.stack || error);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
