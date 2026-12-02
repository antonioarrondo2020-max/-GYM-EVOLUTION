(() => {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;

  const messages = {
    es:{notice:"Hay una nueva versión de GYM EVOLUTION disponible.",update:"ACTUALIZAR AHORA",later:"MÁS TARDE",checking:"COMPROBANDO…",installing:"Preparando actualización…",activating:"Aplicando actualización…",noUpdate:"Ya tienes la última versión.",failed:"No se pudo comprobar la actualización. Comprueba tu conexión e inténtalo de nuevo.",retry:"REINTENTAR"},
    en:{notice:"A new version of GYM EVOLUTION is available.",update:"UPDATE NOW",later:"LATER",checking:"CHECKING…",installing:"Preparing update…",activating:"Applying update…",noUpdate:"You already have the latest version.",failed:"Could not check for updates. Check your connection and try again.",retry:"RETRY"},
    fr:{notice:"Une nouvelle version de GYM EVOLUTION est disponible.",update:"METTRE À JOUR",later:"PLUS TARD",checking:"VÉRIFICATION…",installing:"Préparation de la mise à jour…",activating:"Application de la mise à jour…",noUpdate:"Vous avez déjà la dernière version.",failed:"Impossible de vérifier les mises à jour. Vérifiez votre connexion et réessayez.",retry:"RÉESSAYER"},
    de:{notice:"Eine neue Version von GYM EVOLUTION ist verfügbar.",update:"JETZT AKTUALISIEREN",later:"SPÄTER",checking:"WIRD GEPRÜFT…",installing:"Update wird vorbereitet…",activating:"Update wird angewendet…",noUpdate:"Du hast bereits die neueste Version.",failed:"Updates konnten nicht geprüft werden. Prüfe deine Verbindung und versuche es erneut.",retry:"ERNEUT VERSUCHEN"},
    it:{notice:"È disponibile una nuova versione di GYM EVOLUTION.",update:"AGGIORNA ORA",later:"PIÙ TARDI",checking:"CONTROLLO…",installing:"Preparazione aggiornamento…",activating:"Applicazione aggiornamento…",noUpdate:"Hai già l’ultima versione.",failed:"Impossibile controllare gli aggiornamenti. Controlla la connessione e riprova.",retry:"RIPROVA"},
    pt:{notice:"Está disponível uma nova versão do GYM EVOLUTION.",update:"ATUALIZAR AGORA",later:"MAIS TARDE",checking:"A VERIFICAR…",installing:"A preparar a atualização…",activating:"A aplicar a atualização…",noUpdate:"Já tens a versão mais recente.",failed:"Não foi possível verificar as atualizações. Verifica a ligação e tenta novamente.",retry:"TENTAR NOVAMENTE"}
  };
  const current=()=>messages[window.GymI18n?.language||"es"]||messages.es;
  const notice=document.createElement("aside");
  notice.setAttribute("role","status");
  notice.style.cssText="position:fixed;left:12px;right:12px;bottom:16px;z-index:99999;background:#ff7900;color:#111;padding:15px;border-radius:14px;box-shadow:0 4px 20px #0008;font:600 14px system-ui;display:none";
  const text=document.createElement("div");
  text.style.marginBottom="10px";
  const actions=document.createElement("div");
  actions.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
  const update=document.createElement("button");
  update.type="button";
  update.style.cssText="background:#101010;color:white;border:0;border-radius:9px;padding:12px 16px;font-weight:800";
  const later=document.createElement("button");
  later.type="button";
  later.style.cssText="background:transparent;color:#111;border:1px solid #1118;border-radius:9px;padding:12px 16px;font-weight:700";
  actions.append(update,later);
  notice.append(text,actions);

  let registration=null;
  let updateRequested=false;
  let reloading=false;
  let statusKey="notice";
  let buttonKey="update";
  let lastBackgroundCheck=0;

  function refreshText(){
    const m=current();
    text.textContent=m[statusKey]||m.notice;
    update.textContent=m[buttonKey]||m.update;
    later.textContent=m.later;
  }
  function show(key="notice"){
    statusKey=key;
    if(!notice.isConnected)document.body.appendChild(notice);
    notice.style.display="block";
    refreshText();
  }
  function hide(){notice.style.display="none";}
  function setBusy(key){
    statusKey=key;buttonKey="checking";update.disabled=true;refreshText();
  }
  function resetButton(key="update"){
    buttonKey=key;update.disabled=false;refreshText();
  }
  function activate(worker){
    if(!worker)return false;
    setBusy("activating");
    worker.postMessage({type:"SKIP_WAITING"});
    return true;
  }
  function watchInstalling(worker){
    if(!worker)return;
    worker.addEventListener("statechange",()=>{
      if(worker.state==="installed" && navigator.serviceWorker.controller){
        if(updateRequested && registration?.waiting)activate(registration.waiting);
        else if(!updateRequested)show("notice");
      }else if(worker.state==="redundant" && updateRequested){
        updateRequested=false;show("failed");resetButton("retry");
      }
    });
  }

  async function checkForUpdate(){
    updateRequested=true;
    setBusy("checking");
    try{
      if(!registration)registration=await navigator.serviceWorker.getRegistration();
      if(!registration)throw new Error("No service worker registration");
      if(registration.waiting)return activate(registration.waiting);
      if(registration.installing){watchInstalling(registration.installing);show("installing");return;}
      await registration.update();
      if(registration.waiting)return activate(registration.waiting);
      if(registration.installing){watchInstalling(registration.installing);show("installing");return;}
      updateRequested=false;show("noUpdate");resetButton("update");
    }catch(error){
      updateRequested=false;show("failed");resetButton("retry");
    }
  }

  function start(){
    document.body.appendChild(notice);
    refreshText();
    window.addEventListener("gym-language-change",refreshText);
    const backgroundCheck=async()=>{
      if(document.visibilityState==="hidden"||!registration||Date.now()-lastBackgroundCheck<5*60*1000)return;
      lastBackgroundCheck=Date.now();
      try{
        await registration.update();
        if(registration.waiting&&navigator.serviceWorker.controller)show("notice");
        else if(registration.installing)watchInstalling(registration.installing);
      }catch(error){/* La app sigue funcionando con la versión instalada. */}
    };
    document.addEventListener("visibilitychange",backgroundCheck);
    window.addEventListener("focus",backgroundCheck);
    update.addEventListener("click",checkForUpdate);
    later.addEventListener("click",hide);
    navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(reloading)return;
      reloading=true;
      location.reload();
    });

    navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(async reg=>{
      registration=reg;
      reg.addEventListener("updatefound",()=>{
        const worker=reg.installing;
        if(!worker)return;
        watchInstalling(worker);
      });
      if(reg.waiting && navigator.serviceWorker.controller)show("notice");
      try{await reg.update();}catch(error){/* La app sigue funcionando con la versión instalada. */}
      if(reg.waiting && navigator.serviceWorker.controller)show("notice");
    }).catch(()=>{/* La app sigue disponible aunque falle el registro del Service Worker. */});
  }

  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();