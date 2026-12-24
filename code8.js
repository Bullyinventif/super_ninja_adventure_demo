gdjs.Carte_32des_32mondesCode = {};
gdjs.Carte_32des_32mondesCode.localVariables = [];
gdjs.Carte_32des_32mondesCode.idToCallbackMap = new Map();
gdjs.Carte_32des_32mondesCode.GDBrumeObjects1= [];
gdjs.Carte_32des_32mondesCode.GDBrumeObjects2= [];
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects1= [];
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects2= [];
gdjs.Carte_32des_32mondesCode.GDTraitObjects1= [];
gdjs.Carte_32des_32mondesCode.GDTraitObjects2= [];
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects1= [];
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects2= [];
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects1= [];
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects2= [];
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects1= [];
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects2= [];
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects1= [];
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects2= [];
gdjs.Carte_32des_32mondesCode.GDNuageAObjects1= [];
gdjs.Carte_32des_32mondesCode.GDNuageAObjects2= [];
gdjs.Carte_32des_32mondesCode.GDNuageBObjects1= [];
gdjs.Carte_32des_32mondesCode.GDNuageBObjects2= [];
gdjs.Carte_32des_32mondesCode.GDNuageCObjects1= [];
gdjs.Carte_32des_32mondesCode.GDNuageCObjects2= [];
gdjs.Carte_32des_32mondesCode.GDCadreObjects1= [];
gdjs.Carte_32des_32mondesCode.GDCadreObjects2= [];
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects1= [];
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects2= [];
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects1= [];
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects2= [];
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects1= [];
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects2= [];
gdjs.Carte_32des_32mondesCode.GDCoeurObjects1= [];
gdjs.Carte_32des_32mondesCode.GDCoeurObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects2= [];
gdjs.Carte_32des_32mondesCode.GDGemmeObjects1= [];
gdjs.Carte_32des_32mondesCode.GDGemmeObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects2= [];
gdjs.Carte_32des_32mondesCode.GDViseurObjects1= [];
gdjs.Carte_32des_32mondesCode.GDViseurObjects2= [];
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects1= [];
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects2= [];


gdjs.Carte_32des_32mondesCode.userFunc0x16772d0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // Carte des mondes : le capitaine déroule sa carte, on choisit le monde où naviguer.
  const C = runtimeScene.__mondes || (runtimeScene.__mondes = { t: 0, init: false, choix: 1, voyage: -1, tv: 0, touches: {}, msg: "", msgT: -9 });
  const jeu = runtimeScene.getGame(), globales = jeu.getVariables(), su = (n) => globales.get(n).getAsBoolean();
  const dt = Math.min(0.05, runtimeScene.getElapsedTime() / 1000);
  C.t += dt;
  const t = C.t;
  const borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const doux = (x) => { x = borne(x); return x * x * (3 - 2 * x); };
  const entre = (a, b, k) => a + (b - a) * k;
  const son = (f, v = 70, p = 1) => gdjs.evtTools.sound.playSound(runtimeScene, f, false, v, p);
  // Les mondes sur l'image carte_monde.png (3200 x 1800). « port » : où accoste le bateau.
  const MONDES = [
    { nom: "MONDE 2", sous: "L'île médiévale", x: 546, y: 470, rx: 380, ry: 330, port: [560, 720], ferme: true, demo: true },
    { nom: "MONDE 1", sous: "L'île principale", x: 1600, y: 960, rx: 500, ry: 420, port: [1600, 1120], scene: "W-1 Île principale", lieu: "GrandeIle" },
    { nom: "MONDE 3", sous: "L'île des pirates", x: 2560, y: 470, rx: 430, ry: 340, port: [2560, 720], ferme: true },
  ];
  const MYSTERES = [[1600, 300], [600, 1370], [2630, 1330], [1640, 1560]];
  const base = runtimeScene.getLayer(""), haut = runtimeScene.getLayer("Cadre");
  const un = (n) => runtimeScene.getObjects(n)[0];
  const trait = un("Trait"), cadre = un("Cadre"), texte = un("TexteCarte"), tete = un("TeteNinja");
  const ici = Math.max(0, MONDES.findIndex((m) => m.lieu === globales.get("PortDepart").getAsString()));
  // Clavier et manette (Entrée ou + : partir ; flèches ou stick : choisir).
  const entree = jeu.getInputManager();
  const manette = (navigator.getGamepads ? Array.from(navigator.getGamepads()) : []).find((m) => m) || null;
  const bouton = (i) => !!(manette && manette.buttons[i] && manette.buttons[i].pressed);
  const axe = (i) => (manette && manette.axes[i]) || 0;
  const touches = {
    gauche: entree.isKeyPressed(37) || entree.isKeyPressed(81) || bouton(14) || axe(0) < -0.6,
    droite: entree.isKeyPressed(39) || entree.isKeyPressed(68) || bouton(15) || axe(0) > 0.6,
    partir: entree.isKeyPressed(13) || entree.isKeyPressed(32) || bouton(9) || bouton(0),
  };
  const appui = {};
  for (const k in touches) { appui[k] = touches[k] && C.init && !C.touches[k]; C.touches[k] = touches[k]; }
  const ecrit = (mot, x, y, corps, couleur) => { const o = runtimeScene.createObject("TexteCarte"); o.setLayer(""); o.setZOrder(40); o.setWrapping(false); o.setCharacterSize(corps); o.setColor(couleur); o.setText(mot); o.setOpacity(0); return { o, x, y }; };
  if (!C.init) {
    C.init = true;
    // Par défaut, on vise l'autre monde ouvert : passer la carte (Entrée / +) y emmène directement.
    C.choix = ici === 1 ? 0 : 1;
    let graine = 29;
    const hasard = (a, b) => { graine = (graine * 16807) % 2147483647; return a + (b - a) * graine / 2147483647; };
    const c = runtimeScene.createObject("CarteMonde"); c.setLayer(""); c.setX(0); c.setY(0); c.setZOrder(0);
    { const o = runtimeScene.createObject("TextePasser"); o.setLayer("Cadre"); o.setZOrder(100); o.setColor("70;100;120"); o.setText(su("Manette") ? "Stick : choisir     + : partir" : "← → : choisir     Entrée : partir"); C.aide = o; }
    // Les mondes du haut de la carte ont leur nom dessous, pour ne pas être coupés par le rouleau.
    C.noms = MONDES.map((m) => ecrit(m.nom, m.x, m.y < 700 ? m.y + m.ry + 20 : m.y - m.ry - 30, 86, m.demo ? "46;110;140" : m.ferme ? "120;150;170" : "255;190;40"));
    C.sous = MONDES.map((m) => ecrit(m.demo ? "Dans le jeu complet" : m.ferme ? "Bientôt..." : m.sous, m.x, m.y < 700 ? m.y + m.ry + 105 : m.y + m.ry + 40, 52, "70;110;135"));
    C.mysteres = MYSTERES.map(([a, b]) => ecrit("?", a, b, 140, "255;255;255"));
    // Brouillard : les mondes ouverts sont dégagés, le monde 3 est à demi voilé, le reste est caché.
    C.brumes = [];
    const dans = (m, x, y, k) => Math.hypot((x - m.x) / (m.rx * k), (y - m.y) / (m.ry * k)) < 1;
    for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
      const x = i * 180 + hasard(-35, 35), y = j * 185 + hasard(-35, 35);
      if (MONDES.some((m) => (!m.ferme || m.demo) && dans(m, x, y, 1.05))) continue;
      const o = runtimeScene.createObject("Brume"); o.setLayer(""); o.setZOrder(20);
      C.brumes.push({ o, x, y, taille: hasard(1.5, 2), phase: hasard(0, 6.28), voile: dans(MONDES[2], x, y, 1.1) ? 0.45 : 1 });
    }
  }
  const sel = MONDES[C.choix], de = MONDES[ici];
  // Choix de la destination.
  if (C.voyage < 0) {
    if (t > 0.5 && appui.gauche && C.choix > 0) { C.choix--; C.msgT = -9; son("Son choix.wav", 60); }
    if (t > 0.5 && appui.droite && C.choix < MONDES.length - 1) { C.choix++; C.msgT = -9; son("Son choix.wav", 60); }
    // Au doigt ou à la souris : toucher un monde le choisit, toucher le monde déjà choisi y emmène.
    if (t > 0.8 && entree.isMouseButtonReleased(0)) {
      const p = base.convertCoords(entree.getCursorX(), entree.getCursorY(), 0);
      const i = MONDES.findIndex((m) => Math.hypot((p[0] - m.x) / (m.rx + 60), (p[1] - m.y - 40) / (m.ry + 160)) < 1);
      if (i >= 0) { if (i === C.choix) appui.partir = true; else { C.choix = i; son("Son choix.wav", 60); } }
    }
    if (gdjs.tactile) gdjs.tactile.inviter("Partir !", 0, 0, 13);
    if (appui.partir) {
      const m = MONDES[C.choix];
      if (m.demo) { son("Son choix.wav", 70, 0.8); C.msg = "Fin de la démo, bravo ! L'île médiévale t'attend dans le jeu complet."; C.msgT = t; C.duree = 9; C.choix = 1; }
      else if (m.ferme) { C.duree = 3.5; son("Son choix.wav", 70, 0.6); C.msg = "Ces eaux-là sont encore inconnues... Plus tard, moussaillon !"; C.msgT = t; }
      else {
        C.voyage = C.choix; C.tv = t; son("Son reussite.wav", 80);
        globales.get("Destination").setString(m.scene); globales.get("Entree").setString("port"); globales.get("Voyage").setString("");
        if (jeu.prioritizeLoadingOfScene) jeu.prioritizeLoadingOfScene(m.scene);
      }
    }
  }
  // Route du bateau : un arc en pointillés du port de départ au port choisi.
  const vers = MONDES[C.voyage >= 0 ? C.voyage : C.choix];
  const P0 = de.port, P3 = vers.port, mx = (P0[0] + P3[0]) / 2, my = (P0[1] + P3[1]) / 2 + 260;
  const P = [P0, [entre(P0[0], mx, 0.6), entre(P0[1], my, 0.6)], [entre(P3[0], mx, 0.6), entre(P3[1], my, 0.6)], P3];
  const point = (u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]); };
  trait.setZOrder(30);
  trait.setOutlineSize(0); trait.setFillOpacity(255);
  if (vers !== de) {
    trait.setFillColor(vers.ferme ? "200;210;220" : "255;255;255");
    for (let i = 0; i < 30; i++) { const p = point(((i + t * 1.2) % 30) / 30); trait.drawCircle(p[0], p[1], 9); }
  }
  // Anneau autour du monde visé.
  { const k = doux((t - 0.6) / 0.5), rx = vers.rx + 12 * Math.sin(t * 4), ry = vers.ry + 10 * Math.sin(t * 4);
    trait.setFillOpacity(0); trait.setOutlineOpacity(255 * k);
    trait.setOutlineColor("255;255;255"); trait.setOutlineSize(30); trait.drawEllipse(vers.x, vers.y, 2 * rx, 2 * ry);
    trait.setOutlineColor(vers.ferme ? "150;160;175" : "255;196;40"); trait.setOutlineSize(16); trait.drawEllipse(vers.x, vers.y, 2 * rx, 2 * ry); }
  // Le ninja : il attend au port de départ, puis le bateau file vers le monde choisi.
  const u = C.voyage >= 0 ? doux((t - C.tv) / 2.6) : 0, [bx, by] = point(u);
  const pop = t < 0.6 ? 0.01 : Math.max(0.01, 1 - Math.exp(-8 * (t - 0.6)) * Math.cos(13 * (t - 0.6)));
  const taille = 1.15 * pop, saut = C.voyage >= 0 && u < 1 ? 18 * Math.abs(Math.sin(t * 7)) : 6 * Math.abs(Math.sin(t * 3));
  tete.setLayer(""); tete.setZOrder(50); tete.setScale(taille);
  tete.setX(bx - 85 * taille); tete.setY(by - 186 * taille - saut); tete.setAngle(4 * Math.sin(t * 7));
  // Brouillard qui ondule.
  for (const b of C.brumes) {
    b.o.setScale(b.taille);
    b.o.setX(b.x + 14 * Math.sin(t * 0.8 + b.phase) - 130 * b.taille);
    b.o.setY(b.y + 9 * Math.cos(t * 0.7 + b.phase) - 130 * b.taille);
    b.o.setOpacity(255 * b.voile * (b.voile < 1 ? 1 : entre(1, 0.85, doux((t - 1) / 2))));
  }
  // Noms des mondes et points d'interrogation.
  const place = (m, k, dy) => { m.o.setOpacity(255 * k); m.o.setX(m.x - m.o.getWidth() / 2); m.o.setY(m.y - m.o.getHeight() / 2 + dy); };
  MONDES.forEach((m, i) => { const vise = i === C.choix && C.voyage < 0; place(C.noms[i], doux((t - 0.7 - i * 0.12) / 0.5), vise ? -12 * Math.abs(Math.sin(t * 3)) : 0); place(C.sous[i], doux((t - 0.9 - i * 0.12) / 0.5), 0); });
  C.mysteres.forEach((m, i) => place(m, 0.85 * doux((t - 1.2 - i * 0.15) / 0.5), 10 * Math.sin(t * 2.5 + i)));
  // Caméra : on part du monde actuel, la vue recule sur toute la carte, puis suit le bateau.
  const demi = jeu.getGameResolutionWidth() / 2, cote = Math.min(demi - 64, 800);
  const Z = Math.max(0.3, cote / 1650), recul = doux((t - 0.3) / 1.6), suite = C.voyage >= 0 ? doux((t - C.tv - 0.8) / 2) : 0;
  const cx = entre(de.x, 1600 + (sel.x - 1600) * 0.06, recul), cy = entre(de.y, 900, recul);
  base.setCameraZoom(Math.exp(entre(entre(Math.log(0.85), Math.log(Z), recul), Math.log(0.75), suite)));
  base.setCameraX(entre(cx, bx, suite)); base.setCameraY(entre(cy, by - 60, suite));
  // Texte du haut.
  const mot = C.voyage >= 0 ? "Cap sur le " + MONDES[C.voyage].nom.toLowerCase() + " : " + MONDES[C.voyage].sous.toLowerCase() + " !"
    : t - C.msgT < (C.duree || 3.5) ? C.msg
    : sel.demo ? "MONDE 2 : L'île médiévale, à découvrir dans le jeu complet" : "Où allons-nous, moussaillon ?  " + sel.nom + " : " + (sel.ferme ? "pas encore accessible" : sel.sous);
  if (texte.getText() !== mot) texte.setText(mot);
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
  const large = Math.min(1500, 2 * demi - 60);
  texte.setWrapping(true); if (texte.getWrappingWidth() !== large) texte.setWrappingWidth(large); texte.setX(L - large / 2); texte.setY(14);
  texte.hide(t < 0.5);
  C.aide.setX(L + cote - C.aide.getWidth() - 34); C.aide.setY(684); C.aide.hide(C.voyage >= 0);
  const fin = C.voyage >= 0 ? doux((t - C.tv - 2.7) / 0.6) : 0;
  const voile = t < 0.25 ? 1 - t / 0.25 : fin;
  if (voile > 0) { cadre.setFillColor("191;238;247"); cadre.setFillOpacity(255 * voile); cadre.drawRectangle(G, -4, D, 724); texte.setOpacity(255 * (1 - voile)); } else texte.setOpacity(255);
  runtimeScene.getVariables().get("VoyageFini").setBoolean(C.voyage >= 0 && t - C.tv > 3.4);
};
gdjs.Carte_32des_32mondesCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Magical Transition.aac", 1, false, 55, 1);
}
}

}


{


gdjs.Carte_32des_32mondesCode.userFunc0x16772d0(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.areSceneAssetsLoaded(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(37).getAsString());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22453060);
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

gdjs.Carte_32des_32mondesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Carte_32des_32mondesCode.GDBrumeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDBrumeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTraitObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTraitObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageAObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageAObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageBObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageBObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageCObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageCObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCadreObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCadreObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCoeurObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCoeurObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDGemmeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDGemmeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDViseurObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDViseurObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects2.length = 0;

gdjs.Carte_32des_32mondesCode.eventsList0(runtimeScene);
gdjs.Carte_32des_32mondesCode.GDBrumeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDBrumeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTeteNinjaObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTraitObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTraitObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCarteObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCarteMondeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTextePasserObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaIntroObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageAObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageAObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageBObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageBObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageCObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNuageCObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCadreObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCadreObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDNinjaCineObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDJaugeEnduranceObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDTexteCreatifObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDCoeurObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDCoeurObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiOctoBordObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiPanneauObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDGemmeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDGemmeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiIconeObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTexteObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDViseurObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDViseurObjects2.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects1.length = 0;
gdjs.Carte_32des_32mondesCode.GDUiTactileObjects2.length = 0;


return;

}

gdjs['Carte_32des_32mondesCode'] = gdjs.Carte_32des_32mondesCode;
