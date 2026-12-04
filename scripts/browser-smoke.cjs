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
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: "block" });
    page.on("pageerror", error => errors.push(error.message));
    await page.addInitScript(() => localStorage.setItem("ge_test_mode", "1"));
    const response = await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response || !response.ok()) throw new Error("La aplicación no responde correctamente: HTTP " + (response && response.status()));
    await page.waitForFunction(() => document.body.classList.contains("app-ready"), null, { timeout: 30000 });
    await page.waitForFunction(() => window.GE_LOCAL_DATA_READY === true, null, { timeout: 45000 });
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
    await page.waitForFunction(() => testMode === false && localStorage.getItem("ge_test_mode") === null && document.querySelector("#testTools")?.classList.contains("hidden") === true, null, { timeout: 30000 });
    const startupGate = await page.evaluate(() => ({ modeDisabled: testMode === false, legacyFlagCleared: localStorage.getItem("ge_test_mode") === null, toolsHidden: document.querySelector("#testTools")?.classList.contains("hidden") === true }));
    if (!startupGate.modeDisabled || !startupGate.legacyFlagCleared || !startupGate.toolsHidden) throw new Error("El modo de pruebas se activó sin ADMIN al iniciar: " + JSON.stringify(startupGate));
    results.push("modo de pruebas: marca local manipulada no activa el modo y la herramienta queda oculta sin ADMIN: OK");
    const swBuild = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "sw.js"), "utf8");
    const versionSource = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "app-version.js"), "utf8");
    const versionStart = versionSource.indexOf("Object.freeze(");
    const versionEnd = versionSource.lastIndexOf(");");
    const generatedBuild = versionStart >= 0 && versionEnd > versionStart
      ? JSON.parse(versionSource.slice(versionStart + "Object.freeze(".length, versionEnd))
      : null;
    if (!generatedBuild || !generatedBuild.revision || !generatedBuild.buildId.endsWith("+" + generatedBuild.revision)) {
      throw new Error("No se ha generado una identidad única para esta publicación: " + JSON.stringify(generatedBuild));
    }
    if (!swBuild.includes('GE_SW_BUILD_VERSION = "' + generatedBuild.buildId + '"')) {
      throw new Error("La huella del Service Worker no coincide con el identificador de esta publicación.");
    }
    if (!generatedBuild.cache.includes(generatedBuild.revision)) {
      throw new Error("La caché del Service Worker no cambia entre publicaciones: " + generatedBuild.cache);
    }
    results.push("Service Worker: identidad y caché únicas por publicación: OK");

    // Personal routines: create a plan, add a day and exercise, record it, finish, and verify persistence.
    await page.locator('button[data-tab="routine"]').click();
    await page.locator("#customRoutineName").fill("Mi rutina de prueba");
    await page.locator("#createCustomRoutine").click();
    await page.locator("#customDayName").fill("Día A");
    await page.locator("#addCustomDay").click();
    await page.locator("#customExerciseName").fill("Press personalizado");
    await page.locator("#customMuscle").fill("Pecho");
    await page.locator("#customTarget").fill("8–12");
    await page.locator("#customEquipment").fill("Máquina");
    await page.locator("#addCustomExercise").click();
    const customRoutineState = await page.evaluate(() => JSON.parse(localStorage.getItem("ge_v5_guest") || "{}").customRoutines || []);
    if (customRoutineState.length !== 1 || customRoutineState[0].days?.[0]?.e?.[0]?.[0] !== "Press personalizado") {
      throw new Error("La rutina propia no se guardó correctamente: " + JSON.stringify(customRoutineState));
    }
    await page.locator("#startSession").click();
    await page.locator("#kg0").fill("20");
    await page.locator("#rp0").fill("10,10");
    await page.locator("#ri0").selectOption("3");
    await page.locator("#exercises .exercise button.primary").click();
    const recordedCustomExercise = await page.evaluate(() => (JSON.parse(localStorage.getItem("ge_v5_guest") || "{}").history || []).some(x => x.exercise === "Press personalizado"));
    if (!recordedCustomExercise) throw new Error("El ejercicio de una rutina propia no se registró.");
    await page.locator("#finishSession").click();
    const finishedCustomSession = await page.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem("ge_v5_guest") || "{}");
      return saved.sessions?.some(x => x.routineName === "Mi rutina de prueba" && x.day === "Día A");
    });
    if (!finishedCustomSession) throw new Error("La sesión de la rutina propia no se guardó.");
    results.push("rutinas propias: crear, añadir ejercicios, registrar sesión y guardar: OK");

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

    await page.locator('button[data-tab="routine"]').click();
    const routinePlaceholderExpectations = {
      es: ["Ej. Lunes · Torso", "Ej. Press de pecho", "Ej. Pecho"],
      en: ["E.g. Monday · Upper body", "E.g. Chest press", "E.g. Chest"],
      fr: ["Ex. Lundi · Haut du corps", "Ex. Presse pectorale", "Ex. Pectoraux"],
      de: ["z. B. Montag · Oberkörper", "z. B. Brustpresse", "z. B. Brust"],
      it: ["Es. Lunedì · Parte superiore", "Es. Pressa per pettorali", "Es. Pettorali"],
      pt: ["Ex.: Segunda-feira · Tronco", "Ex.: Press de peito", "Ex.: Peitorais"]
    };
    for (const language of languages) {
      await page.locator("#geLanguage").evaluate((select, code) => { select.value = code; select.dispatchEvent(new Event("change", { bubbles: true })); }, language.code);
      await page.waitForFunction(code => window.GymI18n?.language === code, language.code, { timeout: 10000 });
      const placeholders = await page.evaluate(() => [
        document.querySelector("#customDayName")?.placeholder,
        document.querySelector("#customExerciseName")?.placeholder,
        document.querySelector("#customMuscle")?.placeholder
      ]);
      if (JSON.stringify(placeholders) !== JSON.stringify(routinePlaceholderExpectations[language.code])) {
        throw new Error(language.code + ": ejemplos de rutinas sin traducir correctamente. Esperado " + JSON.stringify(routinePlaceholderExpectations[language.code]) + "; recibido " + JSON.stringify(placeholders));
      }
    }
    results.push("rutinas propias: tres ejemplos de campos traducidos correctamente en los seis idiomas: OK");

    await page.locator("#geLanguage").evaluate((select, code) => { select.value = code; select.dispatchEvent(new Event("change", { bubbles: true })); }, "es");
    await page.waitForFunction(() => window.GymI18n?.language === "es", null, { timeout: 10000 });

    // Regression test: routine phase must survive a full reload using isolated guest storage.
    await page.locator('button[data-tab="routine"]').click();
    await page.locator("#phase").selectOption("3");
    const savedThree = await page.evaluate(() => JSON.parse(localStorage.getItem("ge_v5_guest") || "{}").routinePhase === 3);
    if (!savedThree) throw new Error("La selección de 3 series no se guardó en los datos locales.");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.classList.contains("app-ready"), null, { timeout: 30000 });
    await page.waitForFunction(() => window.GE_LOCAL_DATA_READY === true, null, { timeout: 45000 });
    const reloadStorageState = await page.evaluate(() => { let saved = null; try { saved = JSON.parse(localStorage.getItem("ge_v5_guest") || "null"); } catch (error) { saved = { parseError: error.message }; } return { guestKeyPresent: localStorage.getItem("ge_v5_guest") !== null, routinePhase: saved?.routinePhase ?? null, syncOwner: localStorage.getItem("ge_cloud_sync_user"), testModeFlag: localStorage.getItem("ge_test_mode"), localDataReady: window.GE_LOCAL_DATA_READY === true, testMode: window.testMode ?? null, keys: Object.keys(localStorage).filter(key => key.startsWith("ge_v5")) }; });
    if (Number(reloadStorageState.routinePhase) !== 3) throw new Error("La fase no está en ge_v5_guest después de recargar: " + JSON.stringify(reloadStorageState));
    await page.locator('button[data-tab="routine"]').click();
    await page.waitForFunction(() => document.querySelector("#phase")?.value === "3", null, { timeout: 15000 });
    const restoredThree = await page.locator("#phase").inputValue();
    const labelThree = await page.locator("#phaseText").innerText();
    const exerciseThree = await page.locator("#exercises").innerText();
    if (restoredThree !== "3" || !labelThree.includes("3 series") || !exerciseThree.includes("3 series")) {
      throw new Error("La fase Normal · 3 series no sobrevivió al refresco: selector=" + restoredThree + "; etiqueta=" + labelThree);
    }
    await page.locator("#phase").selectOption("2");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.classList.contains("app-ready"), null, { timeout: 30000 });
    await page.locator('button[data-tab="routine"]').click();
    const restoredTwo = await page.locator("#phase").inputValue();
    if (restoredTwo !== "2" || !((await page.locator("#phaseText").innerText()).includes("2 series"))) {
      throw new Error("La fase Vuelta · 2 series no sobrevivió al refresco: selector=" + restoredTwo);
    }
    results.push("rutina: 3 series y 2 series se guardan y restauran tras refrescar: OK");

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

    const deletionStatus = await page.evaluate(() => ({
      verified: accountDeletionStatusMessage(true, true),
      incomplete: accountDeletionStatusMessage(true, false),
      localFailure: accountDeletionStatusMessage(false, true)
    }));
    if (!deletionStatus.verified.includes("La cuenta se ha eliminado") ||
        !deletionStatus.incomplete.includes("no se pudo verificar") ||
        deletionStatus.incomplete.includes("Los datos locales asociados a esa cuenta se han borrado") ||
        !deletionStatus.localFailure.includes("no se pudo limpiar")) {
      throw new Error("La interfaz no distingue correctamente los resultados de eliminación: " + JSON.stringify(deletionStatus));
    }
    results.push("eliminación de cuenta: distingue verificación completa, incompleta y fallo de limpieza local: OK");
    const productionSource = await page.content();
    if (productionSource.includes("72a8eb13-5c35-4a00-b948-640e56d070b8") || productionSource.includes("cloudDiscardDeletedTestAccount")) {
      throw new Error("El frontend publicado aún contiene el UID o la limpieza automática de la cuenta de pruebas.");
    }
    results.push("UID fijo y limpieza automática de cuenta de pruebas ausentes: OK");

    const testModeAccess = await page.evaluate(async () => {
      const previous = {
        user: cloudUser, plan: { ...cloudPlanState }, mode: testMode, data,
        fetchPlan: cloudFetchAccountPlan, alert: window.alert, confirm: window.confirm,
        testData: localStorage.getItem("ge_test_v1"), testFlag: localStorage.getItem("ge_test_mode")
      };
      let alerts = [];
      try {
        window.alert = message => alerts.push(String(message));
        cloudUser = { id: "ordinary-user", email: "ordinary@example.invalid" };
        cloudPlanState = { plan: "free", status: "active", role: "user", verified: true };
        testMode = false;
        updateTestModeUI();
        await $("enterTestMode").onclick();
        const ordinaryBlocked = !testMode && $("testTools").classList.contains("hidden") && alerts.length > 0;
        cloudUser = { id: "verified-demo", email: "demo@example.invalid" };
        cloudFetchAccountPlan = async () => {
          cloudPlanState = { plan: "free", status: "active", role: "demo", verified: true };
        };
        updateTestModeUI();
        await $("enterTestMode").onclick();
        const demoAllowed = testMode && !$("testTools").classList.contains("hidden") && localStorage.getItem("ge_test_mode") === "1";
        window.confirm = () => true;
        $("exitTestMode").onclick();
        const demoCanExit = !testMode && localStorage.getItem("ge_test_mode") === null;
        cloudUser = { id: "verified-admin", email: "admin@example.invalid" };
        cloudFetchAccountPlan = async () => {
          cloudPlanState = { plan: "premium", status: "active", role: "admin", verified: true };
        };
        updateTestModeUI();
        await $("enterTestMode").onclick();
        const adminAllowed = testMode && !$("testTools").classList.contains("hidden") && localStorage.getItem("ge_test_mode") === "1";
        $("exitTestMode").onclick();
        const adminCanExit = !testMode && localStorage.getItem("ge_test_mode") === null;
        return { ordinaryBlocked, demoAllowed, demoCanExit, adminAllowed, adminCanExit };
      } finally {
        testMode = previous.mode;
        data = previous.data;
        cloudUser = previous.user;
        cloudPlanState = previous.plan;
        cloudFetchAccountPlan = previous.fetchPlan;
        window.alert = previous.alert;
        window.confirm = previous.confirm;
        if (previous.testData === null) localStorage.removeItem("ge_test_v1"); else localStorage.setItem("ge_test_v1", previous.testData);
        if (previous.testFlag === null) localStorage.removeItem("ge_test_mode"); else localStorage.setItem("ge_test_mode", previous.testFlag);
        updateTestModeUI();
      }
    });
    if (!testModeAccess.ordinaryBlocked || !testModeAccess.demoAllowed || !testModeAccess.demoCanExit || !testModeAccess.adminAllowed || !testModeAccess.adminCanExit) {
      throw new Error("El control ADMIN del modo de pruebas falló: " + JSON.stringify(testModeAccess));
    }
    results.push("modo de pruebas: usuario normal bloqueado, DEMO limitado y ADMIN verificado autorizados; salida correcta: OK");

    const syncRace = await page.evaluate(async () => {
      const previous = {
        client: cloudClient, user: cloudUser, epoch: cloudSessionEpoch,
        resolved: cloudResolved, busy: cloudBusy, changed: cloudChangedDuringSave,
        mode: testMode, data
      };
      if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
      let releaseUpsert;
      let signalStarted;
      const waitForRelease = new Promise(resolve => { releaseUpsert = resolve; });
      const started = new Promise(resolve => { signalStarted = resolve; });
      let writtenRow = null;
      let fetchCount = 0;
      const fakeClient = {
        from(table) {
          if (table !== "user_app_data") throw new Error("Tabla inesperada: " + table);
          return {
            upsert: async row => {
              writtenRow = row;
              signalStarted();
              await waitForRelease;
              return { error: null };
            },
            select() {
              fetchCount += 1;
              return { eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) };
            }
          };
        }
      };
      try {
        cloudClient = fakeClient;
        cloudUser = { id: "sync-race-account-A", email: "a@example.invalid" };
        cloudSessionEpoch = 90101;
        cloudResolved = true;
        cloudBusy = false;
        cloudChangedDuringSave = false;
        testMode = false;
        data = { profile: { name: "A" }, history: [], sessions: [], weights: [], measurements: [], meals: [], challenge: {}, nutritionSettings: {}, nutritionSwaps: {} };
        localStorage.removeItem("ge_cloud_sync_user");
        localStorage.removeItem("ge_cloud_last_updated_sync-race-account-A");
        const upload = cloudPushLocal(false, "sync-race-account-A", 90101);
        await started;
        cloudUser = { id: "sync-race-account-B", email: "b@example.invalid" };
        cloudSessionEpoch = 90102;
        cloudResolved = false;
        releaseUpsert();
        await upload;
        return {
          wroteOnlyCapturedUid: writtenRow?.user_id === "sync-race-account-A",
          skippedOldSessionReadback: fetchCount === 1,
          didNotMarkOldAccountAsCurrent: localStorage.getItem("ge_cloud_sync_user") !== "sync-race-account-A",
          didNotWriteOldTimestamp: localStorage.getItem("ge_cloud_last_updated_sync-race-account-A") === null
        };
      } finally {
        cloudClient = previous.client;
        cloudUser = previous.user;
        cloudSessionEpoch = previous.epoch;
        cloudResolved = previous.resolved;
        cloudBusy = false;
        cloudChangedDuringSave = previous.changed;
        testMode = previous.mode;
        data = previous.data;
        localStorage.removeItem("ge_cloud_sync_user");
        localStorage.removeItem("ge_cloud_last_updated_sync-race-account-A");
      }
    });
    if (!syncRace.wroteOnlyCapturedUid || !syncRace.skippedOldSessionReadback || !syncRace.didNotMarkOldAccountAsCurrent || !syncRace.didNotWriteOldTimestamp) {
      throw new Error("La protección de cambio de cuenta durante una subida falló: " + JSON.stringify(syncRace));
    }
    results.push("sincronización: respuesta tardía descartada al cambiar de UID: OK");

    const storageQuota = await page.evaluate(() => {
      const previous = { testMode, data, alert: window.alert, notified: storageFailureNotified };
      const originalSetItem = Storage.prototype.setItem;
      let alertMessage = "";
      try {
        testMode = true;
        data = { profile: { name: "QUOTA_TEST" }, history: [], sessions: [], weights: [], measurements: [], meals: [], challenge: {}, nutritionSettings: {}, nutritionSwaps: {} };
        window.alert = message => { alertMessage = String(message); };
        Storage.prototype.setItem = function(key, value) {
          if (key === "ge_test_v1") throw new DOMException("Quota exceeded", "QuotaExceededError");
          return originalSetItem.call(this, key, value);
        };
        const saved = persist();
        return {
          failedCleanly: saved === false,
          notifiedUser: alertMessage.includes("No se pudo guardar en este dispositivo"),
          memoryPreserved: data.profile.name === "QUOTA_TEST"
        };
      } finally {
        Storage.prototype.setItem = originalSetItem;
        window.alert = previous.alert;
        testMode = previous.testMode;
        data = previous.data;
        storageFailureNotified = previous.notified;
      }
    });
    if (!storageQuota.failedCleanly || !storageQuota.notifiedUser || !storageQuota.memoryPreserved) {
      throw new Error("El manejo de cuota local falló: " + JSON.stringify(storageQuota));
    }
    results.push("almacenamiento local: cuota agotada gestionada sin caída y con aviso: OK");

    const backupReminder = await page.evaluate(() => {
      const key = "ge_backup_last_export_guest";
      localStorage.setItem(key, String(Date.now() - 8 * 24 * 60 * 60 * 1000));
      updateBackupReminder();
      const due = $("backupReminder").textContent.includes("Descarga una copia cada 7 días");
      localStorage.removeItem(key);
      updateBackupReminder();
      return { due, present: !!$("backupReminder") };
    });
    if (!backupReminder.due || !backupReminder.present) throw new Error("El recordatorio semanal de copia no se activa: " + JSON.stringify(backupReminder));
    results.push("copia de seguridad: recordatorio semanal visible al superar 7 días: OK");

    const pendingMarker = await page.evaluate(() => {
      const previous = { user: cloudUser, resolved: cloudResolved, mode: testMode, timer: cloudSaveTimer, status: $("cloudStatus").textContent };
      const syncKey = localStorage.getItem(cloudSyncKey);
      const originalSetItem = Storage.prototype.setItem;
      try {
        cloudUser = { id: "pending-marker-test", email: "test@example.invalid" };
        cloudResolved = true;
        testMode = false;
        localStorage.setItem(cloudSyncKey, cloudUser.id);
        Storage.prototype.setItem = function(key, value) {
          if (key === cloudPendingKey + "pending-marker-test") throw new DOMException("Quota exceeded", "QuotaExceededError");
          return originalSetItem.call(this, key, value);
        };
        let threw = false;
        try { queueCloudSave(); } catch (error) { threw = true; }
        if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
        cloudSaveTimer = null;
        return { didNotThrow: !threw, warned: $("cloudStatus").textContent.includes("No se pudo registrar la sincronización pendiente") };
      } finally {
        Storage.prototype.setItem = originalSetItem;
        if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
        cloudSaveTimer = previous.timer;
        cloudUser = previous.user;
        cloudResolved = previous.resolved;
        testMode = previous.mode;
        if (syncKey === null) localStorage.removeItem(cloudSyncKey); else localStorage.setItem(cloudSyncKey, syncKey);
        $("cloudStatus").textContent = previous.status;
      }
    });
    if (!pendingMarker.didNotThrow || !pendingMarker.warned) throw new Error("El marcador de sincronización pendiente no gestiona el fallo de almacenamiento: " + JSON.stringify(pendingMarker));
    results.push("sincronización: cuota agotada al marcar cambios pendientes gestionada sin excepción: OK");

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
