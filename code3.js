gdjs.W_451_32Carte_32des_32_238lesCode = {};
gdjs.W_451_32Carte_32des_32_238lesCode.localVariables = [];
gdjs.W_451_32Carte_32des_32_238lesCode.idToCallbackMap = new Map();
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects2= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects1= [];
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects2= [];


gdjs.W_451_32Carte_32des_32_238lesCode.userFunc0x1b45fb0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const C = runtimeScene.__voyage || (runtimeScene.__voyage = { t: 0, u: 0, brumes: null, fin: 0 });
  const dt = Math.min(0.05, runtimeScene.getElapsedTime() / 1000);
  C.t += dt;
  const t = C.t;
  const borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const doux = (x) => { x = borne(x); return x * x * (3 - 2 * x); };
  const entre = (a, b, k) => a + (b - a) * k;
  // Tracé du pont, hauteur de la caméra et texte de chaque voyage.
  const globales = runtimeScene.getGame().getVariables(), su = (n) => globales.get(n).getAsBoolean();
  const VOYAGES = {
    sud: { P: [[1100, 1015], [1000, 900], [1260, 800], [1154, 668]], camera: [880, 700], texte: "En route vers l'île principale !" },
    plaine: { P: [[850, 383], [760, 300], [610, 500], [500, 418]], camera: [400, 410], texte: "En route vers l'île de la plaine !" },
    foret: { P: [[1427, 383], [1520, 300], [1660, 500], [1777, 421]], camera: [400, 410], texte: "En route vers l'île de la forêt !" },
    montagne: { P: [[1154, 165], [1010, 90], [1290, -20], [1154, -125]], camera: [60, -190], texte: "En route vers l'île de la montagne !" },
    // Carte au trésor du sommet : la vue recule et montre tous les mondes.
    monde: { P: [[1600, 900], [1600, 900], [1600, 900], [1600, 900]], camera: [900, 900], texte: "Le brouillard se dissipe..." },
  };
  const voyage = globales.get("Voyage").getAsString(), V = VOYAGES[voyage] || VOYAGES.sud, P = V.P;
  const point = (u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]); };
  const tete = runtimeScene.getObjects("TeteNinja")[0], trait = runtimeScene.getObjects("Trait")[0], cadre = runtimeScene.getObjects("Cadre")[0], texte = runtimeScene.getObjects("TexteCarte")[0];
  const monde = V === VOYAGES.monde;
  const base = runtimeScene.getLayer(""), haut = runtimeScene.getLayer("Cadre");
  if (!C.brumes) {
    let graine = 13;
    const hasard = (a, b) => { graine = (graine * 16807) % 2147483647; return a + (b - a) * graine / 2147483647; };
    C.brumes = [];
    { const o = runtimeScene.createObject("TextePasser"), manette = globales.get("Manette").getAsBoolean(); o.setLayer("Cadre"); o.setZOrder(100); o.setColor("70;100;120"); o.setText(manette ? "+ : passer" : "Entrée : passer"); o.setX(haut.getCameraX() + runtimeScene.getGame().getGameResolutionWidth() / 2 - 220); o.setY(684); }
    // Les îles déjà visitées ne sont plus dans le brouillard.
    const vues = [[1100, 1075, 200]];
    if (V !== VOYAGES.sud) vues.push([1145, 385, 350]);
    if (su("PlaineVue")) vues.push([316, 418, 290]);
    if (su("ForetVue")) vues.push([1973, 420, 290]);
    if (su("MontagneVue")) vues.push([1154, -345, 300]);
    texte.setText(V.texte);
    if (monde) {
      runtimeScene.getObjects("CarteMer")[0].hide(true);
      const c = runtimeScene.createObject("CarteMonde"); c.setLayer(""); c.setX(0); c.setY(0); c.setZOrder(0);
      const ecrit = (mot, x, y, corps, couleur) => { const o = runtimeScene.createObject("TexteCarte"); o.setLayer(""); o.setZOrder(40); o.setWrapping(false); o.setCharacterSize(corps); o.setColor(couleur); o.setText(mot); o.setOpacity(0); return { o, x, y }; };
      C.monde1 = ecrit("MONDE 1", 1600, 470, 78, "255;214;74");
      C.mystere = [[560, 480], [1600, 170], [2560, 470], [2630, 1330], [1640, 1660], [600, 1370]].map(([a, b]) => ecrit("?", a, b, 130, "255;255;255"));
      for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
        const x = i * 180 + hasard(-35, 35), y = j * 185 + hasard(-35, 35), o = runtimeScene.createObject("Brume");
        o.setLayer(""); o.setZOrder(20);
        C.brumes.push({ o, x, y, taille: hasard(1.5, 2), phase: hasard(0, 6.28), part: 0, proche: Math.hypot((x - 1600) / 1.2, y - 900) < 440 });
      }
    } else for (let j = -7; j < 13; j++) for (let i = 0; i < 24; i++) {
      const x = i * 100 + hasard(-25, 25), y = j * 104 + hasard(-22, 22);
      if (vues.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)) continue;
      const o = runtimeScene.createObject("Brume");
      o.setLayer(""); o.setZOrder(20);
      C.brumes.push({ o, x, y, taille: hasard(0.95, 1.35), phase: hasard(0, 6.28), part: 0 });
    }
  }
  // Le ninja avance ; il attend devant l'île si elle n'a pas fini de charger.
  const prete = runtimeScene.getGame().areSceneAssetsLoaded ? runtimeScene.getGame().areSceneAssetsLoaded(globales.get("Destination").getAsString()) : true;
  C.marche = Math.min(prete ? 1 : 0.9, (C.marche || 0) + (t > 1.5 ? dt / 5.2 : 0));
  const u = entre(C.marche, doux(C.marche), 0.6);
  const [x, y] = point(u);
  // Pont de lumière : halo, ruban et flèches qui défilent comme un tapis roulant.
  trait.setOutlineSize(0);
  if (!monde) for (const [large, couleur, opacite] of [[30, "255;255;255", 70], [20, "255;255;255", 255], [13, "255;221;112", 255]]) {
    trait.setFillColor(couleur); trait.setFillOpacity(opacite); trait.setOutlineColor(couleur); trait.setOutlineOpacity(opacite);
    for (let i = 0; i < 48; i++) { const a = point(i / 48), b = point((i + 1) / 48); trait.drawLineV2(a[0], a[1], b[0], b[1], large); if (opacite === 255) trait.drawCircle(b[0], b[1], large / 2); }
  }
  trait.setFillColor("255;255;255");
  if (!monde) for (let i = 0; i < 26; i++) { const p = point(((i + t * 1.6) % 26) / 26); trait.drawCircle(p[0], p[1], 3.5); }
  // Icône du ninja : pop d'arrivée puis petits rebonds.
  const pop = t < 0.8 ? 0.01 : Math.max(0.01, 1 - Math.exp(-8 * (t - 0.8)) * Math.cos(13 * (t - 0.8)));
  const taille = 0.56 * pop, saut = C.marche < 1 ? 9 * Math.abs(Math.sin(t * 7)) : 0;
  tete.setScale(taille);
  tete.setX(x - 85 * taille); tete.setY(y - 186 * taille - saut);
  tete.setAngle(4 * Math.sin(t * 7));
  if (monde) tete.hide(true);
  // Brouillard : il s'écarte autour du ninja, puis toute l'île d'arrivée se découvre.
  const rayon = 150 + 480 * doux((C.marche - 0.4) / 0.55);
  if (monde) for (const b of C.brumes) {
    // Notre monde se découvre ; les autres restent voilés.
    b.part = b.proche ? doux((t - 1.2 - Math.hypot(b.x - 1600, b.y - 900) / 350) / 1.6) : 0;
    const s = b.taille * (1 + 0.5 * b.part), d = Math.max(1, Math.hypot(b.x - x, b.y - y)), e = 160 * b.part / d;
    b.o.setScale(s);
    b.o.setX(b.x + (b.x - x) * e + 14 * Math.sin(t * 0.8 + b.phase) - 130 * s);
    b.o.setY(b.y + (b.y - y) * e + 9 * Math.cos(t * 0.7 + b.phase) - 130 * s);
    b.o.setOpacity(b.proche ? 255 * (1 - b.part) : entre(255, 105, doux((t - 5.5) / 2)));
  }
  else for (const b of C.brumes) {
    const d = Math.hypot(b.x - x, b.y - y);
    if (d < rayon && t > 0.9) b.part = Math.min(1, b.part + dt * 1.5);
    const s = b.taille * (1 + 0.5 * b.part), ecart = 70 * b.part / Math.max(1, d);
    b.o.setScale(s);
    b.o.setX(b.x + (b.x - x) * ecart + 9 * Math.sin(t * 0.8 + b.phase) - 130 * s);
    b.o.setY(b.y + (b.y - y) * ecart + 6 * Math.cos(t * 0.7 + b.phase) - 130 * s);
    b.o.setOpacity(255 * (1 - doux(b.part)));
  }
  // Caméra de la carte, avec un zoom sur la plage d'arrivée à la fin.
  if (C.marche >= 1) C.fin += dt;
  const z = doux((C.fin - 0.7) / 1);
  base.setCameraZoom(entre(1.04, 2.1, z));
  const demi = runtimeScene.getGame().getGameResolutionWidth() / 2, cote = Math.min(demi - 64, 800);
  const bord = cote / 1.04 + 8;
  base.setCameraX(entre(borne(x, Math.min(bord, 1150), Math.max(2300 - bord, 1150)), P[3][0], z));
  base.setCameraY(entre(entre(V.camera[0], V.camera[1], doux(C.marche)), P[3][1] - 40, z));
  if (monde) {
    // Zoom sur nos îles, puis la vue recule jusqu'à montrer tous les mondes.
    const recul = doux((t - 4) / 3.2);
    base.setCameraZoom(Math.exp(entre(Math.log(1.25), Math.log(Math.max(0.4, cote / 1580)), recul)));
    base.setCameraX(1600); base.setCameraY(entre(860, 900, recul));
    const anneau = doux((t - 7) / 0.8), place = (m, k, dy) => { m.o.setOpacity(255 * k); m.o.setX(m.x - m.o.getWidth() / 2); m.o.setY(m.y - m.o.getHeight() / 2 + dy); };
    if (anneau > 0) {
      trait.setFillOpacity(0); trait.setOutlineColor("255;255;255"); trait.setOutlineOpacity(255 * anneau); trait.setOutlineSize(22);
      const rx = 560 + 10 * Math.sin(t * 4), ry = 400 + 8 * Math.sin(t * 4);
      trait.drawEllipse(1600, 900, 2 * rx, 2 * ry); trait.setOutlineColor("255;196;40"); trait.setOutlineSize(12); trait.drawEllipse(1600, 900, 2 * rx, 2 * ry);
    }
    place(C.monde1, anneau, 30 * (1 - anneau));
    C.mystere.forEach((m, i) => place(m, doux((t - 6.2 - i * 0.15) / 0.5), 10 * Math.sin(t * 2.5 + i)));
    const mot = t < 4.2 ? V.texte : t < 7 ? "Mais... le monde est immense !" : "Tout ce chemin, et ce n'était que le monde 1 !";
    if (texte.getText() !== mot) { texte.setText(mot); if (t >= 7) runtimeScene.getVariables().get("Son").setString("reussie"); }
    C.fin = prete || t > 60 ? Math.max(0, t - 10.6) : 0;
  }
  // Le rouleau s'ouvre : tout ce qui dépasse est couvert par la couleur du ciel.
  const L = haut.getCameraX(), G = L - demi - 4, D = L + demi + 4, ouvert = entre(16, cote, doux((t - 0.15) / 1));
  cadre.setOutlineSize(0); cadre.setFillOpacity(255); cadre.setFillColor("191;238;247");
  cadre.drawRectangle(G, -4, L - ouvert, 724); cadre.drawRectangle(L + ouvert, -4, D, 724);
  cadre.drawRectangle(G, -4, D, 74); cadre.drawRectangle(G, 646, D, 724);
  cadre.setFillColor("246;226;182");
  cadre.drawRectangle(L - ouvert, 60, L + ouvert, 78); cadre.drawRectangle(L - ouvert, 642, L + ouvert, 660);
  cadre.setFillColor("214;178;120");
  cadre.drawRectangle(L - ouvert, 76, L + ouvert, 80); cadre.drawRectangle(L - ouvert, 640, L + ouvert, 644);
  for (const c of [-1, 1]) {
    const r = L + c * ouvert;
    cadre.setFillColor("122;74;42"); cadre.drawRoundedRectangle(r - 13, 22, r + 13, 698, 12);
    cadre.setFillColor("196;154;98"); cadre.drawRoundedRectangle(r - 25, 48, r + 25, 672, 18);
    cadre.setFillColor("252;236;200"); cadre.drawRoundedRectangle(r - 21, 52, r + 13, 668, 16);
  }
  texte.setWrapping(true); texte.setWrappingWidth(800); texte.setX(L - 400); texte.setY(16);
  texte.hide(t < 0.5);
  const voile = t < 0.25 ? 1 - t / 0.25 : doux((C.fin - 1) / 0.7);
  if (voile > 0) { cadre.setFillColor("191;238;247"); cadre.setFillOpacity(255 * voile); cadre.drawRectangle(G, -4, D, 724); texte.setOpacity(255 * (1 - voile)); } else texte.setOpacity(255);
  runtimeScene.getVariables().get("VoyageFini").setBoolean(C.fin > 1.8 || !!runtimeScene.getGame().__passer);
};
gdjs.W_451_32Carte_32des_32_238lesCode.userFunc0x1ae4190 = function GDJSInlineCode(runtimeScene) {
"use strict";
  runtimeScene.getGame().__passer = true;
};
gdjs.W_451_32Carte_32des_32_238lesCode.eventsList0 = function(runtimeScene) {

{


gdjs.W_451_32Carte_32des_32_238lesCode.userFunc0x1ae4190(runtimeScene);

}


};gdjs.W_451_32Carte_32des_32_238lesCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(37).getAsString());
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Magical Transition.aac", 1, false, 55, 1);
}
}

}


{


gdjs.W_451_32Carte_32des_32_238lesCode.userFunc0x1b45fb0(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "reussie");
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Son reussite.wav", false, 90, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__IsButtonJustPressed.func(runtimeScene, 1, "Start", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.W_451_32Carte_32des_32_238lesCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.areSceneAssetsLoaded(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(37).getAsString());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21066060);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(46).setBoolean(true);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(37).getAsString(), false);
}
}

}


};

gdjs.W_451_32Carte_32des_32_238lesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects2.length = 0;

gdjs.W_451_32Carte_32des_32_238lesCode.eventsList1(runtimeScene);
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMerObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDBrumeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTeteNinjaObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTraitObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCarteObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCarteMondeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTextePasserObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaIntroObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageAObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageBObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNuageCObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCadreObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDNinjaCineObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDJaugeEnduranceObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDTexteCreatifObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDCoeurObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiOctoBordObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiPanneauObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDGemmeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiIconeObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTexteObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDViseurObjects2.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects1.length = 0;
gdjs.W_451_32Carte_32des_32_238lesCode.GDUiTactileObjects2.length = 0;


return;

}

gdjs['W_451_32Carte_32des_32_238lesCode'] = gdjs.W_451_32Carte_32des_32_238lesCode;
