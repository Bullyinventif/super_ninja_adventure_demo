
if (typeof gdjs.evtsExt__CommandesTactiles__onScenePreEvents !== "undefined") {
  gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__CommandesTactiles__onScenePreEvents = {};
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.idToCallbackMap = new Map();


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x19529c0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  if (!gdjs.tactile) gdjs.tactile = (() => {
    const CLE = "super_ninja_reglages";
    const T = { actif: false, taille: 1, bouton: false, volontaire: false };
    const borne = (x, a, b) => Math.max(a, Math.min(b, x));
    // Touches du clavier utilisées par le jeu.
    const ESPACE = 32, MAJ = 16, E_ = 69, ENTREE = 13, TAB = 9, ECHAP = 27;
    let scene = null, objets = {}, vus = null, joy = null, course = false, invite = null, souris = null, panneau = null;
    let perdu = false, finir = false, alpha = 0, nJeu = 0, passer = false, pads = {}, portrait = false, etat = "", boutons = [], horloge = 0;
    const doigts = new Map(), injectees = new Set(), cam = { dx: 0, dy: 0, pince: 1, repos: 9 };

    try { T.actif = window.matchMedia("(pointer: coarse)").matches; } catch (e) {}
    try { const r = JSON.parse(localStorage.getItem(CLE) || "{}"); if (r.taille >= 0.7 && r.taille <= 1.5) T.taille = r.taille; } catch (e) {}
    const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify({ taille: T.taille })); } catch (e) {} };
    window.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") T.actif = false; }, true);
    // Souris rendue par Échap ou par un changement de fenêtre : le jeu se met en pause.
    document.addEventListener("pointerlockchange", () => {
      if (document.pointerLockElement) { T.volontaire = false; return; }
      if (T.volontaire) T.volontaire = false; else perdu = true;
    });

    const son = (nom, vol = 60, ton = 1) => gdjs.evtTools.sound.playSound(scene, nom, false, vol, ton);
    const su = (n) => { const G = scene.getGame().getVariables(); return G.has(n) && G.get(n).getAsBoolean(); };
    const lireEtat = (S) => {
      const V = S.getVariables();
      if (V.has("EtatJeu")) return V.get("EtatJeu").getAsString();
      if (S.getName() === "Titre") return V.get("Depart").getAsNumber() === 0 ? "titre" : "depart";
      return "carte";
    };

    // ----- Plein écran -----
    const fenetre = () => { const r = scene.getGame().getRenderer(); return r.getElectronRemote && r.getElectronRemote() ? r : null; };
    const appli = /SuperNinjaAppli/.test(navigator.userAgent); // appli Android : toujours en grand écran
    T.pleinPossible = () => !!(fenetre() || document.fullscreenEnabled || document.webkitFullscreenEnabled);
    T.plein = () => { const f = fenetre(); return f ? !!f.isFullScreen() : !!(document.fullscreenElement || document.webkitFullscreenElement); };
    T.basculerPlein = () => {
      if (appli) { son("Son choix.wav", 60, 1.15); return; }
      if (!T.pleinPossible()) { son("Son erreur.wav", 50); return; }
      son("Son choix.wav", 60, 1.15);
      const f = fenetre(), d = document.documentElement;
      if (f) { f.setFullScreen(!f.isFullScreen()); return; }
      if (T.plein()) { const p = (document.exitFullscreen || document.webkitExitFullscreen).call(document); if (p && p.catch) p.catch(() => {}); return; }
      const p = d.requestFullscreen ? d.requestFullscreen({ navigationUI: "hide" }) : d.webkitRequestFullscreen();
      // Téléphone : en grand écran, l'image reste en paysage.
      if (p && p.then) p.then(() => { const o = screen.orientation; if (o && o.lock) { const v = o.lock("landscape"); if (v && v.catch) v.catch(() => {}); } }).catch(() => {});
    };

    // ----- Pause : les événements de la scène ne tournent plus et le temps s'arrête -----
    const geler = (S, oui) => {
      const tm = S.getTimeManager();
      if (oui && !S.__gel) { S.__gel = { f: S._eventsFunction, vitesse: tm.getTimeScale() }; S._eventsFunction = () => {}; tm.setTimeScale(0); }
      else if (!oui && S.__gel) { S._eventsFunction = S.__gel.f; tm.setTimeScale(S.__gel.vitesse); S.__gel = null; }
    };
    T.enPause = () => !!panneau;
    T.ouvrir = () => {
      if (panneau) return;
      if (document.pointerLockElement) { T.volontaire = true; document.exitPointerLock(); }
      panneau = { sel: 0, t: 0, titre: etat === "titre", zones: [] };
      // La pause garde la partie tout de suite.
      const P = gdjs.sauvegarde; if (P && !panneau.titre) panneau.garde = P.garder();
      son("Son objet pris.wav", 50, 1.2);
    };
    const reprendre = (aLaSouris) => {
      finir = true; son("Son choix.wav", 60, 0.8);
      if (aLaSouris && !panneau.titre && !T.actif) {
        const c = scene.getGame().getRenderer().getCanvas();
        try { const p = c && c.requestPointerLock && c.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      }
    };
    const changerTaille = (sens) => {
      const n = borne(Math.round((T.taille + sens * 0.1) * 10) / 10, 0.7, 1.5);
      if (n === T.taille) { son("Son erreur.wav", 40); return; }
      T.taille = n; sauver(); son("Son choix.wav", 60, 1 + sens * 0.15);
    };

    // ----- Place des boutons, en unités de l'interface (le coin en haut à gauche vaut 0, 0) -----
    const mesures = () => { const j = scene.getGame(), W = j.getGameResolutionWidth(), H = j.getGameResolutionHeight(), z = T.taille; return { W, H, z, w: W / z, h: H / z }; };
    const placer = () => {
      const { w, h } = mesures(), l = [];
      const enJeu = etat === "jeu" && nJeu > 3;
      if (enJeu || etat === "titre") l.push({ n: "pause", x: w - 84, y: 48, w: etat === "titre" ? 84 : 148, h: 64, clic: true });
      if (!T.actif) return l;
      if (enJeu) {
        l.push({ n: "saut", x: w - 122, y: h - 122, r: 74 }, { n: "roul", x: w - 288, y: h - 90, r: 60 });
        if (scene.__entrainement || su("MurObtenu") || su("ModeCreatif")) l.push({ n: "ame", x: w - 208, y: 48, r: 38, clic: true });
      }
      if (etat === "menu") l.push({ n: "fermer", x: w - 58, y: 54, r: 40, clic: true });
      if (passer) l.push({ n: "passer", x: w - 104, y: 44, w: 168, h: 60, clic: true });
      if (invite && invite.mot) { const L = invite.mot.length * 15 + 72; l.push({ n: "action", x: w - 40 - L / 2, y: enJeu ? h - 262 : h - 130, w: L, h: 76, mot: invite.mot, code: invite.code }); }
      return l;
    };
    const dans = (b, x, y, marge) => {
      const z = T.taille, dx = Math.abs(x / z - b.x), dy = Math.abs(y / z - b.y);
      return b.r ? Math.hypot(dx, dy) < b.r + marge : dx < b.w / 2 + marge && dy < b.h / 2 + marge;
    };
    const sous = (x, y) => boutons.find((b) => dans(b, x, y, 0)) || boutons.find((b) => dans(b, x, y, 16));

    // Rôle d'un doigt qui vient de se poser : un bouton, le joystick (à gauche) ou la caméra (partout ailleurs).
    const donner = (d) => {
      const { w, h, z } = mesures(), b = d.neuf ? sous(d.x, d.y) : null;
      d.b = b ? b.n : null; d.r = ""; d.t = 0;
      if (b) { d.code = b.code; return; }
      if (etat !== "jeu") { d.r = "libre"; return; }
      const x = d.x / z, y = d.y / z;
      if (!joy && x < w * 0.45 && y > h * 0.3) { d.r = "joy"; joy = { id: d.id, x: borne(x, 112, w * 0.45), y: borne(y, 112, h - 112), fx: 0, fy: 0 }; }
      else d.r = "cam";
    };

    const nouvelle = (S, E) => {
      scene = S; objets = {}; panneau = null; finir = false; perdu = false; invite = null; passer = false; nJeu = 0; alpha = 0; course = false; portrait = false;
      for (const c of injectees) E.onKeyReleased(c); injectees.clear();
      for (const d of doigts.values()) { d.b = null; if (d.r !== "joy") d.r = "libre"; }
      const calque = (name) => { if (!S.hasLayer(name)) S.addLayer({ name, visibility: true, effects: [], cameras: [], cameraType: "", renderingType: "2d", defaultCameraBehavior: "do-nothing", followBaseLayerCamera: false, isLightingLayer: false, ambientLightColorR: 200, ambientLightColorG: 200, ambientLightColorB: 200 }); };
      calque("Tactile"); calque("TactileMenu");
    };

    // ===== Avant les événements de la scène =====
    T.avant = (S) => {
      const jeu = S.getGame(), E = jeu.getInputManager();
      if (jeu.isInGameEdition && jeu.isInGameEdition()) return;
      if (scene !== S) nouvelle(S, E);
      const dt = Math.min(0.05, S.getElapsedTime() / 1000);
      horloge += dt || 1 / 60;
      etat = lireEtat(S);
      nJeu = etat === "jeu" ? nJeu + 1 : 0;
      if (finir) { finir = false; panneau = null; }

      // Clavier, souris ou manette : les commandes tactiles se rangent. Un doigt : elles reviennent.
      const ids = E.getAllTouchIdentifiers().filter((i) => i !== 1);
      const m = (navigator.getGamepads ? Array.from(navigator.getGamepads()) : []).find((p) => p) || null;
      const bt = (i) => !!(m && m.buttons[i] && m.buttons[i].pressed), axe = (i) => (m && m.axes[i]) || 0;
      const pad = { haut: bt(12) || axe(1) < -0.6, bas: bt(13) || axe(1) > 0.6, gauche: bt(14) || axe(0) < -0.6, droite: bt(15) || axe(0) > 0.6, ok: bt(0), retour: bt(1), plus: bt(9) };
      const cran = {}; for (const k in pad) { cran[k] = pad[k] && !pads[k]; } pads = pad;
      if (ids.length) T.actif = true;
      else if (T.actif && ((!injectees.size && E.anyKeyPressed()) || E.isMouseButtonPressed(0) || Object.values(pad).some((v) => v))) T.actif = false;
      portrait = T.actif && jeu.getGameResolutionWidth() < jeu.getGameResolutionHeight() * 0.9;

      boutons = placer();
      const arrete = !!panneau || portrait, voulues = new Set(), neuves = new Set();
      const appuyer = (code, neuf) => { voulues.add(code); if (neuf) neuves.add(code); };
      const activer = (n) => {
        if (n === "pause") T.ouvrir();
        else if (n === "ame") appuyer(TAB, true);
        else if (n === "passer") appuyer(ENTREE, true);
        else if (n === "fermer") appuyer(ECHAP, true);
      };

      // ----- Les doigts -----
      for (const id of Array.from(doigts.keys())) if (!ids.includes(id)) doigts.delete(id);
      cam.dx = cam.dy = 0; cam.pince = 1; cam.repos += dt; T.bouton = false;
      const points = [];
      for (const id of ids) {
        const x = E.getTouchX(id), y = E.getTouchY(id);
        let d = doigts.get(id);
        if (!d) { d = { id, x, y, neuf: true }; doigts.set(id, d); if (!arrete) donner(d); else d.r = "libre"; } else d.neuf = false;
        d.dx = x - d.x; d.dy = y - d.y; d.x = x; d.y = y; d.fini = E.hasTouchEnded(id);
        if (!arrete && !d.b && d.r === "libre" && etat === "jeu" && !d.neuf && !d.fini) donner(d);
        points.push(d);
      }
      if (joy && !(doigts.has(joy.id) && !doigts.get(joy.id).fini)) joy = null;

      // ----- La souris, seulement pour le bouton pause et le panneau -----
      if (!ids.length && !document.pointerLockElement && (E.isMouseButtonPressed(0) || E.isMouseButtonReleased(0))) {
        const x = E.getCursorX(), y = E.getCursorY();
        if (!souris) { const b = arrete ? null : sous(x, y); souris = { x, y, neuf: true, b: b && b.clic ? b.n : null, r: "souris" }; } else souris.neuf = false;
        souris.x = x; souris.y = y; souris.fini = !E.isMouseButtonPressed(0);
        points.push(souris);
      } else souris = null;

      if (panneau) menu(points, E, cran);
      else if (!portrait) {
        for (const d of points) {
          if (d.b) {
            T.bouton = true;
            const b = boutons.find((c) => c.n === d.b);
            if (b && b.clic) { if (d.fini && dans(b, d.x, d.y, 24)) activer(d.b); }
            else {
              // Le pouce peut glisser du saut à la roulade sans se lever.
              if (d.b === "saut" || d.b === "roul") {
                const autre = boutons.find((c) => c.n !== d.b && (c.n === "saut" || c.n === "roul") && dans(c, d.x, d.y, 0));
                if (autre) { d.b = autre.n; d.glisse = true; d.t = 0; }
              }
              d.t += dt;
              const code = d.b === "saut" ? ESPACE : d.b === "roul" ? MAJ : d.code || E_;
              if (d.neuf || d.glisse || !d.fini) appuyer(code, d.neuf || d.glisse);
              d.glisse = false;
              // Roulade gardée enfoncée : la course reste enclenchée tant que le joystick est poussé.
              if (d.b === "roul") { if (d.t > 0.3) course = true; else if (d.neuf) course = false; }
            }
          } else if (d.r === "joy" && joy && joy.id === d.id) {
            const z = T.taille; let x = (d.x / z - joy.x) / 76, y = (d.y / z - joy.y) / 76;
            const f = Math.hypot(x, y); if (f > 1) { x /= f; y /= f; }
            const k = f < 0.16 ? 0 : 1; joy.fx = x * k; joy.fy = y * k;
          } else if (d.r === "cam" && !d.neuf) { cam.dx += d.dx; cam.dy += d.dy; if (d.dx || d.dy) cam.repos = 0; }
          else if (d.r === "libre" && d.neuf && etat === "ensable") appuyer(ESPACE, true);
        }
        // Deux doigts sur la vue : écarter pour rapprocher la caméra.
        const deux = points.filter((d) => d.r === "cam" && !d.neuf);
        if (deux.length === 2) {
          const [a, b] = deux, avant = Math.hypot(a.x - a.dx - b.x + b.dx, a.y - a.dy - b.y + b.dy), ici = Math.hypot(a.x - b.x, a.y - b.y);
          if (avant > 20 && ici > 20) cam.pince = ici / avant;
          cam.dx = cam.dy = 0;
        }
        // Échap, + de la manette, ou souris rendue : pause.
        if ((etat === "jeu" && !S.__entrainement && nJeu > 3 && (perdu || cran.plus || E.wasKeyJustPressed(ECHAP))) || (etat === "titre" && E.wasKeyJustPressed(ECHAP))) T.ouvrir();
      }
      perdu = false;
      const V = S.getVariables();
      if (!joy || etat !== "jeu" || (V.has("Epuise") && V.get("Epuise").getAsBoolean())) course = false;

      // ----- Les touches du jeu -----
      for (const c of Array.from(injectees)) if (!voulues.has(c) || neuves.has(c)) { E.onKeyReleased(c); injectees.delete(c); }
      for (const c of voulues) if (!injectees.has(c)) { E.onKeyPressed(c); injectees.add(c); }
      invite = null; passer = false;
      geler(S, !!panneau || portrait);
    };

    // Un bouton du jeu (pause, action...) ou un doigt : le clic simulé ne compte pas pour la roulade ni la caméra.
    T.prendSouris = () => T.actif || !!(souris && souris.b);

    // Bouton d'action (parler, tirer le levier...), à la place de la touche E dessinée à l'écran.
    T.inviter = (mot, x, y, code) => { if (!T.actif) return false; invite = { mot, x, y, code: code || E_ }; return true; };

    // ===== Pendant les événements : déplacement et caméra du ninja =====
    T.commandes = (S) => {
      if (!T.actif || etat !== "jeu") return;
      const V = S.getVariables(), n = (k) => V.get(k).getAsNumber(), dt = Math.min(0.05, S.getElapsedTime() / 1000);
      if (joy && (joy.fx || joy.fy)) { V.get("InX").setNumber(joy.fx); V.get("InY").setNumber(joy.fy); }
      if (course) V.get("CourseTenue").setBoolean(true);
      V.get("CamAngle").add(cam.dx * 0.22); V.get("CamHauteur").add(cam.dy * 0.14);
      if (cam.pince !== 1) { const Z = S.getGame().getVariables().get("ZoomCamera"); Z.setNumber((Z.getAsNumber() || 1) / cam.pince); }
      // Caméra automatique : elle revient doucement derrière le ninja. Un doigt glissé reprend la main (le château a déjà la sienne).
      const ninja = (S.getObjects("Ninja") || [])[0];
      if (S.getName() === "W-2 Château" || !ninja || !joy || !(joy.fx || joy.fy) || cam.repos < 0.9 || ninja.getVariables().get("Etat").getAsString() !== "libre") return;
      const diff = ((ninja.getAngle() - n("CamAngle")) % 360 + 540) % 360 - 180;
      if (Math.abs(diff) < 135) V.get("CamAngle").add(diff * (1 - Math.exp(-1.5 * Math.max(0.3, -joy.fy) * dt)));
    };

    // ----- Panneau de pause : doigt, souris, flèches ou manette -----
    const agir = (k, aLaSouris) => {
      if (k === "reprendre") reprendre(aLaSouris);
      else if (k === "moins") changerTaille(-1);
      else if (k === "plus") changerTaille(1);
      else if (k === "plein") T.basculerPlein();
      else if (k === "accueil") { if (panneau.parti) return; panneau.parti = true; son("Son choix.wav", 60, 0.8); gdjs.sauvegarde.versTitre(scene); }
      else if (k === "appli") { son("Son choix.wav", 60, 1.15); window.snaAppli.installer(); }
    };
    // Quatrième ligne : retour à l'écran titre pendant le jeu ; sur le titre, installer l'appli (page web seulement).
    const lignes = () => {
      const l = ["reprendre", "taille", "plein"], a = window.snaAppli;
      if (!panneau.titre) { if (gdjs.sauvegarde) l.push("accueil"); } else if (a && a.possible()) l.push("appli");
      return l;
    };
    const menu = (points, E, cran) => {
      const LIGNES = lignes(), nb = LIGNES.length, zm = zoomMenu(), zone = (d) => panneau.zones.find((b) => Math.abs(d.x / zm - b.x) < b.w / 2 && Math.abs(d.y / zm - b.y) < b.h / 2);
      for (const d of points) {
        const b = zone(d);
        if (d.neuf) d.zone = b ? b.k : null;
        if (b) panneau.sel = Math.max(0, LIGNES.indexOf(b.k === "moins" || b.k === "plus" ? "taille" : b.k));
        if (d.fini && b && d.zone === b.k) agir(b.k, d.r === "souris");
      }
      const t = (...codes) => codes.some((c) => E.wasKeyJustPressed(c)), av = panneau.sel;
      if (cran.haut || t(38, 90, 87)) panneau.sel = (panneau.sel + nb - 1) % nb;
      if (cran.bas || t(40, 83)) panneau.sel = (panneau.sel + 1) % nb;
      if (panneau.sel !== av && !points.length) son("Son choix.wav", 45, 1.1);
      if (panneau.sel >= nb) panneau.sel = 0;
      const k = LIGNES[panneau.sel], sens = cran.gauche || t(37, 81) ? -1 : cran.droite || t(39, 68) ? 1 : 0;
      if (k === "taille" && (sens || cran.ok || t(ESPACE, ENTREE))) changerTaille(sens || 1);
      else if (k === "plein" && (sens || cran.ok || t(ESPACE, ENTREE))) T.basculerPlein();
      else if ((k === "accueil" || k === "appli") && (cran.ok || t(ESPACE, ENTREE))) agir(k);
      else if ((k === "reprendre" && (cran.ok || t(ESPACE, ENTREE))) || cran.retour || cran.plus || (panneau.t > 0 && t(ECHAP))) reprendre(false);
      panneau.t++;
    };
    const zoomMenu = () => Math.min(1, scene.getGame().getGameResolutionWidth() / 700);

    // ===== Après les événements : affichage =====
    const O = (cle, nom, z, couche) => {
      let o = objets[cle];
      if (!o) { o = objets[cle] = scene.createObject(nom); o.setLayer(couche || "Tactile"); o.setZOrder(z); if (nom === "UiTexte") { o.setWrapping(true); o.setTextAlignment("center"); } }
      vus.add(cle); return o;
    };
    const boite = (o, x, y, w, h, couleur, opacite) => { o.setWidth(w); o.setHeight(h); o.setX(x - w / 2); o.setY(y - h / 2); if (couleur) o.setColor(couleur); o.setOpacity(opacite === undefined ? 255 : opacite); return o; };
    const ecrit = (o, mot, x, y, largeur, taille, couleur, contour, opacite) => {
      if (o.getCharacterSize() !== taille) o.setCharacterSize(taille);
      o.setColor(couleur); o.setOutlineEnabled(!!contour); if (contour) { o.setOutlineColor(contour); o.setOutlineThickness(4); }
      if (o.getWrappingWidth() !== largeur) o.setWrappingWidth(largeur);
      if (o.getText() !== mot) o.setText(mot);
      o.setX(x - largeur / 2); o.setY(y - o.getHeight() / 2); o.setOpacity(opacite === undefined ? 255 : opacite); return o;
    };
    const image = (o, nom, x, y, echelle, couleur, opacite, angle) => { if (o.getAnimationName() !== nom) o.setAnimationName(nom); o.setScale(echelle); o.setX(x); o.setY(y); o.setColor(couleur || "255;255;255"); o.setOpacity(opacite === undefined ? 255 : opacite); if (angle !== undefined) o.setAngle(angle); return o; };

    // Les phrases qui parlent de touches, dites pour le doigt.
    const MOTS = [
      [/^Bouger : ZQSD[\s\S]*$/, "Joystick à gauche : bouger   -   Glisse un doigt sur l'image : tourner la caméra\nBouton vert : sauter   -   Bouton rouge : roulade, garde-le enfoncé pour courir vite\nSaute, puis roulade : tu fonces sur l'ennemi le plus proche"],
      [/^Tab : écran des améliorations/, "Le bouton cristal, en haut à droite, ouvre l'écran des améliorations"],
      [/ \(clic droit ou Maj\)/, " (garde le bouton roulade enfoncé)"],
      [/garde le clic droit enfoncé, ou L \/ ZL à la manette/, "garde le bouton roulade enfoncé"],
      [/ \(Tab, ou Y à la manette\)/, " (le bouton cristal, en haut à droite)"],
      [/^Appuie sur (Espace|B) pour/, "Touche l'écran pour"], [/\n\((flèche|croix) →\)$/, ""],
      [/Tab ou Échap, puis Valider sur/, "Ouvre les réglages, puis touche"], [/^Tab ou Échap : /, "Bouton réglages : "],
      [/^← → : choisir     Entrée : partir$/, "Touche un monde pour y aller"], [/^Stick : choisir     \+ : partir$/, "Touche un monde pour y aller"],
      [/^Flèches ou clic : choisir.*$/, "Touche une case pour la choisir, puis le bouton Améliorer"],
      [/^Flèches ou ZQSD : choisir et régler.*$/, "Touche une ligne pour l'activer ou la couper, et les flèches ← → pour changer le niveau"],
      [/Valider \(Entrée, Espace, A ou clic\) : /, "Touche la ligne : "], [/\nValider : la désactiver/, "\nTouche la ligne : la désactiver"], [/\nValider ou ← → : /, "\nTouche la ligne : "],
      [/^Ferme le menu\..*$/, "Ferme le menu. Le bouton réglages, en haut à droite, le rouvre."],
    ];
    const traduire = (o) => { if (!o || !o.getText) return; const a = o.getText(); if (o.__dit === a) return; let b = a; for (const [de, vers] of MOTS) b = b.replace(de, vers); if (a !== b) { o.setText(b); o.__clavier = a; } o.__dit = b; };
    // Retour au clavier ou à la manette : la phrase d'origine revient.
    const rendre = (o) => { if (!o || !o.__clavier) return; if (o.getText() === o.__dit) o.setText(o.__clavier); o.__clavier = o.__dit = null; };
    const parler = (o) => { if (T.actif) traduire(o); else rendre(o); };

    // Boutons à huit côtés : mêmes cadres et mêmes couleurs que l'écran des améliorations.
    const rond = (b, teinte, appuye, bord) => {
      const c = 2 * b.r * (appuye ? 0.93 : 1);
      boite(O(b.n + "F", "UiOcto", 10), b.x, b.y, c * 0.86, c * 0.86, teinte, alpha * (appuye ? 240 : 185));
      boite(O(b.n + "B", "UiOctoBord", 11), b.x, b.y, c, c, bord || (appuye ? "255;240;74" : "255;255;255"), alpha * 235);
    };

    T.apres = (S) => {
      const jeu = S.getGame();
      if (scene !== S || (jeu.isInGameEdition && jeu.isInGameEdition())) return;
      vus = new Set();
      const { W, H, z, w, h } = mesures(), nom = S.getName(), liste = (n) => S.getObjects(n) || [];
      const calque = (n, k) => { const c = S.getLayer(n); c.setCameraZoom(k); c.setCameraX(W / k / 2); c.setCameraY(H / k / 2); return c; };
      const avantEtat = etat; etat = lireEtat(S); if (avantEtat !== etat) nJeu = 0;

      // ----- Taille des cœurs, cristaux et textes du jeu -----
      const ilesV = S.getVariables().has("EtatJeu") && S.hasLayer("UI");
      if (ilesV) {
        if (z !== 1 || S.__uiTaille) { S.__uiTaille = true; calque("UI", z); }
        const depart = S.__uiDepart || (S.__uiDepart = {});
        for (const n of ["TexteFin", "TexteFinDetail", "BoutonRejouer"]) for (const o of liste(n)) { if (depart[n] === undefined) depart[n] = o.getY(); if (S.__uiTaille) o.setY(depart[n] + h / 2 - 360); }
        const titre = T.actif && liste("TitreLieu").some((b) => !b.isHidden());
        for (const o of liste("TexteAide")) {
          // En haut de l'écran, l'aide laisse la place au grand titre du lieu.
          if (titre && !o.__sousTitre) { o.__sousTitre = true; o.__clarte = o.getOpacity(); o.setOpacity(0); }
          else if (!titre && o.__sousTitre) { o.__sousTitre = false; o.setOpacity(o.__clarte); }
          if (depart.aide === undefined) depart.aide = o.getY();
          parler(o);
          if (T.actif || S.__uiTaille || S.__aideBougee) {
            S.__aideBougee = true;
            const L = Math.min(T.actif ? 980 : 1200, w - 60);
            if (o.getWrappingWidth() !== L) o.setWrappingWidth(L);
            o.setX(w / 2 - L / 2); o.setY(T.actif ? (liste("ObjectifMoulin").some((b) => !b.isHidden()) ? Math.max(104, 130 / z) : 104) : h - (720 - depart.aide) - Math.max(0, o.getHeight() - 90));
          }
        }
        // Place pour le bouton pause, en haut à droite.
        for (const o of liste("TexteEnnemis")) o.setX(w - 330 - 160);
        const E = S.__entrainement;
        if (E && E.hud) E.hud.forEach((o) => { o.setX(w - 440 - (T.actif ? 250 : 160)); parler(o); });
        if (E && E.menu && T.actif) { traduire(E.menu.aide); traduire(E.menu.effet); }
        const A = S.__ame;
        if (A && A.menu && T.actif && !A.menu.dit) { A.menu.dit = true; A.menu.objets.forEach(traduire); }
      } else {
        for (const o of liste("TexteJouer")) parler(o);
        if (nom === "Titre") {
          liste("UiTexte").forEach((o) => { if (o.getLayer() === "UI") parler(o); });
          // Grand écran activé pendant la pause : l'écran titre, figé, se recentre quand même.
          const G = S.__gel;
          if (G) {
            const ui = S.getLayer("UI"), L = ui.getCameraX(), D = L + ui.getCameraWidth() / 2;
            const dx = G.droite === undefined ? 0 : D - G.droite; G.droite = D;
            if (dx) {
              for (const o of liste("Logo")) o.setX(L - o.getWidth() / 2);
              for (const o of liste("TexteJouer")) o.setX(L - 500);
              for (const n of ["UiOcto", "UiOctoBord", "IconeEntrainement", "UiTexte", "UiPanneau"]) for (const o of liste(n)) if (o.getLayer() === "UI") o.setX(o.getX() + dx * (o.__part === undefined ? 1 : o.__part));
            }
          }
        }
      }

      // ----- Les scènes : « Passer » devient un bouton, et la touche dessinée laisse sa place au bouton d'action -----
      const mondes = nom === "Carte des mondes", textes = liste("TextePasser");
      passer = T.actif && !mondes && etat !== "jeu" && (nom === "W-1 Carte des îles" || textes.some((o) => !o.isHidden()));
      for (const o of textes) { if (mondes) parler(o); else o.setOpacity(T.actif ? 0 : 255); }
      if (T.actif && etat === "ensable") invite = { mot: "Sauter !", code: ESPACE };
      for (const n of ["TexteTouche", "TexteSauter"]) for (const o of liste(n)) o.setOpacity(T.actif ? 0 : 255);

      // ----- Les boutons -----
      calque("Tactile", z);
      const actifs = {}; for (const d of doigts.values()) if (d.b && !d.fini) actifs[d.b] = true;
      const montre = placer(), voir = !portrait && montre.length > 0;
      alpha = voir ? Math.min(1, alpha + 0.12) : 0;
      if (!portrait) for (const b of montre) {
        if (b.n === "pause") {
          image(O("pause", "UiTactile", 12), etat === "titre" ? "reglages" : "pause", b.x, b.y, etat === "titre" ? 1.5 : 1.35, null, alpha * (actifs.pause || panneau ? 255 : 225));
          if (etat === "jeu" && !T.actif) ecrit(O("pauseT", "UiTexte", 12), su("Manette") ? "+" : S.__entrainement ? "clic" : "Échap", b.x, b.y + 46, 160, 16, "255;255;255", "40;70;90", alpha * 230);
        } else if (b.n === "saut") { rond(b, "76;154;63", actifs.saut); image(O("sautI", "UiIcone", 12), "saut", b.x, b.y, b.r * 1.15 / 128, null, alpha * 255); }
        else if (b.n === "roul") {
          // Un ennemi à portée pendant le saut : la roulade devient une cible.
          const vise = ["Zombie", "Alien", "Robot", "Chevalier"].some((k) => liste(k).some((e) => { const v = e.getVariables(); return v.get("EstCible").getAsBoolean() && v.get("Etat").getAsString() !== "mort"; }));
          T.vise = vise;
          rond(b, vise ? "120;20;20" : "224;72;58", actifs.roul, vise ? "255;222;60" : course ? "120;240;120" : null);
          if (vise) {
            const p = 1 + 0.06 * Math.sin(horloge * 12);
            image(O("roulC", "Viseur", 12), "cercle", b.x, b.y, b.r * 1.35 / 148 * p, "255;255;255", alpha * 255, -horloge * 70);
            image(O("roulA", "Viseur", 13), "anneau", b.x, b.y, b.r * 1.15 / 148 * p, "255;222;60", alpha * 255, horloge * 140);
          } else image(O("roulI", "UiIcone", 12), course ? "vit" : "roul", b.x, b.y, b.r * 1.15 / 128, null, alpha * 255);
        } else if (b.n === "ame") {
          rond(b, "42;138;146", actifs.ame);
          if (S.__entrainement) image(O("ameR", "UiTactile", 12), "reglages", b.x, b.y, 1, null, alpha * 255); else image(O("ameI", "UiIcone", 12), "cristal", b.x, b.y, 0.17, null, alpha * 255);
        } else if (b.n === "fermer") { rond(b, "224;72;58", actifs.fermer); ecrit(O("fermerT", "UiTexte", 12), "X", b.x, b.y, 80, 34, "255;255;255", null, alpha * 255); }
        else if (b.n === "passer") { boite(O("passerF", "UiPanneau", 10), b.x, b.y, b.w, b.h, "21;82;90", alpha * 235); ecrit(O("passerT", "UiTexte", 11), "Passer", b.x, b.y, b.w, 25, "255;255;255", null, alpha * 255); }
        else if (b.n === "action") {
          const p = 1 + 0.025 * Math.sin(horloge * 6);
          boite(O("actionF", "UiPanneau", 10), b.x, b.y, b.w * p, b.h * p, actifs.action ? "255;240;150" : "255;207;58", alpha * 250);
          ecrit(O("actionT", "UiTexte", 11), b.mot, b.x, b.y, b.w, 26, "58;38;0", null, alpha * 255);
        }
      }
      // Joystick : il attend en bas à gauche et vient se placer sous le doigt.
      if (T.actif && etat === "jeu" && nJeu > 3 && !portrait) {
        const x = joy ? joy.x : 160, y = joy ? joy.y : h - 160;
        image(O("joyB", "UiTactile", 8), "base", x, y, 1.3, "96;150;168", alpha * (joy ? 200 : 150));
        image(O("joyP", "UiTactile", 9), "pouce", x + (joy ? joy.fx * 62 : 0), y + (joy ? joy.fy * 62 : 0), 0.95, null, alpha * (joy ? 255 : 190));
      }
      // Dialogues : petit repère « touche pour continuer ».
      if (T.actif && invite && !invite.mot && S.hasLayer("Cinema")) ecrit(O("suite", "UiTexte", 61, "Cinema"), "▼", invite.x, invite.y + 5 * Math.sin(horloge * 6), 80, 34, "255;255;255", "40;70;90");

      // ----- Panneau de pause et téléphone tenu debout -----
      if (panneau || portrait) {
        const zm = zoomMenu(); calque("TactileMenu", zm);
        const L = W / zm, K = H / zm, cx = L / 2, cy = K / 2, M = (c, n, k) => O("m" + c, n, k, "TactileMenu");
        boite(M("voile", "UiPanneau", 100), cx, cy, L + 60, K + 60, portrait ? "21;82;90" : "10;40;48", portrait ? 255 : 150);
        if (portrait) ecrit(M("tourne", "UiTexte", 101), "Tourne ton téléphone\npour jouer !", cx, cy, L - 40, 46, "255;255;255", "10;40;48");
        else {
          const Z = panneau.zones = [], y1 = cy - 78, y2 = cy + 26, y3 = cy + 130, y4 = cy + 234, quatre = lignes()[3], plus4 = quatre ? 104 : 0, sel = [y1, y2, y3, y4][panneau.sel], g = 1 + 0.008 * Math.sin(performance.now() / 140);
          boite(M("fond", "UiPanneau", 101), cx, cy + 14 + plus4 / 2, 660, 400 + plus4, "42;138;146");
          boite(M("tete", "UiOcto", 102), cx, cy - 184, 380, 96, "234;245;243");
          ecrit(M("titre", "UiTexte", 103), panneau.titre ? "Réglages" : "Pause", cx, cy - 184, 380, 38, "29;74;84");
          boite(M("sel", "UiPanneau", 103), cx, sel, 596 * g, 96, "255;240;74");
          boite(M("l1", "UiPanneau", 104), cx, y1, 580, 80, "255;207;58"); ecrit(M("t1", "UiTexte", 105), panneau.titre ? "Fermer" : "Reprendre", cx, y1, 560, 30, "58;38;0");
          Z.push({ k: "reprendre", x: cx, y: y1, w: 590, h: 90 });
          boite(M("l2", "UiPanneau", 104), cx, y2, 580, 80, "18;63;71"); ecrit(M("t2", "UiTexte", 105), "Taille de l'interface", cx - 138, y2, 290, 25, "255;255;255");
          boite(M("moins", "UiOcto", 105), cx + 68, y2, 72, 72, T.taille > 0.7 ? "59;127;214" : "139;143;156"); ecrit(M("moinsT", "UiTexte", 106), "-", cx + 68, y2, 72, 40, "255;255;255");
          ecrit(M("val", "UiTexte", 105), Math.round(T.taille * 100) + " %", cx + 158, y2, 110, 28, "255;228;92");
          boite(M("plus", "UiOcto", 105), cx + 246, y2, 72, 72, T.taille < 1.5 ? "59;127;214" : "139;143;156"); ecrit(M("plusT", "UiTexte", 106), "+", cx + 246, y2, 72, 40, "255;255;255");
          Z.push({ k: "moins", x: cx + 68, y: y2, w: 90, h: 90 }, { k: "plus", x: cx + 246, y: y2, w: 90, h: 90 });
          const ok = appli || T.pleinPossible(), plein = appli || (ok && T.plein());
          boite(M("l3", "UiPanneau", 104), cx, y3, 580, 80, "18;63;71"); ecrit(M("t3", "UiTexte", 105), "Grand écran", cx - 138, y3, 290, 25, "255;255;255");
          boite(M("etat", "UiPanneau", 105), cx + 157, y3, 250, 58, plein ? "76;154;63" : "139;143;156"); ecrit(M("etatT", "UiTexte", 106), appli ? "Toujours" : !ok ? "Pas possible ici" : plein ? "Activé" : "Désactivé", cx + 157, y3, 250, 23, "255;255;255");
          Z.push({ k: "plein", x: cx, y: y3, w: 590, h: 90 });
          if (quatre) {
            const P = gdjs.sauvegarde, non = P ? P.empeche() : "";
            const [mot, sous] = quatre === "appli" ? window.snaAppli.textes() : non === "entrainement" ? ["Quitter l'entraînement", "Retour à l'écran titre"] : ["Écran titre", non === "creatif" ? "Mode créatif : partie non sauvegardée" : panneau.garde ? "Ta partie est sauvegardée" : P.erreur ? "Sauvegarde impossible sur cet appareil" : "Retour au dernier endroit sauvegardé"];
            boite(M("l4", "UiPanneau", 104), cx, y4, 580, 80, "59;127;214");
            ecrit(M("t4", "UiTexte", 105), mot, cx, y4 - 13, 560, 28, "255;255;255"); ecrit(M("s4", "UiTexte", 105), sous, cx, y4 + 20, 560, 18, "226;240;255");
            Z.push({ k: quatre, x: cx, y: y4, w: 590, h: 90 });
          }
          if (!T.actif) ecrit(M("aide", "UiTexte", 102), su("Manette") ? "Croix : choisir et régler   ·   A : valider   ·   + : fermer" : "Flèches ou clic : choisir et régler   ·   Entrée : valider   ·   Échap : fermer", cx, cy + 240 + plus4 * 0.9, 660, 16, "255;255;255", "10;40;48");
        }
      }
      for (const k in objets) objets[k].hide(!vus.has(k));
    };
    return T;
  })();
  gdjs.tactile.avant(runtimeScene);
};
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x19529c0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__CommandesTactiles__onScenePreEvents.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("CommandesTactiles"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("CommandesTactiles"),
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


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks = [];
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__CommandesTactiles__onScenePreEvents.func(runtimeScene, runtimeScene);
})
gdjs.registerRuntimeScenePreEventsCallback(gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks[gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks.length - 1]);
