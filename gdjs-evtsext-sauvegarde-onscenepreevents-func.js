
if (typeof gdjs.evtsExt__Sauvegarde__onScenePreEvents !== "undefined") {
  gdjs.evtsExt__Sauvegarde__onScenePreEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__Sauvegarde__onScenePreEvents = {};
gdjs.evtsExt__Sauvegarde__onScenePreEvents.idToCallbackMap = new Map();


gdjs.evtsExt__Sauvegarde__onScenePreEvents.userFunc0x1532968 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  if (!gdjs.sauvegarde) gdjs.sauvegarde = (() => {
    const CLE = "super_ninja_partie", VERSION = 1, SECOURS = "W-1 Île principale";
    // Réglages de passage : jamais gardés avec la partie, ni remis à zéro par l'écran titre.
    const REGLAGES = ["Manette", "Entrainement", "MeilleurCombo", "ModeCreatif", "CreatifVite", "CreatifVertical", "CreatifBascule"];
    const PASSAGE = ["JouerIntro", "JouerArrivee"];
    const P = { erreur: false };
    let scene = null, place = null, enJeu = false, horloge = 0, ecrite = "", attente = null, voile = null, essai = null, lue = null, luePartie = null;

    // Pendant les essais automatiques de l'éditeur, la vraie partie n'est ni lue ni touchée.
    const enEssai = () => { const g = gdjs.gameplayTests; return !!(g && g.isGameplayTestRunning && g.isGameplayTestRunning()); };
    const prendre = () => { if (enEssai()) return essai; try { return localStorage.getItem(CLE); } catch (e) { return null; } };
    const ranger = (t) => { if (enEssai()) { essai = t; return true; } try { localStorage.setItem(CLE, t); return true; } catch (e) { return false; } };
    const noms = (S, sans) => S.getGame().getGameData().variables.map((v) => v.name).filter((n) => !sans.includes(n));
    const entrainement = (S) => !!S.__entrainement || /Entraînement/.test(S.getName());
    const creatif = (S) => S.getGame().getVariables().get("ModeCreatif").getAsBoolean();

    // Nom du lieu sans son numéro : « W-1_L-2 Forêt » donne « Forêt ».
    P.lieu = (nom) => nom.replace(/^W-\d+(_L-\d+)?\s+/, "");
    // La partie gardée, ou rien.
    P.partie = () => {
      const t = prendre();
      if (t === lue) return luePartie;
      lue = t; luePartie = null;
      try { const d = JSON.parse(t || "null"); if (d && d.version === VERSION && typeof d.scene === "string" && d.globales && typeof d.globales === "object") luePartie = d; } catch (e) {}
      return luePartie;
    };
    P.oublier = () => { if (enEssai()) essai = null; else { try { localStorage.removeItem(CLE); } catch (e) {} } ecrite = ""; };
    // Peut-on garder la partie ici ? « entrainement », « creatif » ou rien si tout va bien.
    P.empeche = () => (!scene ? "" : entrainement(scene) ? "entrainement" : creatif(scene) ? "creatif" : "");
    P.garder = () => {
      if (!scene || !enJeu || attente || !place || P.empeche()) return false;
      const G = scene.getGame().getVariables(), globales = {};
      for (const n of noms(scene, REGLAGES.concat(PASSAGE))) globales[n] = G.get(n).toJSObject();
      const partie = { version: VERSION, scene: scene.getName(), place, globales }, texte = JSON.stringify(partie);
      if (texte === ecrite) return true;
      const ok = ranger(JSON.stringify(Object.assign({ date: Date.now() }, partie)));
      P.erreur = !ok; if (ok) ecrite = texte;
      return ok;
    };
    // Écran titre : tout repart de zéro ; « Continuer » remet ensuite la partie gardée.
    const zero = (S) => {
      const G = S.getGame().getVariables(), neuves = new gdjs.VariablesContainer(S.getGame().getGameData().variables);
      for (const n of noms(S, REGLAGES)) G.get(n).fromJSObject(neuves.get(n).toJSObject());
    };
    P.continuer = (S) => {
      const d = P.partie();
      if (!d || S.__continue) return !!d;
      S.__continue = true;
      const jeu = S.getGame(), G = jeu.getVariables();
      zero(S);
      for (const n of noms(S, REGLAGES.concat(PASSAGE))) if (d.globales[n] !== undefined) G.get(n).fromJSObject(d.globales[n]);
      const la = jeu.hasScene(d.scene) && !/Entraînement/.test(d.scene);
      attente = { scene: la ? d.scene : SECOURS, place: la ? d.place : null, n: 0 };
      gdjs.evtTools.runtimeScene.replaceScene(S, attente.scene, false);
      return true;
    };
    P.versTitre = (S) => { P.garder(); gdjs.evtTools.runtimeScene.replaceScene(S, "Titre", false); };
    // L'application se ferme ou passe en arrière-plan : on garde tout de suite.
    window.addEventListener("pagehide", () => P.garder());
    document.addEventListener("visibilitychange", () => { if (document.hidden) P.garder(); });

    P.avant = (S) => {
      const jeu = S.getGame();
      if (jeu.isInGameEdition && jeu.isInGameEdition()) return;
      if (scene === S) return;
      scene = S; place = null; enJeu = false; horloge = 0; voile = null;
      if (attente && S.getName() !== attente.scene) attente = null;
      if (S.getName() === "Titre") zero(S);
      // Version web : la page sait où l'on est, et ne se met à jour que sur l'écran titre.
      if (window.snaAppli && window.snaAppli.scene) window.snaAppli.scene(S.getName());
    };

    const arrondi = (x) => Math.round(x * 10) / 10;
    // Le ninja reprend sa place pendant les premières images, caché par un voile qui s'efface.
    const poser = (S, ninja, V) => {
      const p = attente.place; attente.n++;
      if (attente.n === 1) {
        const nom = "Reprise";
        if (!S.hasLayer(nom)) S.addLayer({ name: nom, visibility: true, effects: [], cameras: [], cameraType: "", renderingType: "2d", defaultCameraBehavior: "do-nothing", followBaseLayerCamera: false, isLightingLayer: false, ambientLightColorR: 200, ambientLightColorG: 200, ambientLightColorB: 200 });
        const o = S.createObject("UiPanneau");
        if (o) { o.setLayer(nom); o.setZOrder(1000); o.setColor("191;238;247"); voile = { o, t: -0.35 }; }
      }
      if (p && ninja) {
        ninja.setX(p.x); ninja.setY(p.y); ninja.setZ(p.z + 4); ninja.setAngle(p.a);
        const v = ninja.getVariables();
        v.get("DepartX").setNumber(p.dx); v.get("DepartY").setNumber(p.dy); v.get("DepartZ").setNumber(p.dz);
        V.get("CamX").setNumber(p.x); V.get("CamY").setNumber(p.y); V.get("CamZ").setNumber(p.z + 90);
        V.get("CamAngle").setNumber(p.ca); V.get("CamHauteur").setNumber(p.ch);
      }
      if (attente.n >= 3) attente = null;
    };

    P.apres = (S) => {
      if (scene !== S) return;
      const dt = Math.min(0.05, S.getElapsedTime() / 1000), V = S.getVariables(), ninja = (S.getObjects("Ninja") || [])[0];
      if (attente && S.getName() === attente.scene) poser(S, ninja, V);
      if (voile) {
        const jeu = S.getGame(), W = jeu.getGameResolutionWidth(), H = jeu.getGameResolutionHeight(), c = S.getLayer("Reprise"), o = voile.o;
        c.setCameraX(W / 2); c.setCameraY(H / 2); voile.t += dt;
        o.setWidth(W + 60); o.setHeight(H + 60); o.setX(-30); o.setY(-30); o.setOpacity(255 * Math.max(0, Math.min(1, 1 - voile.t / 0.5)));
        if (voile.t > 0.5) { o.deleteFromScene(S); voile = null; }
      }
      if (S.__gel) return;
      enJeu = V.has("EtatJeu") && V.get("EtatJeu").getAsString() === "jeu";
      if (!enJeu || attente || !ninja || !ninja.hasBehavior("PhysicsCharacter3D")) return;
      const v = ninja.getVariables(), n = (k) => arrondi(V.get(k).getAsNumber());
      // Dernier endroit où le ninja tient debout : jamais en plein saut, ni accroché à un mur.
      if (v.get("Etat").getAsString() === "libre" && ninja.getBehavior("PhysicsCharacter3D").isOnFloor()) {
        const d = (k) => arrondi(v.get(k).getAsNumber());
        place = { x: arrondi(ninja.getX()), y: arrondi(ninja.getY()), z: arrondi(ninja.getZ()), a: arrondi(ninja.getAngle()), dx: d("DepartX"), dy: d("DepartY"), dz: d("DepartZ"), ca: n("CamAngle"), ch: n("CamHauteur") };
      }
      horloge += dt;
      if (horloge > 1.5) { horloge = 0; P.garder(); }
    };
    return P;
  })();
  gdjs.sauvegarde.avant(runtimeScene);
};
gdjs.evtsExt__Sauvegarde__onScenePreEvents.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__Sauvegarde__onScenePreEvents.userFunc0x1532968(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__Sauvegarde__onScenePreEvents.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Sauvegarde"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Sauvegarde"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__Sauvegarde__onScenePreEvents.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__Sauvegarde__onScenePreEvents.registeredGdjsCallbacks = [];
gdjs.evtsExt__Sauvegarde__onScenePreEvents.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__Sauvegarde__onScenePreEvents.func(runtimeScene, runtimeScene);
})
gdjs.registerRuntimeScenePreEventsCallback(gdjs.evtsExt__Sauvegarde__onScenePreEvents.registeredGdjsCallbacks[gdjs.evtsExt__Sauvegarde__onScenePreEvents.registeredGdjsCallbacks.length - 1]);
