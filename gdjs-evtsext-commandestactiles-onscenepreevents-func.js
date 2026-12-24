
if (typeof gdjs.evtsExt__CommandesTactiles__onScenePreEvents !== "undefined") {
  gdjs.evtsExt__CommandesTactiles__onScenePreEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__CommandesTactiles__onScenePreEvents = {};
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.idToCallbackMap = new Map();


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x17e1358 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
// Langues du jeu : français, anglais, espagnol. Fabriqué par « outils demo/langues/ajouter.js » : modifier les fichiers dico*.txt, pas ce code.
// Le jeu continue de penser en français (états, sauvegarde, essais) ; seul l'affichage est traduit, dans tous les objets texte.
if (!gdjs.langue) gdjs.langue = (() => {
  const CLE = "super_ninja_langue", ORDRE = ["fr", "en", "es"], NOMS = { fr: "Français", en: "English", es: "Español" };
  const DICO = {
 "Ah bon ?": ["Really?", "¿De verdad?"],
 "Appuie sur Espace pour jouer": ["Press Space to play", "Pulsa Espacio para jugar"],
 "Appuie sur B pour jouer": ["Press B to play", "Pulsa B para jugar"],
 "Appuie sur Espace pour continuer": ["Press Space to continue", "Pulsa Espacio para continuar"],
 "Appuie sur B pour continuer": ["Press B to continue", "Pulsa B para continuar"],
 "Appuie sur Espace pour recommencer": ["Press Space to start over", "Pulsa Espacio para empezar de nuevo"],
 "Appuie sur B pour recommencer": ["Press B to start over", "Pulsa B para empezar de nuevo"],
 "Appuie sur Espace pour t'entraîner": ["Press Space to train", "Pulsa Espacio para entrenar"],
 "Appuie sur B pour t'entraîner": ["Press B to train", "Pulsa B para entrenar"],
 "Touche l'écran pour jouer": ["Tap the screen to play", "Toca la pantalla para jugar"],
 "Touche l'écran pour continuer": ["Tap the screen to continue", "Toca la pantalla para continuar"],
 "Touche l'écran pour recommencer": ["Tap the screen to start over", "Toca la pantalla para empezar de nuevo"],
 "Touche l'écran pour t'entraîner": ["Tap the screen to train", "Toca la pantalla para entrenar"],
 "Encore une fois B pour recommencer": ["Press B again to start over", "Pulsa B otra vez para empezar de nuevo"],
 "Encore une fois Espace pour recommencer": ["Press Space again to start over", "Pulsa Espacio otra vez para empezar de nuevo"],
 "Touche encore le bouton rouge pour recommencer": ["Tap the red button again to start over", "Toca otra vez el botón rojo para empezar de nuevo"],
 "Attention : ta partie sauvegardée sera effacée": ["Warning: your saved game will be erased", "Atención: se borrará tu partida guardada"],
 "Effacer et\nrecommencer ?": ["Erase and\nstart over?", "¿Borrar y\nempezar?"],
 "Nouvelle partie": ["New game", "Nueva partida"],
 "Entraînement": ["Training", "Entrenamiento"],
 "(croix →)": ["(D-pad →)", "(cruceta →)"],
 "(flèche →)": ["(arrow →)", "(flecha →)"],
 "VERSION DÉMO": ["DEMO VERSION", "VERSIÓN DEMO"],
 "En route vers la grande île !": ["Off to the big island!", "¡Rumbo a la isla grande!"],
 "Entrée : passer": ["Enter: skip", "Intro: saltar"],
 "+ : passer": ["+: skip", "+: saltar"],
 "Espace": ["Space", "Espacio"],
 "Le capitaine": ["The captain", "El capitán"],
 "MODE CRÉATIF": ["CREATIVE MODE", "MODO CREATIVO"],
 "Quel est ce trésor ?": ["What treasure is it?", "¿Qué tesoro es ese?"],
 "Sauter !": ["Jump!", "¡Salta!"],
 "Victoire !": ["Victory!", "¡Victoria!"],
 "Vie": ["Health", "Vida"],
 "Perdu...": ["You lost...", "Has perdido..."],
 "Retente ta chance, super ninja !": ["Try again, super ninja!", "¡Inténtalo otra vez, superninja!"],
 "L'île est sauvée, super ninja !": ["The island is saved, super ninja!", "¡La isla está a salvo, superninja!"],
 "Bouger : ZQSD ou flèches  -  Caméra : souris (clique une fois), molette : zoom  -  Sauter : Espace  -  Améliorations : Tab": ["Move: ZQSD or arrows  -  Camera: mouse (click once), wheel: zoom  -  Jump: Space  -  Upgrades: Tab", "Moverse: ZQSD o flechas  -  Cámara: ratón (haz clic una vez), rueda: zoom  -  Saltar: Espacio  -  Mejoras: Tab"],
 "Roulade : clic gauche  -  Courir vite : clic droit ou Maj maintenu  -  Saut puis roulade : fonce sur l'ennemi le plus proche": ["Roll: left click  -  Sprint: hold right click or Shift  -  Jump then roll: dash at the nearest enemy", "Rodar: clic izquierdo  -  Correr rápido: mantén clic derecho o Mayús  -  Salto y rodar: embiste al enemigo más cercano"],
 "Manette : sticks, B pour sauter, A pour la roulade, L ou ZL pour courir vite, croix haut/bas : zoom, Y pour les améliorations": ["Controller: sticks, B to jump, A to roll, L or ZL to sprint, D-pad up/down: zoom, Y for upgrades", "Mando: sticks, B para saltar, A para rodar, L o ZL para correr rápido, cruceta arriba/abajo: zoom, Y para las mejoras"],
 "Joystick à gauche : bouger   -   Glisse un doigt sur l'image : tourner la caméra": ["Joystick on the left: move   -   Swipe the screen: turn the camera", "Joystick a la izquierda: moverse   -   Desliza un dedo por la pantalla: girar la cámara"],
 "Bouton vert : sauter   -   Bouton rouge : roulade, garde-le enfoncé pour courir vite": ["Green button: jump   -   Red button: roll, hold it to sprint", "Botón verde: saltar   -   Botón rojo: rodar, mantenlo pulsado para correr rápido"],
 "Saute, puis roulade : tu fonces sur l'ennemi le plus proche": ["Jump, then roll: you dash at the nearest enemy", "Salta y rueda: embistes al enemigo más cercano"],
 "Bientôt...": ["Coming soon...", "Próximamente..."],
 "Ces eaux-là sont encore inconnues... Plus tard, moussaillon !": ["Those waters are still uncharted... Later, matey!", "Esas aguas aún son desconocidas... ¡Más tarde, grumete!"],
 "L'île des pirates": ["Pirate Island", "La isla de los piratas"],
 "MONDE 1": ["WORLD 1", "MUNDO 1"],
 "MONDE 2": ["WORLD 2", "MUNDO 2"],
 "MONDE 3": ["WORLD 3", "MUNDO 3"],
 "Partir !": ["Set sail!", "¡Zarpar!"],
 "pas encore accessible": ["not available yet", "aún no disponible"],
 "Stick : choisir     + : partir": ["Stick: choose     +: set sail", "Stick: elegir     +: zarpar"],
 "← → : choisir     Entrée : partir": ["← →: choose     Enter: set sail", "← →: elegir     Intro: zarpar"],
 "Touche un monde pour y aller": ["Tap a world to go there", "Toca un mundo para ir allí"],
 "Dans le jeu complet": ["In the full game", "En el juego completo"],
 "Fin de la démo, bravo ! L'île médiévale t'attend dans le jeu complet.": ["End of the demo, well done! Medieval Island awaits you in the full game.", "Fin de la demo, ¡enhorabuena! La isla medieval te espera en el juego completo."],
 "MONDE 2 : L'île médiévale, à découvrir dans le jeu complet": ["WORLD 2: Medieval Island, to discover in the full game", "MUNDO 2: La isla medieval, por descubrir en el juego completo"],
 "Carte des mondes": ["World map", "Mapa de los mundos"],
 "Carte des îles": ["Island map", "Mapa de las islas"],
 "L'île principale": ["Main Island", "La isla principal"],
 "Île principale": ["Main Island", "Isla principal"],
 "Île du début": ["Starting Island", "Isla inicial"],
 "Plaine": ["Plains", "Llanura"],
 "Forêt": ["Forest", "Bosque"],
 "Montagne": ["Mountain", "Montaña"],
 "Moulin": ["Windmill", "Molino"],
 "Île médiévale": ["Medieval Island", "Isla medieval"],
 "Château": ["Castle", "Castillo"],
 "L'île médiévale": ["Medieval Island", "La isla medieval"],
 "En route vers l'île de la forêt !": ["Off to Forest Island!", "¡Rumbo a la isla del bosque!"],
 "En route vers l'île de la montagne !": ["Off to Mountain Island!", "¡Rumbo a la isla de la montaña!"],
 "En route vers l'île de la plaine !": ["Off to Plains Island!", "¡Rumbo a la isla de la llanura!"],
 "En route vers l'île principale !": ["Off to Main Island!", "¡Rumbo a la isla principal!"],
 "Le brouillard se dissipe...": ["The fog is lifting...", "La niebla se disipa..."],
 "Mais... le monde est immense !": ["But... the world is huge!", "Pero... ¡el mundo es inmenso!"],
 "Tout ce chemin, et ce n'était que le monde 1 !": ["All that way, and it was only world 1!", "Tanto camino, ¡y solo era el mundo 1!"],
 "Parler": ["Talk", "Hablar"],
 "Lire": ["Read", "Leer"],
 "Passer": ["Skip", "Saltar"],
 "Continuer": ["Continue", "Continuar"],
 "Redescendre": ["Go back down", "Volver a bajar"],
 "Pause": ["Pause", "Pausa"],
 "Réglages": ["Settings", "Ajustes"],
 "Fermer": ["Close", "Cerrar"],
 "Reprendre": ["Resume", "Reanudar"],
 "Échap": ["Esc", "Esc"],
 "clic": ["click", "clic"],
 "Activé": ["On", "Activado"],
 "Désactivé": ["Off", "Desactivado"],
 "Toujours": ["Always", "Siempre"],
 "Pas possible ici": ["Not available here", "No disponible aquí"],
 "Grand écran": ["Full screen", "Pantalla completa"],
 "Taille de l'interface": ["Interface size", "Tamaño de la interfaz"],
 "Écran titre": ["Title screen", "Pantalla de título"],
 "Quitter l'entraînement": ["Leave training", "Salir del entrenamiento"],
 "Retour à l'écran titre": ["Back to the title screen", "Volver a la pantalla de título"],
 "Retour à l'écran titre.": ["Back to the title screen.", "Volver a la pantalla de título."],
 "Retour au dernier endroit sauvegardé": ["Back to the last saved spot", "Volver al último punto guardado"],
 "Ta partie est sauvegardée": ["Your game is saved", "Tu partida está guardada"],
 "Sauvegarde impossible sur cet appareil": ["Saving isn't possible on this device", "No se puede guardar en este dispositivo"],
 "Mode créatif : partie non sauvegardée": ["Creative mode: game not saved", "Modo creativo: partida no guardada"],
 "Tourne ton téléphone\npour jouer !": ["Turn your phone\nto play!", "¡Gira el teléfono\npara jugar!"],
 "Croix : choisir et régler   ·   A : valider   ·   + : fermer": ["D-pad: choose and adjust   ·   A: confirm   ·   +: close", "Cruceta: elegir y ajustar   ·   A: confirmar   ·   +: cerrar"],
 "Flèches ou clic : choisir et régler   ·   Entrée : valider   ·   Échap : fermer": ["Arrows or click: choose and adjust   ·   Enter: confirm   ·   Esc: close", "Flechas o clic: elegir y ajustar   ·   Intro: confirmar   ·   Esc: cerrar"],
 "Touche une case pour la choisir, puis le bouton Améliorer": ["Tap a slot to select it, then the Upgrade button", "Toca una casilla para elegirla y luego el botón Mejorar"],
 "Touche une ligne pour l'activer ou la couper, et les flèches ← → pour changer le niveau": ["Tap a line to turn it on or off, and the ← → arrows to change the level", "Toca una línea para activarla o desactivarla, y las flechas ← → para cambiar el nivel"],
 "Ferme le menu. Le bouton réglages, en haut à droite, le rouvre.": ["Closes the menu. The settings button, top right, opens it again.", "Cierra el menú. El botón de ajustes, arriba a la derecha, lo vuelve a abrir."],
 "Le bouton cristal, en haut à droite, ouvre l'écran des améliorations.": ["The crystal button, top right, opens the upgrades screen.", "El botón del cristal, arriba a la derecha, abre la pantalla de mejoras."],
 "Tab : écran des améliorations.": ["Tab: upgrades screen.", "Tab: pantalla de mejoras."],
 "Y : écran des améliorations.": ["Y: upgrades screen.", "Y: pantalla de mejoras."],
 "Installer l'appli": ["Install the app", "Instalar la aplicación"],
 "Appli installée !": ["App installed!", "¡Aplicación instalada!"],
 "Ouvre-la depuis ton écran d'accueil": ["Open it from your home screen", "Ábrela desde tu pantalla de inicio"],
 "Touche Partager, puis « Sur l'écran d'accueil »": ["Tap Share, then “Add to Home Screen”", "Toca Compartir y luego «Añadir a pantalla de inicio»"],
 "Menu du navigateur (⋮), puis « Installer » ou « Ajouter à l'écran d'accueil »": ["Browser menu (⋮), then “Install” or “Add to Home screen”", "Menú del navegador (⋮) y luego «Instalar» o «Añadir a pantalla de inicio»"],
 "Plein écran, sans Internet, et ta partie reste gardée": ["Full screen, no Internet needed, and your game stays saved", "Pantalla completa, sin Internet, y tu partida queda guardada"],
 "Améliorations": ["Upgrades", "Mejoras"],
 "Améliorations (créatif)": ["Upgrades (creative)", "Mejoras (creativo)"],
 "Améliorer": ["Upgrade", "Mejorar"],
 "Acquise": ["Learned", "Lograda"],
 "Obtenir": ["Get", "Obtener"],
 "Libre": ["Free", "Gratis"],
 "Maximum": ["Maximum", "Máximo"],
 "MAX": ["MAX", "MÁX"],
 "MAX !": ["MAX!", "¡MÁX!"],
 "Bloqué": ["Locked", "Bloqueado"],
 "Pas assez": ["Not enough", "Insuficiente"],
 "Scellée": ["Sealed", "Sellada"],
 "Technique scellée": ["Sealed technique", "Técnica sellada"],
 "Trouve le parchemin d'une autre île pour la révéler.": ["Find another island's scroll to reveal it.", "Encuentra el pergamino de otra isla para revelarla."],
 "Trouve le parchemin de la forêt.": ["Find the forest scroll.", "Encuentra el pergamino del bosque."],
 "Capacité acquise : cours et grimpe sur les murs.": ["Ability learned: run and climb on walls.", "Habilidad lograda: corre y trepa por las paredes."],
 "Ce niveau se débloque plus loin dans l'aventure : explore d'autres îles !": ["This level unlocks later in the adventure: explore other islands!", "Este nivel se desbloquea más adelante: ¡explora otras islas!"],
 "Bats des ennemis pour gagner des cristaux, puis améliore tes techniques ici !": ["Beat enemies to earn crystals, then upgrade your techniques here!", "Derrota enemigos para ganar cristales y mejora aquí tus técnicas."],
 "Créatif : gratuit, sans limite. Retour arrière, X ou clic droit : baisser.": ["Creative: free, no limits. Backspace, X or right click: lower.", "Creativo: gratis, sin límites. Retroceso, X o clic derecho: bajar."],
 "Croix ou stick : choisir   ·   A : améliorer   ·   Y ou B : fermer": ["D-pad or stick: choose   ·   A: upgrade   ·   Y or B: close", "Cruceta o stick: elegir   ·   A: mejorar   ·   Y o B: cerrar"],
 "Flèches ou clic : choisir   ·   Espace ou bouton Améliorer : améliorer   ·   Tab ou Échap : fermer": ["Arrows or click: choose   ·   Space or Upgrade button: upgrade   ·   Tab or Esc: close", "Flechas o clic: elegir   ·   Espacio o botón Mejorar: mejorar   ·   Tab o Esc: cerrar"],
 "Icônes : Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Cadres, cœurs, cristal et viseur : Kenney (CC0) · Bips : Bleeoop (CC0)": ["Icons: Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Frames, hearts, crystal and crosshair: Kenney (CC0) · Beeps: Bleeoop (CC0)", "Iconos: Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Marcos, corazones, cristal y mira: Kenney (CC0) · Pitidos: Bleeoop (CC0)"],
 "Terrain, viseur et cadres : Kenney (CC0)   ·   Icônes : Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Bips : Bleeoop (CC0)": ["Terrain, crosshair and frames: Kenney (CC0)   ·   Icons: Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Beeps: Bleeoop (CC0)", "Terreno, mira y marcos: Kenney (CC0)   ·   Iconos: Lorc, Delapouite, Zeromancer — game-icons.net (CC BY 3.0)   ·   Pitidos: Bleeoop (CC0)"],
 "Endurance": ["Stamina", "Resistencia"],
 "Durée de course": ["Sprint time", "Tiempo de carrera"],
 "Cœurs": ["Hearts", "Corazones"],
 "Puissance de roulade": ["Roll power", "Potencia de rodar"],
 "Dégâts": ["Damage", "Daño"],
 "Combo de roulades sautées": ["Jump-roll combo", "Combo de saltos rodando"],
 "Coups d'affilée dans les airs": ["Hits in a row in the air", "Golpes seguidos en el aire"],
 "infini": ["endless", "infinito"],
 "Infini": ["Endless", "Infinito"],
 "Rapidité": ["Speed", "Rapidez"],
 "Vitesse": ["Speed", "Velocidad"],
 "Saut": ["Jump", "Salto"],
 "Saut simple": ["Single jump", "Salto simple"],
 "Saut offensif": ["Attack jump", "Salto ofensivo"],
 "Double saut": ["Double jump", "Doble salto"],
 "Saut plus haut": ["Higher jump", "Salto más alto"],
 "Triple saut": ["Triple jump", "Triple salto"],
 "Descente mortelle": ["Deadly dive", "Descenso mortal"],
 "Aimant à cristaux": ["Crystal magnet", "Imán de cristales"],
 "Cristaux en plus": ["Extra crystals", "Cristales extra"],
 "Léger": ["Light", "Ligero"],
 "Un peu": ["A few", "Pocos"],
 "Normal": ["Normal", "Normal"],
 "Beaucoup": ["Lots", "Muchos"],
 "Énormément": ["Tons", "Muchísimos"],
 "Grimper aux murs": ["Wall climbing", "Trepar paredes"],
 "Tu cours plus longtemps avant d'être essoufflé.": ["You can sprint longer before running out of breath.", "Corres más tiempo antes de quedarte sin aliento."],
 "Plus de cœurs pour encaisser les coups.": ["More hearts to take the hits.", "Más corazones para aguantar los golpes."],
 "Ta roulade frappe plus fort.": ["Your roll hits harder.", "Tu ataque rodando golpea más fuerte."],
 "Saute, puis roulade sur un ennemi : tu restes en l'air pour enchaîner.": ["Jump, then roll into an enemy: you stay in the air to chain hits.", "Salta y rueda contra un enemigo: sigues en el aire para encadenar golpes."],
 "Tu marches plus vite, et tu cours un peu plus vite.": ["You walk faster, and sprint a little faster.", "Caminas más rápido y corres un poco más rápido."],
 "Saute à côté d'un ennemi pour le frapper.": ["Jump next to an enemy to hit it.", "Salta junto a un enemigo para golpearlo."],
 "Un deuxième saut dans les airs.": ["A second jump in mid-air.", "Un segundo salto en el aire."],
 "Tes sauts montent un peu plus haut.": ["Your jumps go a little higher.", "Tus saltos llegan un poco más alto."],
 "Un troisième saut dans les airs.": ["A third jump in mid-air.", "Un tercer salto en el aire."],
 "Après un triple saut, roulade : tu fonces au sol et frappes fort autour de toi.": ["After a triple jump, roll: you slam into the ground and hit hard all around you.", "Tras un triple salto, rueda: caes en picado y golpeas fuerte a tu alrededor."],
 "Plus de chances qu'un ennemi lâche des cristaux en plus.": ["Enemies are more likely to drop extra crystals.", "Más probabilidades de que un enemigo suelte cristales extra."],
 "COMBO": ["COMBO", "COMBO"],
 "Bien !": ["Good!", "¡Bien!"],
 "Super !": ["Great!", "¡Súper!"],
 "Génial !": ["Awesome!", "¡Genial!"],
 "Incroyable !": ["Incredible!", "¡Increíble!"],
 "Ninja légendaire !": ["Legendary ninja!", "¡Ninja legendario!"],
 "Imbattable !": ["Unbeatable!", "¡Imbatible!"],
 "Record !": ["Record!", "¡Récord!"],
 "Actionner le levier": ["Pull the lever", "Accionar la palanca"],
 "Ohé, petit ninja ! Quel plongeon dans le sable... J'ai tout vu depuis mon bateau !": ["Ahoy, little ninja! What a dive into the sand... I saw it all from my boat!", "¡Eh, pequeño ninja! Menuda zambullida en la arena... ¡Lo he visto todo desde mi barco!"],
 "Tu sais, un magnifique trésor est caché sur l'île. Mais mon équipage n'a jamais réussi à l'atteindre...": ["You know, a magnificent treasure is hidden on the island. But my crew never managed to reach it...", "¿Sabes? En la isla hay escondido un magnífico tesoro. Pero mi tripulación nunca ha logrado alcanzarlo..."],
 "Ce trésor est enfoui dans le cœur de l'île principale, la grande île que tu vois là-bas.": ["That treasure is buried in the heart of Main Island, the big island you can see over there.", "Ese tesoro está enterrado en el corazón de la isla principal, la isla grande que ves allí."],
 "Seulement voilà : des monstres redoutables rôdent partout, et ils nous empêchent d'accéder au trésor !": ["But here's the thing: fearsome monsters roam everywhere, and they keep us from the treasure!", "Pero hay un problema: ¡monstruos temibles rondan por todas partes y no nos dejan llegar al tesoro!"],
 "Mais ce n'est pas peine perdue ! Un ninja comme toi peut essayer d'aller sur l'île et de trouver ce trésor.": ["But all is not lost! A ninja like you could try to reach the island and find that treasure.", "¡Pero no todo está perdido! Un ninja como tú puede intentar ir a la isla y encontrar ese tesoro."],
 "Tu vois ce levier, en bas sur la plage ? Active-le : un pont apparaîtra et te mènera jusqu'à la grande île.": ["See that lever down on the beach? Pull it: a bridge will appear and lead you to the big island.", "¿Ves esa palanca, abajo en la playa? Actívala: aparecerá un puente que te llevará a la isla grande."],
 "Bonne chance, petit ninja ! Moi, je retourne à mon bateau.": ["Good luck, little ninja! I'm going back to my boat.", "¡Buena suerte, pequeño ninja! Yo me vuelvo a mi barco."],
 "Le levier est sur la plage, juste au nord de la montagne. Cherche le rond avec un point d'exclamation !": ["The lever is on the beach, just north of the mountain. Look for the circle with an exclamation mark!", "La palanca está en la playa, justo al norte de la montaña. ¡Busca el círculo con un signo de exclamación!"],
 "Te revoilà sur l'île du début ! Actionne le levier, juste à côté, pour retourner à l'île principale.": ["You're back on Starting Island! Pull the lever right next to you to return to Main Island.", "¡Has vuelto a la isla inicial! Acciona la palanca que tienes al lado para volver a la isla principal."],
 "Roulade": ["Roll", "Rodar"],
 "Ennemis": ["Enemies", "Enemigos"],
 "Les ennemis reviennent": ["Enemies come back", "Los enemigos vuelven"],
 "Jouer": ["Play", "Jugar"],
 "Recommencer": ["Restart", "Reiniciar"],
 "Rejouer": ["Play again", "Jugar otra vez"],
 "Musique": ["Music", "Música"],
 "Sons": ["Sounds", "Sonidos"],
 "Activée": ["On", "Activado"],
 "Désactivée": ["Off", "Desactivado"],
 "Active, coupe ou règle chaque capacité, choisis le nombre d'ennemis, puis joue !": ["Turn each ability on or off, set its level, choose how many enemies, then play!", "Activa, desactiva o ajusta cada habilidad, elige cuántos enemigos quieres ¡y a jugar!"],
 "Aimant : aucun": ["Magnet: none", "Imán: ninguno"],
 "Aimant léger": ["Light magnet", "Imán ligero"],
 "Aimant : un peu": ["Magnet: a little", "Imán: un poco"],
 "Aimant normal": ["Normal magnet", "Imán normal"],
 "Aimant : beaucoup": ["Magnet: a lot", "Imán: mucho"],
 "Aimant : énormément": ["Magnet: huge", "Imán: muchísimo"],
 "Désactivée : plus de course rapide.": ["Off: no more sprinting.", "Desactivado: ya no puedes correr rápido."],
 "Désactivée : 5 cœurs, le minimum.": ["Off: 5 hearts, the minimum.", "Desactivado: 5 corazones, el mínimo."],
 "Désactivée : plus de roulade, ni au sol ni en l'air.": ["Off: no more rolling, on the ground or in the air.", "Desactivado: ya no puedes rodar, ni en el suelo ni en el aire."],
 "Désactivée : un seul coup par saut, pas d'enchaînement.": ["Off: only one hit per jump, no chaining.", "Desactivado: un solo golpe por salto, sin encadenar."],
 "Désactivée : vitesse de base.": ["Off: basic speed.", "Desactivado: velocidad básica."],
 "Désactivée : le ninja ne peut plus sauter.": ["Off: the ninja can't jump anymore.", "Desactivado: el ninja ya no puede saltar."],
 "Désactivée : pas de cristaux en plus.": ["Off: no extra crystals.", "Desactivado: sin cristales extra."],
 "Désactivée : plus de course sur les murs.": ["Off: no more wall running.", "Desactivado: ya no puedes correr por las paredes."],
 "Désactivée : les ennemis battus ne reviennent pas. Bats-les tous pour vider le terrain !": ["Off: beaten enemies don't come back. Beat them all to clear the field!", "Desactivado: los enemigos derrotados no vuelven. ¡Derrótalos a todos para vaciar el terreno!"],
 "Activée : les ennemis battus reviennent, il y en a toujours autant.": ["On: beaten enemies come back, so there are always just as many.", "Activado: los enemigos derrotados vuelven, siempre hay los mismos."],
 "En l'air, le viseur jaune montre l'ennemi le plus proche : roulade pour foncer dessus, et enchaîne sans toucher le sol !": ["In the air, the yellow crosshair shows the nearest enemy: roll to dash at it, and chain hits without touching the ground!", "En el aire, la mira amarilla señala al enemigo más cercano: ¡rueda para embestirlo y encadena golpes sin tocar el suelo!"],
 "Choisis jusqu'où va ton saut, du saut simple à la descente mortelle.": ["Choose how far your jump goes, from the single jump to the deadly dive.", "Elige hasta dónde llega tu salto, del salto simple al descenso mortal."],
 "Saute contre un mur et avance pour courir dessus.": ["Jump against a wall and move forward to run on it.", "Salta contra una pared y avanza para correr por ella."],
 "Combien d'ennemis sur le terrain.": ["How many enemies on the field.", "Cuántos enemigos hay en el terreno."],
 "Combien d'ennemis sur le terrain. Les ennemis battus reviennent.": ["How many enemies on the field. Beaten enemies come back.", "Cuántos enemigos hay en el terreno. Los enemigos derrotados vuelven."],
 "Combien d'ennemis sur le terrain. Ils ne reviennent pas : Valider lance une nouvelle vague.": ["How many enemies on the field. They don't come back: Confirm starts a new wave.", "Cuántos enemigos hay en el terreno. No vuelven: Confirmar lanza una nueva oleada."],
 "← → : Un peu (12), Normal (30), Beaucoup (60) ou Énormément (100).": ["← →: A few (12), Normal (30), Lots (60) or Tons (100).", "← →: Pocos (12), Normal (30), Muchos (60) o Muchísimos (100)."],
 "← → : 12, 30, 60 ou 100 ennemis (le terrain est rempli à nouveau).": ["← →: 12, 30, 60 or 100 enemies (the field is filled again).", "← →: 12, 30, 60 o 100 enemigos (el terreno se vuelve a llenar)."],
 "Ferme le menu. Tab, Échap, Y ou + le rouvrent pendant le jeu.": ["Closes the menu. Tab, Esc, Y or + open it again while playing.", "Cierra el menú. Tab, Esc, Y o + lo vuelven a abrir durante el juego."],
 "Repars du départ, avec les mêmes réglages.": ["Go back to the start, with the same settings.", "Vuelve al principio con los mismos ajustes."],
 "Entraînement : ta vie se recharge toute seule.": ["Training: your health refills by itself.", "Entrenamiento: tu vida se recarga sola."],
 "course sur les murs": ["wall running", "correr por las paredes"],
 "Valider (Entrée, Espace, A ou clic) : la réactiver.": ["Confirm (Enter, Space, A or click): turn it back on.", "Confirmar (Intro, Espacio, A o clic): reactivar."],
 "Touche la ligne : la réactiver.": ["Tap the line: turn it back on.", "Toca la línea: reactivar."],
 "Valider : la désactiver.": ["Confirm: turn it off.", "Confirmar: desactivar."],
 "Valider : la désactiver.   ← → : changer le niveau.": ["Confirm: turn it off.   ← →: change the level.", "Confirmar: desactivar.   ← →: cambiar el nivel."],
 "Touche la ligne : la désactiver.": ["Tap the line: turn it off.", "Toca la línea: desactivar."],
 "Touche la ligne : la désactiver.   ← → : changer le niveau.": ["Tap the line: turn it off.   ← →: change the level.", "Toca la línea: desactivar.   ← →: cambiar el nivel."],
 "Valider ou ← → : une seule vague, sans retour.": ["Confirm or ← →: a single wave, no coming back.", "Confirmar o ← →: una sola oleada, sin regreso."],
 "Valider ou ← → : les faire revenir sans fin.": ["Confirm or ← →: make them come back endlessly.", "Confirmar o ← →: que vuelvan sin parar."],
 "Touche la ligne : une seule vague, sans retour.": ["Tap the line: a single wave, no coming back.", "Toca la línea: una sola oleada, sin regreso."],
 "Touche la ligne : les faire revenir sans fin.": ["Tap the line: make them come back endlessly.", "Toca la línea: que vuelvan sin parar."],
 "Croix ou stick : choisir et régler   ·   A : valider   ·   + : jouer   ·   B ou Y : fermer": ["D-pad or stick: choose and adjust   ·   A: confirm   ·   +: play   ·   B or Y: close", "Cruceta o stick: elegir y ajustar   ·   A: confirmar   ·   +: jugar   ·   B o Y: cerrar"],
 "Flèches ou ZQSD : choisir et régler   ·   Entrée ou Espace : valider   ·   Tab ou Échap : fermer": ["Arrows or ZQSD: choose and adjust   ·   Enter or Space: confirm   ·   Tab or Esc: close", "Flechas o ZQSD: elegir y ajustar   ·   Intro o Espacio: confirmar   ·   Tab o Esc: cerrar"],
 "Y ou + : options de l'entraînement": ["Y or +: training options", "Y o +: opciones del entrenamiento"],
 "Tab ou Échap : options de l'entraînement": ["Tab or Esc: training options", "Tab o Esc: opciones del entrenamiento"],
 "Bouton réglages : options de l'entraînement": ["Settings button: training options", "Botón de ajustes: opciones del entrenamiento"],
 "Y ou + : rouvrir le menu de l'entraînement.": ["Y or +: open the training menu again.", "Y o +: volver a abrir el menú del entrenamiento."],
 "Tab ou Échap : rouvrir le menu de l'entraînement.": ["Tab or Esc: open the training menu again.", "Tab o Esc: volver a abrir el menú del entrenamiento."],
 "Bouton réglages : rouvrir le menu de l'entraînement.": ["Settings button: open the training menu again.", "Botón de ajustes: volver a abrir el menú del entrenamiento."],
 "Quatre zones : sauts au nord-ouest, murs au nord-est, labyrinthe au sud-ouest, arène au sud-est.": ["Four areas: jumps to the north-west, walls to the north-east, maze to the south-west, arena to the south-east.", "Cuatro zonas: saltos al noroeste, paredes al noreste, laberinto al suroeste, arena al sureste."],
 "Les ennemis battus ne reviennent pas": ["Beaten enemies don't come back", "Los enemigos derrotados no vuelven"],
 "Y ou +, puis Valider sur « Ennemis » : une nouvelle vague.": ["Y or +, then Confirm on “Enemies”: a new wave.", "Y o +, y luego Confirmar en «Enemigos»: una nueva oleada."],
 "Tab ou Échap, puis Valider sur « Ennemis » : une nouvelle vague.": ["Tab or Esc, then Confirm on “Enemies”: a new wave.", "Tab o Esc, y luego Confirmar en «Enemigos»: una nueva oleada."],
 "Ouvre les réglages, puis touche « Ennemis » : une nouvelle vague.": ["Open the settings, then tap “Enemies”: a new wave.", "Abre los ajustes y toca «Enemigos»: una nueva oleada."],
 "L'entraînement": ["Training", "El entrenamiento"],
 "Règle tes capacités et entraîne-toi": ["Set your abilities and train", "Ajusta tus habilidades y entrena"],
 "Parcours de sauts": ["Jump course", "Circuito de saltos"],
 "Saute de bloc en bloc": ["Hop from block to block", "Salta de bloque en bloque"],
 "Murs d'escalade": ["Climbing walls", "Muros de escalada"],
 "Grimpe et cours sur les murs": ["Climb and run on the walls", "Trepa y corre por las paredes"],
 "Le labyrinthe": ["The maze", "El laberinto"],
 "Trouve la sortie": ["Find the way out", "Encuentra la salida"],
 "L'arène": ["The arena", "La arena"],
 "Bats tous les ennemis": ["Beat all the enemies", "Derrota a todos los enemigos"],
 "Le belvédère": ["The lookout", "El mirador"],
 "Monte tout en haut": ["Climb to the very top", "Sube hasta lo más alto"],
 "Trois terres, une porte, un trésor": ["Three lands, one gate, one treasure", "Tres tierras, una puerta, un tesoro"],
 "La montagne enneigée": ["The snowy mountain", "La montaña nevada"],
 "Des parois trop hautes pour un simple saut": ["Cliffs too high for a single jump", "Paredes demasiado altas para un simple salto"],
 "La plaine": ["The plains", "La llanura"],
 "Champs dorés et grand vent": ["Golden fields and strong winds", "Campos dorados y mucho viento"],
 "La forêt": ["The forest", "El bosque"],
 "Les sapins y chuchotent": ["Where the fir trees whisper", "Donde susurran los abetos"],
 "La grande porte": ["The great gate", "La gran puerta"],
 "Le cœur de l'île": ["The heart of the island", "El corazón de la isla"],
 "L'île de la plaine": ["Plains Island", "La isla de la llanura"],
 "Au pays du vieux moulin": ["Land of the old windmill", "La tierra del viejo molino"],
 "Le vieux moulin": ["The old windmill", "El viejo molino"],
 "Trois étages, trois énigmes": ["Three floors, three puzzles", "Tres pisos, tres enigmas"],
 "L'île de la forêt": ["Forest Island", "La isla del bosque"],
 "Le refuge des anciens ninjas": ["Refuge of the ancient ninjas", "El refugio de los antiguos ninjas"],
 "L'île de la montagne": ["Mountain Island", "La isla de la montaña"],
 "Tout là-haut, un secret attend": ["High above, a secret awaits", "Allá en lo alto espera un secreto"],
 "Le flanc du levant": ["The eastern slope", "La ladera del este"],
 "Roche brune : on grimpe. Glace bleue : on glisse !": ["Brown rock: you climb. Blue ice: you slip!", "Roca marrón: se trepa. Hielo azul: ¡se resbala!"],
 "Le balcon des cristaux": ["The crystal balcony", "El balcón de los cristales"],
 "Ils dorment depuis mille hivers": ["Asleep for a thousand winters", "Duermen desde hace mil inviernos"],
 "La pente des vents": ["The windy slope", "La cuesta de los vientos"],
 "Tiens bon !": ["Hold on tight!", "¡Aguanta!"],
 "Le grand gouffre": ["The great chasm", "El gran abismo"],
 "Ne regarde pas en bas": ["Don't look down", "No mires abajo"],
 "Le cercle des gardiens": ["The circle of guardians", "El círculo de los guardianes"],
 "Ils veillent sur le sommet": ["They watch over the summit", "Velan por la cima"],
 "Le sommet": ["The summit", "La cima"],
 "Le toit du monde": ["The roof of the world", "El techo del mundo"],
 "Le royaume du grand château": ["Kingdom of the great castle", "El reino del gran castillo"],
 "La plage du port": ["Harbour beach", "La playa del puerto"],
 "Là où le capitaine jette l'ancre": ["Where the captain drops anchor", "Donde el capitán echa el ancla"],
 "La forêt du royaume": ["The kingdom's forest", "El bosque del reino"],
 "Le chemin mène aux remparts": ["The path leads to the ramparts", "El camino lleva a las murallas"],
 "Les remparts": ["The ramparts", "Las murallas"],
 "La grande porte du royaume": ["The kingdom's great gate", "La gran puerta del reino"],
 "Le château du roi": ["The king's castle", "El castillo del rey"],
 "Cinq étages, et le roi tout en haut": ["Five floors, and the king at the top", "Cinco pisos, y el rey en lo más alto"],
 "Cinq étages de couloirs et de salles": ["Five floors of corridors and rooms", "Cinco pisos de pasillos y salas"],
 "La place du marché": ["The market square", "La plaza del mercado"],
 "Le cœur du village": ["The heart of the village", "El corazón del pueblo"],
 "Le village du château": ["The castle village", "El pueblo del castillo"],
 "Derrière les remparts du royaume": ["Behind the kingdom's ramparts", "Tras las murallas del reino"],
 "Étage 1": ["Floor 1", "Piso 1"],
 "Étage 2": ["Floor 2", "Piso 2"],
 "Étage 3": ["Floor 3", "Piso 3"],
 "Étage 4": ["Floor 4", "Piso 4"],
 "Étage 5": ["Floor 5", "Piso 5"],
 "L'entrée du château": ["The castle entrance", "La entrada del castillo"],
 "La bibliothèque du roi": ["The king's library", "La biblioteca del rey"],
 "L'armurerie": ["The armoury", "La armería"],
 "La salle du trône": ["The throne room", "La sala del trono"],
 "Le sommet du donjon": ["The top of the keep", "Lo alto del torreón"],
 "Le trésor du donjon": ["The keep's treasure", "El tesoro del torreón"],
 "Les meules": ["The millstones", "Las muelas"],
 "La réserve": ["The storeroom", "El almacén"],
 "Les ailes": ["The sails", "Las aspas"],
 "Les engrenages": ["The gears", "Los engranajes"],
 "Ah, mon ami ninja ! Les quatre piliers clairs du village brillent pour toi.": ["Ah, my ninja friend! The village's four light pillars shine for you.", "¡Ah, mi amigo ninja! Los cuatro pilares claros del pueblo brillan para ti."],
 "Alors, cette montagne ? Reprends des forces près des feux de camp, et vise le sommet : on raconte qu'un secret y est caché !": ["So, how's that mountain? Rest by the campfires and aim for the summit: they say a secret is hidden there!", "¿Qué tal esa montaña? Recupera fuerzas junto a las hogueras y apunta a la cima: ¡cuentan que allí se esconde un secreto!"],
 "Alors, la plaine ou la forêt ? C'est toi qui choisis ! Si tu es perdu, viens me voir : je reste sur cette plage.": ["So, the plains or the forest? It's up to you! If you get lost, come and see me: I'll be on this beach.", "Entonces, ¿la llanura o el bosque? ¡Tú eliges! Si te pierdes, ven a verme: me quedo en esta playa."],
 "Attention à la poutre rouge : saute par-dessus quand elle passe !": ["Watch out for the red beam: jump over it as it passes!", "¡Cuidado con la viga roja: salta por encima cuando pase!"],
 "Au nord, la montagne enneigée. Ses parois sont trop hautes pour toi... et sa porte est fermée à clé !": ["To the north, the snowy mountain. Its cliffs are too high for you... and its door is locked!", "Al norte, la montaña nevada. Sus paredes son demasiado altas para ti... ¡y su puerta está cerrada con llave!"],
 "Bienvenue au royaume ! Le château du roi se dresse tout au centre du village : tu ne peux pas le rater.": ["Welcome to the kingdom! The king's castle stands right in the middle of the village: you can't miss it.", "¡Te damos la bienvenida al reino! El castillo del rey se alza en pleno centro del pueblo: no tiene pérdida."],
 "Bienvenue au royaume ! Le village est derrière ces remparts, et le château du roi se dresse tout au centre.": ["Welcome to the kingdom! The village is behind these ramparts, and the king's castle stands right in the middle.", "¡Te damos la bienvenida al reino! El pueblo está tras estas murallas y el castillo del rey se alza en el centro."],
 "Bon... d'accord.": ["Well... all right.", "Bueno... de acuerdo."],
 "C'est une carte ! Mais que peut-elle bien montrer ? Le capitaine saura sûrement la lire...": ["It's a map! But what could it show? The captain will surely know how to read it...", "¡Es un mapa! Pero ¿qué mostrará? Seguro que el capitán sabe leerlo..."],
 "Ce gouffre est trop large pour sauter. Bondis contre la roche brune, et cours sur le mur jusqu'à l'autre bord !": ["This chasm is too wide to jump. Leap against the brown rock and run along the wall to the other side!", "Este abismo es demasiado ancho para saltarlo. ¡Salta contra la roca marrón y corre por la pared hasta el otro lado!"],
 "Ce n'est pas la suite de l'histoire... Reprends depuis le début !": ["That's not what comes next in the story... Start again from the beginning!", "Así no sigue la historia... ¡Empieza desde el principio!"],
 "Ces plateformes sont enfoncées dans le sol... Un mécanisme doit les faire monter. Et si on allait voir du côté du vieux moulin ?": ["These platforms are sunk into the ground... Some mechanism must raise them. How about a look around the old windmill?", "Estas plataformas están hundidas en el suelo... Algún mecanismo debe de subirlas. ¿Y si echamos un vistazo por el viejo molino?"],
 "Cette crevasse est large : prends de l'élan en courant (clic droit ou Maj), puis fais un double saut !": ["This crevasse is wide: get a running start (right click or Shift), then double jump!", "Esta grieta es ancha: coge impulso corriendo (clic derecho o Mayús) y haz un doble salto."],
 "Cette crevasse est large : prends de l'élan en courant (garde le bouton roulade enfoncé), puis fais un double saut !": ["This crevasse is wide: get a running start (hold the roll button), then double jump!", "Esta grieta es ancha: coge impulso corriendo (mantén pulsado el botón de rodar) y haz un doble salto."],
 "Chacun mène à une épreuve, sur une petite île. Mais mes bâtisseurs n'ont pas encore fini : reviens bientôt !": ["Each one leads to a trial, on a small island. But my builders haven't finished yet: come back soon!", "Cada uno lleva a una prueba, en una pequeña isla. Pero mis constructores aún no han terminado: ¡vuelve pronto!"],
 "Choisir la farine": ["Choose the flour", "Elegir la harina"],
 "Choisir la meule": ["Choose the millstone", "Elegir la muela"],
 "Choisir le blé": ["Choose the wheat", "Elegir el trigo"],
 "Choisir le pain": ["Choose the bread", "Elegir el pan"],
 "Derrière cette grande forêt se cache un immense village... et en son cœur, le château du roi.": ["Behind this great forest hides a huge village... and at its heart, the king's castle.", "Tras este gran bosque se esconde un pueblo inmenso... y en su corazón, el castillo del rey."],
 "Entrer dans le château": ["Enter the castle", "Entrar en el castillo"],
 "Entrer dans le moulin": ["Enter the windmill", "Entrar en el molino"],
 "Et ce n'est pas tout : avec les cristaux des ennemis vaincus, tu peux maintenant améliorer tes techniques.": ["And that's not all: with the crystals from beaten enemies, you can now upgrade your techniques.", "Y eso no es todo: con los cristales de los enemigos derrotados, ahora puedes mejorar tus técnicas."],
 "Et cette croix rouge, tout au bout ? C'est là que dort le trésor : dans le monde 2, de l'autre côté de la mer !": ["And that red cross, at the very end? That's where the treasure sleeps: in world 2, across the sea!", "¿Y esa cruz roja, al final del todo? Ahí duerme el tesoro: ¡en el mundo 2, al otro lado del mar!"],
 "Et depuis quelque temps, les gardes de l'intérieur sont ensorcelés : ils attaquent tout le monde !": ["And lately the guards inside have been bewitched: they attack everyone!", "Y desde hace un tiempo, los guardias del interior están hechizados: ¡atacan a todo el mundo!"],
 "Et qu'est-ce que tu tiens là ? Fais voir... Mille sabords ! C'est une carte au trésor, une vraie !": ["And what's that you're holding? Let me see... Shiver me timbers! It's a treasure map, a real one!", "¿Y qué tienes ahí? A ver... ¡Rayos y centellas! ¡Es un mapa del tesoro, uno de verdad!"],
 "Examiner la porte": ["Examine the gate", "Examinar la puerta"],
 "Gardes ! Levez la herse !": ["Guards! Raise the portcullis!", "¡Guardias! ¡Levantad el rastrillo!"],
 "Grâce à la course murale, vous pouvez grimper jusqu'à cette porte. En route !": ["Thanks to wall running, you can climb up to that door. Let's go!", "Gracias a la carrera mural, puedes trepar hasta esa puerta. ¡En marcha!"],
 "Halte ! Qui va là ?": ["Halt! Who goes there?", "¡Alto! ¿Quién va?"],
 "Halte, jeune ninja ! Tu veux voir le roi ? Il reçoit au 4e étage du château, dans la salle du trône.": ["Halt, young ninja! You want to see the king? He receives visitors on the 4th floor of the castle, in the throne room.", "¡Alto, joven ninja! ¿Quieres ver al rey? Recibe en el piso 4 del castillo, en la sala del trono."],
 "Il te faut encore la clé de la plaine, à l'ouest !": ["You still need the key from the plains, to the west!", "¡Aún te falta la llave de la llanura, al oeste!"],
 "Il te faut encore le pouvoir de la forêt, à l'est !": ["You still need the forest's power, to the east!", "¡Aún te falta el poder del bosque, al este!"],
 "Je connais cette île par cœur : j'en ai fait cent fois le tour. Tu veux que je sois ton guide ?": ["I know this island by heart: I've been around it a hundred times. Want me to be your guide?", "Conozco esta isla de memoria: le he dado la vuelta cien veces. ¿Quieres que sea tu guía?"],
 "Je suis né aux champs, bercé par le vent. La pierre m'a écrasé. Dans un sac, j'ai dormi. Et le four m'a réveillé, tout doré. Choisis les quatre objets dans l'ordre de mon histoire.": ["I was born in the fields, rocked by the wind. The stone crushed me. In a sack, I slept. And the oven woke me, all golden. Choose the four objects in the order of my story.", "Nací en el campo, mecido por el viento. La piedra me aplastó. En un saco dormí. Y el horno me despertó, bien dorado. Elige los cuatro objetos en el orden de mi historia."],
 "Je te donne ma permission : les piliers clairs s'éveilleront pour toi. Bonne chance, ninja !": ["I grant you my permission: the light pillars will awaken for you. Good luck, ninja!", "Te doy mi permiso: los pilares claros despertarán para ti. ¡Buena suerte, ninja!"],
 "L'île principale, la plaine, la forêt, la montagne... Tout ça, ce n'est que le monde 1 ! Il en reste tant à découvrir...": ["Main Island, the plains, the forest, the mountain... All that is only world 1! There's so much left to discover...", "La isla principal, la llanura, el bosque, la montaña... ¡Todo eso es solo el mundo 1! Queda tanto por descubrir..."],
 "La carte au trésor nous attend ! Mon bateau est prêt pour le monde 2. Alors, moussaillon, on lève l'ancre ?": ["The treasure map awaits! My boat is ready for world 2. So, matey, shall we weigh anchor?", "¡El mapa del tesoro nos espera! Mi barco está listo para el mundo 2. Entonces, grumete, ¿levamos anclas?"],
 "La course murale ! Tu peux grimper partout, maintenant. Il te manque la clé, sur l'île de la plaine, à l'ouest.": ["Wall running! Now you can climb anywhere. You're missing the key, on Plains Island, to the west.", "¡La carrera mural! Ahora puedes trepar por todas partes. Te falta la llave, en la isla de la llanura, al oeste."],
 "La croix de ta carte mène encore plus loin. Mais seul le roi peut nous ouvrir la route : il faudra lui demander sa permission !": ["The cross on your map leads even further. But only the king can open the way for us: you'll have to ask his permission!", "La cruz de tu mapa lleva aún más lejos. Pero solo el rey puede abrirnos el camino: ¡habrá que pedirle permiso!"],
 "La dernière paroi est derrière ces rochers, au nord. Méfie-toi des stalactites... et du vent !": ["The last cliff is behind these rocks, to the north. Beware of the stalactites... and the wind!", "La última pared está tras estas rocas, al norte. Cuidado con las estalactitas... ¡y con el viento!"],
 "La ferme est au nord-est, avec le moulin. Le meilleur pain du royaume, c'est là-bas !": ["The farm is to the north-east, with the windmill. That's where the best bread in the kingdom is!", "La granja está al noreste, con el molino. ¡Allí está el mejor pan del reino!"],
 "La glace bleue est trop lisse pour y courir... Cherche de la roche brune !": ["Blue ice is too slippery to run on... Look for brown rock!", "El hielo azul es demasiado liso para correr por él... ¡Busca roca marrón!"],
 "La grande meule est arrêtée : trois engrenages sont tombés dans la salle.": ["The great millstone has stopped: three gears have fallen in the room.", "La gran muela está parada: tres engranajes han caído en la sala."],
 "La grande porte est scellée. Une croix est gravée dans le bois, comme sur une carte au trésor...": ["The great gate is sealed. A cross is carved into the wood, like on a treasure map...", "La gran puerta está sellada. Hay una cruz grabada en la madera, como en un mapa del tesoro..."],
 "La herse bloque l'escalier. Trois dalles rouges la commandent...": ["The portcullis blocks the stairs. Three red slabs control it...", "El rastrillo bloquea la escalera. Tres losas rojas lo controlan..."],
 "La herse est levée : prends l'escalier !": ["The portcullis is up: take the stairs!", "El rastrillo está levantado: ¡sube por la escalera!"],
 "La lumière de la grotte mène à l'île de la montagne.": ["The light in the cave leads to Mountain Island.", "La luz de la cueva lleva a la isla de la montaña."],
 "La montagne est bien trop haute pour un simple saut... Apprends le double saut dans l'écran des améliorations (Tab, ou Y à la manette) !": ["The mountain is far too high for a single jump... Learn the double jump on the upgrades screen (Tab, or Y on a controller)!", "La montaña es demasiado alta para un simple salto... ¡Aprende el doble salto en la pantalla de mejoras (Tab, o Y con el mando)!"],
 "La montagne est bien trop haute pour un simple saut... Apprends le double saut dans l'écran des améliorations (le bouton cristal, en haut à droite) !": ["The mountain is far too high for a single jump... Learn the double jump on the upgrades screen (the crystal button, top right)!", "La montaña es demasiado alta para un simple salto... ¡Aprende el doble salto en la pantalla de mejoras (el botón del cristal, arriba a la derecha)!"],
 "La porte est fermée. Il faut une clé pour l'ouvrir. Elle se trouve peut-être sur l'île de la plaine...": ["The door is locked. You need a key to open it. Maybe it's on Plains Island...", "La puerta está cerrada. Hace falta una llave para abrirla. Quizá esté en la isla de la llanura..."],
 "La roche brune s'escalade, la glace bleue glisse ! Grimper fatigue : surveille ta jauge verte.": ["You can climb brown rock, but blue ice is slippery! Climbing is tiring: watch your green gauge.", "La roca marrón se escala, ¡el hielo azul resbala! Trepar cansa: vigila tu medidor verde."],
 "Trouve le chemin du sommet, et repose-toi près des feux de camp.": ["Find the way to the summit, and rest by the campfires.", "Encuentra el camino a la cima y descansa junto a las hogueras."],
 "Le capitaine t'attend sur la plage, au sud : parle-lui pour ouvrir la carte des mondes !": ["The captain is waiting for you on the beach, to the south: talk to him to open the world map!", "El capitán te espera en la playa, al sur: ¡habla con él para abrir el mapa de los mundos!"],
 "À côté de lui, la lumière fait apparaître un pont vers l'île du début.": ["Next to him, the light makes a bridge to Starting Island appear.", "A su lado, la luz hace aparecer un puente hacia la isla inicial."],
 "Le capitaine t'attend sur la plage, au sud : parle-lui quand tu es prêt à partir pour le monde 2 !": ["The captain is waiting for you on the beach, to the south: talk to him when you're ready to leave for world 2!", "El capitán te espera en la playa, al sur: ¡habla con él cuando quieras partir hacia el mundo 2!"],
 "À côté de lui, une lumière s'est allumée : son pont te ramène à l'île du début.": ["Next to him, a light has appeared: its bridge takes you back to Starting Island.", "A su lado se ha encendido una luz: su puente te lleva de vuelta a la isla inicial."],
 "Le chemin du retour s'est élevé dans les airs ! Impossible de l'atteindre en sautant...": ["The way back has risen into the air! You can't reach it by jumping...", "¡El camino de vuelta se ha elevado por los aires! Es imposible alcanzarlo saltando..."],
 "Le clocher, à l'ouest, sonne à chaque heure. Enfin... quand le sonneur ne dort pas !": ["The bell tower, to the west, rings every hour. Well... when the bell ringer isn't asleep!", "El campanario, al oeste, suena cada hora. Bueno... ¡cuando el campanero no duerme!"],
 "Le coffre est vide : tu as déjà pris le trésor du donjon.": ["The chest is empty: you already took the keep's treasure.", "El cofre está vacío: ya te llevaste el tesoro del torreón."],
 "Le garde": ["The guard", "El guardia"],
 "Le grand gouffre. Les blocs de glace vont et viennent : attends le bon moment pour sauter.": ["The great chasm. The ice blocks move back and forth: wait for the right moment to jump.", "El gran abismo. Los bloques de hielo van y vienen: espera el momento justo para saltar."],
 "Le levier est tiré : redescends et rejoins la tour d'acier.": ["The lever is pulled: go back down and head for the steel tower.", "La palanca está accionada: vuelve a bajar y ve a la torre de acero."],
 "Le marché est sur la grande place, au bout de la rue principale. On y trouve de tout !": ["The market is on the main square, at the end of the main street. You can find everything there!", "El mercado está en la plaza mayor, al final de la calle principal. ¡Allí hay de todo!"],
 "Le parchemin s'est changé en lumière, et elle est entrée en toi. Tu maîtrises la course murale !": ["The scroll turned into light, and it entered you. You have mastered wall running!", "El pergamino se convirtió en luz y entró en ti. ¡Dominas la carrera mural!"],
 "Le roi ne reçoit pas n'importe qui... On dit qu'un garde, à l'entrée du château, donne un plan aux visiteurs.": ["The king doesn't see just anyone... They say a guard at the castle entrance gives visitors a map.", "El rey no recibe a cualquiera... Dicen que un guardia, a la entrada del castillo, da un plano a los visitantes."],
 "Le roi reçoit au 4e étage. À chaque étage, la flèche jaune du plan montre l'escalier qui monte.": ["The king receives visitors on the 4th floor. On each floor, the map's yellow arrow shows the stairs going up.", "El rey recibe en el piso 4. En cada piso, la flecha amarilla del plano señala la escalera que sube."],
 "Attention : les gardes du château sont ensorcelés !": ["Beware: the castle guards are bewitched!", "Atención: ¡los guardias del castillo están hechizados!"],
 "Le roi t'attend dans la salle du trône !": ["The king is waiting for you in the throne room!", "¡El rey te espera en la sala del trono!"],
 "Le roi": ["The king", "El rey"],
 "Le trésor du donjon ! Tu gagnes 40 cristaux pour améliorer tes techniques.": ["The keep's treasure! You get 40 crystals to upgrade your techniques.", "¡El tesoro del torreón! Ganas 40 cristales para mejorar tus técnicas."],
 "Le trésor du donjon est caché à cet étage": ["The keep's treasure is hidden on this floor", "El tesoro del torreón está escondido en este piso"],
 "Le village et le château sont au nord, derrière la forêt. Mais si tu veux voyager, je t'ouvre la carte des mondes !": ["The village and the castle are to the north, behind the forest. But if you want to travel, I'll open the world map for you!", "El pueblo y el castillo están al norte, tras el bosque. Pero si quieres viajar, ¡te abro el mapa de los mundos!"],
 "Les cristaux se rendorment... Il faut commencer par le plus petit !": ["The crystals fall back asleep... You must start with the smallest one!", "Los cristales vuelven a dormirse... ¡Hay que empezar por el más pequeño!"],
 "Les plateformes sont levées : rejoins la colline et saute jusqu'au sommet de la tour d'acier !": ["The platforms are up: go to the hill and jump to the top of the steel tower!", "Las plataformas están levantadas: ¡ve a la colina y salta hasta lo alto de la torre de acero!"],
 "Lire le pilier": ["Read the pillar", "Leer el pilar"],
 "Mais attention : le château est un vrai labyrinthe. Cinq étages de longs couloirs et de salles...": ["But beware: the castle is a real maze. Five floors of long corridors and rooms...", "Pero cuidado: el castillo es un auténtico laberinto. Cinco pisos de largos pasillos y salas..."],
 "Mais cette porte est perchée très haut... Il faudra d'abord apprendre à courir sur les murs.": ["But that door is very high up... First you'll have to learn to run on walls.", "Pero esa puerta está muy alta... Primero habrá que aprender a correr por las paredes."],
 "Mon bateau est prêt. Dis-moi oui, et on part tout de suite ! Alors, moussaillon, on lève l'ancre ?": ["My boat is ready. Say yes, and we leave right away! So, matey, shall we weigh anchor?", "Mi barco está listo. ¡Dime que sí y zarpamos ahora mismo! Entonces, grumete, ¿levamos anclas?"],
 "Monter à l'étage": ["Go upstairs", "Subir al piso de arriba"],
 "Méfie-toi de la forêt, ninja : des créatures étranges y rôdent depuis quelque temps.": ["Beware of the forest, ninja: strange creatures have been roaming there lately.", "Cuidado con el bosque, ninja: desde hace un tiempo rondan por allí criaturas extrañas."],
 "Ohé, petit ninja ! J'ai suivi ton pont de lumière avec mon bateau. Quelle traversée !": ["Ahoy, little ninja! I followed your bridge of light with my boat. What a crossing!", "¡Eh, pequeño ninja! He seguido tu puente de luz con mi barco. ¡Menuda travesía!"],
 "Ohé, petit ninja ! La lumière du sommet t'a déposé juste à côté de mon bateau. Tu es monté tout là-haut ?!": ["Ahoy, little ninja! The light from the summit dropped you right next to my boat. You climbed all the way up there?!", "¡Eh, pequeño ninja! La luz de la cima te ha dejado justo al lado de mi barco. ¡¿Has subido hasta allí arriba?!"],
 "On raconte qu'un pouvoir ancien repose dans un temple, tout au fond de la forêt, vers l'est...": ["They say an ancient power rests in a temple, deep in the forest, to the east...", "Cuentan que un antiguo poder reposa en un templo, al fondo del bosque, hacia el este..."],
 "Oui, avec plaisir !": ["Yes, gladly!", "¡Sí, con mucho gusto!"],
 "Oui, en route !": ["Yes, let's go!", "¡Sí, en marcha!"],
 "Ouvrir la carte des mondes": ["Open the world map", "Abrir el mapa de los mundos"],
 "Ouvrir la porte": ["Open the door", "Abrir la puerta"],
 "Ouvrir le coffre": ["Open the chest", "Abrir el cofre"],
 "Parfait ! Au centre de l'île se dresse la grande porte. On dit que le trésor dort juste derrière !": ["Perfect! In the middle of the island stands the great gate. They say the treasure sleeps right behind it!", "¡Perfecto! En el centro de la isla se alza la gran puerta. ¡Dicen que el tesoro duerme justo detrás!"],
 "Parler au roi": ["Talk to the king", "Hablar con el rey"],
 "Pas de souci, moussaillon ! Prends ton temps. Quand tu seras prêt, reviens me parler : je t'attends ici, sur la plage.": ["No worries, matey! Take your time. When you're ready, come back and talk to me: I'll be here, on the beach.", "¡No pasa nada, grumete! Tómate tu tiempo. Cuando quieras, vuelve a hablar conmigo: te espero aquí, en la playa."],
 "Pas encore...": ["Not yet...", "Todavía no..."],
 "Pilier sombre": ["Dark pillar", "Pilar oscuro"],
 "Plus loin, la pente des vents. Quand la neige file de côté, une rafale arrive : éloigne-toi du vide !": ["Further on, the windy slope. When the snow blows sideways, a gust is coming: get away from the edge!", "Más adelante, la cuesta de los vientos. Cuando la nieve vuela de lado, llega una ráfaga: ¡aléjate del vacío!"],
 "Poser l'engrenage": ["Place the gear", "Colocar el engranaje"],
 "Pousse une caisse sur chaque dalle rouge : la dalle devient verte. Place-toi derrière la caisse, du côté opposé à la dalle. Coincé ? Le petit levier, près de la porte, remet les caisses en place.": ["Push a crate onto each red slab: the slab turns green. Stand behind the crate, on the side opposite the slab. Stuck? The small lever near the door puts the crates back.", "Empuja una caja sobre cada losa roja: la losa se vuelve verde. Ponte detrás de la caja, en el lado opuesto a la losa. ¿Te has atascado? La pequeña palanca, junto a la puerta, devuelve las cajas a su sitio."],
 "Pousse une caisse sur chaque dalle rouge, et la herse se lèvera !": ["Push a crate onto each red slab, and the portcullis will rise!", "Empuja una caja sobre cada losa roja ¡y el rastrillo se levantará!"],
 "Pousser la caisse": ["Push the crate", "Empujar la caja"],
 "Prêt à reprendre la mer ? Je t'ouvre la carte des mondes, et tu choisis où l'on va !": ["Ready to set sail again? I'll open the world map, and you choose where we go!", "¿Volvemos al mar? Te abro el mapa de los mundos ¡y tú eliges adónde vamos!"],
 "Quand les trois gardiens regarderont le sommet, la voie s'ouvrira. Attention : tourner un gardien fait aussi tourner le suivant !": ["When the three guardians face the summit, the way will open. Beware: turning one guardian also turns the next one!", "Cuando los tres guardianes miren a la cima, se abrirá el camino. Atención: ¡al girar un guardián también gira el siguiente!"],
 "Quatre cristaux dorment sur ce balcon. Réveille-les du plus petit au plus grand, et la glace fondra.": ["Four crystals sleep on this balcony. Wake them from smallest to largest, and the ice will melt.", "Cuatro cristales duermen en este balcón. Despiértalos del más pequeño al más grande y el hielo se derretirá."],
 "Quatre objets racontent l'histoire du pain. Choisis-les dans l'ordre, du champ jusqu'au four.": ["Four objects tell the story of bread. Choose them in order, from the field to the oven.", "Cuatro objetos cuentan la historia del pan. Elígelos en orden, del campo al horno."],
 "Quatre piliers clairs mènent aux épreuves du royaume, sur quatre petites îles. Quatre piliers foncés dorment... et personne ne sait pourquoi.": ["Four light pillars lead to the kingdom's trials, on four small islands. Four dark pillars sleep... and nobody knows why.", "Cuatro pilares claros llevan a las pruebas del reino, en cuatro pequeñas islas. Cuatro pilares oscuros duermen... y nadie sabe por qué."],
 "Ramasse-les un par un, et pose chacun sur le support de sa couleur : bleu, jaune, rouge.": ["Pick them up one by one, and place each on the stand of its colour: blue, yellow, red.", "Recógelos uno a uno y coloca cada uno en el soporte de su color: azul, amarillo, rojo."],
 "Regarder le coffre": ["Look at the chest", "Mirar el cofre"],
 "Remettre les caisses en place": ["Put the crates back", "Devolver las cajas a su sitio"],
 "Rester ici": ["Stay here", "Quedarse aquí"],
 "Roche brune : tes pieds accrochent. Glace bleue : ils glissent. Grimper fatigue : souffle un peu sur les corniches.": ["Brown rock: your feet grip. Blue ice: they slip. Climbing is tiring: catch your breath on the ledges.", "Roca marrón: tus pies se agarran. Hielo azul: resbalan. Trepar cansa: recupera el aliento en las cornisas."],
 "Réveiller le cristal": ["Wake the crystal", "Despertar el cristal"],
 "Saute contre une paroi et avance pour courir sur le mur !": ["Jump against a wall and move forward to run on it!", "¡Salta contra una pared y avanza para correr por ella!"],
 "Sentier du sommet. Suis la neige tassée vers l'ouest, puis monte la grande pente... et gare aux boules de neige !": ["Summit trail. Follow the packed snow west, then climb the big slope... and mind the snowballs!", "Sendero de la cima. Sigue la nieve pisada hacia el oeste y sube la gran cuesta... ¡y cuidado con las bolas de nieve!"],
 "Sortir du château": ["Leave the castle", "Salir del castillo"],
 "Sortir du moulin": ["Leave the windmill", "Salir del molino"],
 "Suis le chemin à travers la forêt, vers le nord : le village et le château du roi t'attendent.": ["Follow the path through the forest, to the north: the village and the king's castle await you.", "Sigue el camino a través del bosque, hacia el norte: el pueblo y el castillo del rey te esperan."],
 "Le capitaine reste au port : parle-lui pour changer de monde.": ["The captain stays at the harbour: talk to him to change worlds.", "El capitán se queda en el puerto: habla con él para cambiar de mundo."],
 "Suis le chemin à travers la forêt. Moi, je garde le bateau : reviens me voir pour changer d'île ou de monde.": ["Follow the path through the forest. I'll look after the boat: come back to me to change island or world.", "Sigue el camino a través del bosque. Yo cuido del barco: vuelve a verme para cambiar de isla o de mundo."],
 "Suis les chemins de sable ! À l'ouest la plaine et sa clé, à l'est la forêt et son pouvoir. Touche la lumière tout au bout.": ["Follow the sandy paths! To the west, the plains and their key; to the east, the forest and its power. Touch the light at the very end.", "¡Sigue los caminos de arena! Al oeste, la llanura y su llave; al este, el bosque y su poder. Toca la luz al final del todo."],
 "Suis les chemins de sable : la plaine est à l'ouest, la forêt à l'est. Touche la lumière tout au bout !": ["Follow the sandy paths: the plains are to the west, the forest to the east. Touch the light at the very end!", "Sigue los caminos de arena: la llanura está al oeste y el bosque al este. ¡Toca la luz al final del todo!"],
 "Pour aller plus vite, cours : garde le clic droit enfoncé, ou L / ZL à la manette.": ["To go faster, sprint: hold right click, or L / ZL on a controller.", "Para ir más rápido, corre: mantén pulsado el clic derecho, o L / ZL con el mando."],
 "Pour aller plus vite, cours : garde le bouton roulade enfoncé.": ["To go faster, sprint: hold the roll button.", "Para ir más rápido, corre: mantén pulsado el botón de rodar."],
 "Suis les chemins de sable vers l'est, jusqu'au temple.": ["Follow the sandy paths east, to the temple.", "Sigue los caminos de arena hacia el este, hasta el templo."],
 "Terre ! Et voilà l'île médiévale, moussaillon. Quelle traversée !": ["Land ho! Here is Medieval Island, matey. What a crossing!", "¡Tierra a la vista! Aquí está la isla medieval, grumete. ¡Menuda travesía!"],
 "Tes pieds dérapent : cette tour est en acier ! Impossible de l'escalader.": ["Your feet slip: this tower is made of steel! You can't climb it.", "Tus pies resbalan: ¡esta torre es de acero! Es imposible escalarla."],
 "Tiens, prends ce plan. À chaque étage, une flèche jaune te montrera l'escalier qui monte.": ["Here, take this map. On each floor, a yellow arrow will show you the stairs going up.", "Toma, coge este plano. En cada piso, una flecha amarilla te señalará la escalera que sube."],
 "Tire le levier, derrière la herse !": ["Pull the lever, behind the portcullis!", "¡Tira de la palanca, detrás del rastrillo!"],
 "Tire le levier, et les piliers de glace sortiront du sol. Mais pas pour longtemps : cours !": ["Pull the lever, and the ice pillars will rise from the ground. But not for long: run!", "Tira de la palanca y los pilares de hielo saldrán del suelo. Pero no por mucho tiempo: ¡corre!"],
 "Tirer le levier": ["Pull the lever", "Tirar de la palanca"],
 "Ton objectif est toujours écrit en haut de l'écran, et les flèches jaunes montrent où aller.": ["Your goal is always shown at the top of the screen, and the yellow arrows show where to go.", "Tu objetivo siempre aparece arriba en la pantalla, y las flechas amarillas indican adónde ir."],
 "Tourner le gardien": ["Turn the guardian", "Girar el guardián"],
 "Trois engrenages sont tombés : un bleu, un jaune et un rouge. Ramène chacun sur le support de sa couleur, autour de la meule. Le rouge est gardé par deux scies !": ["Three gears have fallen: a blue one, a yellow one and a red one. Bring each back to the stand of its colour, around the millstone. The red one is guarded by two saws!", "Han caído tres engranajes: uno azul, uno amarillo y uno rojo. Lleva cada uno al soporte de su color, alrededor de la muela. ¡El rojo lo protegen dos sierras!"],
 "Trouve l'escalier qui monte : la flèche jaune le montre": ["Find the stairs going up: the yellow arrow shows them", "Encuentra la escalera que sube: la flecha amarilla la señala"],
 "Tu as déjà la clé de cette île. La lumière de l'est te ramène à l'île principale.": ["You already have this island's key. The light in the east takes you back to Main Island.", "Ya tienes la llave de esta isla. La luz del este te lleva de vuelta a la isla principal."],
 "Tu as la clé et la course murale ! Grimpe la falaise au nord : la porte est dans la neige, en hauteur.": ["You have the key and wall running! Climb the cliff to the north: the door is in the snow, high up.", "¡Tienes la llave y la carrera mural! Trepa el acantilado del norte: la puerta está en la nieve, en lo alto."],
 "Tu as la clé et la course murale ! Grimpe la falaise au nord : la porte est dans la neige.": ["You have the key and wall running! Climb the cliff to the north: the door is in the snow.", "¡Tienes la llave y la carrera mural! Trepa el acantilado del norte: la puerta está en la nieve."],
 "Tu as ouvert la porte de la montagne ! Entre dans la grotte et touche la lumière : elle mène à l'île de la montagne.": ["You opened the mountain door! Go into the cave and touch the light: it leads to Mountain Island.", "¡Has abierto la puerta de la montaña! Entra en la cueva y toca la luz: lleva a la isla de la montaña."],
 "Tu as trouvé la clé ! Il te manque le pouvoir de courir sur les murs. Va voir l'île de la forêt, à l'est !": ["You found the key! You're missing the power to run on walls. Go and see Forest Island, to the east!", "¡Has encontrado la llave! Te falta el poder de correr por las paredes. ¡Ve a la isla del bosque, al este!"],
 "Tu as vu les grandes tours autour du village ? Les anciens disent que certaines cachent des passages vers d'autres îles...": ["Have you seen the tall towers around the village? The elders say some hide passages to other islands...", "¿Has visto las grandes torres alrededor del pueblo? Los ancianos dicen que algunas esconden pasajes a otras islas..."],
 "Un ninja ! Tu as traversé tout mon château, malgré mes gardes ensorcelés ? Quel courage !": ["A ninja! You crossed my whole castle, despite my bewitched guards? What courage!", "¡Un ninja! ¿Has cruzado todo mi castillo, a pesar de mis guardias hechizados? ¡Qué valor!"],
 "Un ninja ? Ici, au royaume ? Ça alors, je n'en avais jamais vu !": ["A ninja? Here, in the kingdom? Well I never, I'd never seen one!", "¿Un ninja? ¿Aquí, en el reino? ¡Vaya, nunca había visto uno!"],
 "Un ninja venu de la mer, avec le vieux capitaine ? Le roi aime les voyageurs courageux...": ["A ninja from across the sea, with the old captain? The king likes brave travellers...", "¿Un ninja venido del mar, con el viejo capitán? Al rey le gustan los viajeros valientes..."],
 "Un parchemin ancien ! Le ninja le déroule et le lit en silence...": ["An ancient scroll! The ninja unrolls it and reads in silence...", "¡Un pergamino antiguo! El ninja lo desenrolla y lo lee en silencio..."],
 "Un pilier de pierre sombre. Il semble endormi... Personne au royaume ne sait à quoi il sert.": ["A dark stone pillar. It seems to be asleep... Nobody in the kingdom knows what it's for.", "Un pilar de piedra oscura. Parece dormido... Nadie en el reino sabe para qué sirve."],
 "Un villageois": ["A villager", "Un aldeano"],
 "Une villageoise": ["A villager", "Una aldeana"],
 "Une clé brille au sommet de la tour d'acier... Mais l'acier ne s'escalade pas. Cherche un autre moyen d'y monter !": ["A key shines at the top of the steel tower... But steel can't be climbed. Find another way up!", "Una llave brilla en lo alto de la torre de acero... Pero el acero no se puede escalar. ¡Busca otra forma de subir!"],
 "Vite ! Saute de pilier en pilier avant qu'ils ne redescendent !": ["Quick! Jump from pillar to pillar before they go back down!", "¡Rápido! ¡Salta de pilar en pilar antes de que vuelvan a bajar!"],
 "Vous avez atteint le sommet ! Un vieux parchemin vous y attendait depuis très, très longtemps...": ["You've reached the summit! An old scroll had been waiting for you there for a very, very long time...", "¡Has llegado a la cima! Un viejo pergamino te esperaba allí desde hacía mucho, mucho tiempo..."],
 "Vous devez trouver une solution pour revenir à l'île principale.": ["You must find a way to get back to Main Island.", "Debes encontrar la forma de volver a la isla principal."],
 "Vous obtenez la clé de la montagne ! Elle ouvre la porte cachée dans les falaises enneigées de l'île principale.": ["You got the mountain key! It opens the door hidden in the snowy cliffs of Main Island.", "¡Has conseguido la llave de la montaña! Abre la puerta oculta en los acantilados nevados de la isla principal."],
 "« Technique secrète : la course murale. Saute contre une paroi et continue d'avancer : tu cours sur le mur. Saute encore pour bondir en arrière. »": ["“Secret technique: wall running. Jump against a wall and keep moving forward: you run on the wall. Jump again to leap backwards.”", "«Técnica secreta: la carrera mural. Salta contra una pared y sigue avanzando: corres por la pared. Salta otra vez para impulsarte hacia atrás.»"],
 "À l'est, c'est la forêt. Sa lumière mène à l'île de la forêt, où dort un pouvoir ancien : courir sur les murs !": ["To the east is the forest. Its light leads to Forest Island, where an ancient power sleeps: running on walls!", "Al este está el bosque. Su luz lleva a la isla del bosque, donde duerme un antiguo poder: ¡correr por las paredes!"],
 "À l'ouest, c'est la plaine. Tout au bout, une lumière fait apparaître un pont vers l'île de la plaine. Une clé y est cachée !": ["To the west are the plains. At the very end, a light makes a bridge to Plains Island appear. A key is hidden there!", "Al oeste está la llanura. Al final del todo, una luz hace aparecer un puente hacia la isla de la llanura. ¡Allí hay una llave escondida!"],
 "Écoute-moi bien. Autour du village se dressent huit piliers de pierre, au bout des grandes rues.": ["Listen carefully. Around the village stand eight stone pillars, at the ends of the main streets.", "Escúchame bien. Alrededor del pueblo se alzan ocho pilares de piedra, al final de las grandes calles."],
 "Appuie sur Tab pour ouvrir l'écran des améliorations. Puis file vers le plateau du retour : la lumière t'y attend !": ["Press Tab to open the upgrades screen. Then hurry to the return plateau: the light awaits you there!", "Pulsa Tab para abrir la pantalla de mejoras. Luego corre a la meseta del regreso: ¡allí te espera la luz!"],
 "Appuie sur Y pour ouvrir l'écran des améliorations. Puis file vers le plateau du retour : la lumière t'y attend !": ["Press Y to open the upgrades screen. Then hurry to the return plateau: the light awaits you there!", "Pulsa Y para abrir la pantalla de mejoras. Luego corre a la meseta del regreso: ¡allí te espera la luz!"],
 "Touche le bouton cristal, en haut à droite, pour ouvrir l'écran des améliorations. Puis file vers le plateau du retour : la lumière t'y attend !": ["Tap the crystal button, top right, to open the upgrades screen. Then hurry to the return plateau: the light awaits you there!", "Toca el botón del cristal, arriba a la derecha, para abrir la pantalla de mejoras. Luego corre a la meseta del regreso: ¡allí te espera la luz!"],
 "blé": ["wheat", "trigo"],
 "meule": ["millstone", "muela"],
 "farine": ["flour", "harina"],
 "pain": ["bread", "pan"],
 "bleu": ["blue", "azul"],
 "jaune": ["yellow", "amarillo"],
 "rouge": ["red", "rojo"]
};
  // Phrases avec un nombre ou un mot qui change : {1} est repris tel quel ou traduit s'il est connu.
  const REGLES = [
    [/^Ennemis : (\d.*)$/, "Enemies: {1}", "Enemigos: {1}"],
    [/^Terrain vidé ! (.*)$/, "Field cleared! {1}", "¡Terreno vacío! {1}"],
    [/^Meilleur combo : (.*)$/, "Best combo: {1}", "Mejor combo: {1}"],
    [/^Bravo ! Tu as battu les (\d+) ennemis : le terrain est vide\.$/, "Well done! You beat all {1} enemies: the field is clear.", "¡Bravo! Has derrotado a los {1} enemigos: el terreno está vacío."],
    [/^Une seule vague de (\d+)$/, "A single wave of {1}", "Una sola oleada de {1}"], [/^Toujours (\d+) ennemis$/, "Always {1} enemies", "Siempre {1} enemigos"],
    [/^(\d+) s de course$/, "{1} s of sprint", "{1} s de carrera"], [/^(\d+) cœurs$/, "{1} hearts", "{1} corazones"], [/^(\d+) coups$/, "{1} hits", "{1} golpes"],
    [/^Dégâts (×.*)$/, "Damage {1}", "Daño {1}"], [/^Vitesse (×.*)$/, "Speed {1}", "Velocidad {1}"],
    [/^1 cristal$|^0 cristal$/, null, null], [/^(\d+) cristaux?$/, "{1} crystals", "{1} cristales"],
    [/^(.+) \((\d+)\)$/, "{1} ({2})", "{1} ({2})"], [/^(.+) \(maximum\)$/, "{1} (maximum)", "{1} (máximo)"], [/^(.+)   \(plus loin dans l'aventure\)$/, "{1}   (later in the adventure)", "{1}   (más adelante en la aventura)"],
    [/^Il te manque (\d+) cristaux\. Bats des ennemis pour en gagner !$/, "You need {1} more crystals. Beat enemies to earn some!", "Te faltan {1} cristales. ¡Derrota enemigos para ganarlos!"],
    [/^([^:—]+) : (Désactivée : .+)$/, "{1}: {2}", "{1}: {2}"],
    [/^(.+) : acquise !$/, "{1}: learned!", "{1}: ¡lograda!"], [/^(.+) : retirée\.$/, "{1}: removed.", "{1}: retirada."],
    [/^Cap sur le monde (\d) : (.+) !$/, "Bound for world {1}: {2}!", "¡Rumbo al mundo {1}: {2}!"],
    [/^Où allons-nous, moussaillon \?  (.+) : (.+)$/, "Where to, matey?  {1}: {2}", "¿Adónde vamos, grumete?  {1}: {2}"],
    [/^Camp (\d+) atteint ! .*$/, "Camp {1} reached! The fire heals you, and you'll restart from here if you fail.", "¡Campamento {1} alcanzado! El fuego te cura y volverás a empezar aquí si fallas."],
    [/^Remonter au camp (\d+)$/, "Climb back to camp {1}", "Volver al campamento {1}"],
    [/^Pousse une caisse sur chaque dalle rouge   (.*)$/, "Push a crate onto each red slab   {1}", "Empuja una caja sobre cada losa roja   {1}"],
    [/^Pose l'engrenage (\S+) sur le support \S+$/, "Place the {1} gear on the {1} stand", "Coloca el engranaje {1} en el soporte {1}"],
    [/^Ramasse les engrenages tombés   (.*) posés$/, "Pick up the fallen gears   {1} placed", "Recoge los engranajes caídos   {1} colocados"],
    [/^Engrenage (\S+) ramassé ! .*$/, "You picked up the {1} gear! Take it to the {1} stand, around the millstone.", "¡Has recogido el engranaje {1}! Llévalo al soporte {1}, alrededor de la muela."],
    [/^Ce support attend l'engrenage (\S+), et tu portes le (\S+) !$/, "This stand needs the {1} gear, and you're carrying the {2} one!", "Este soporte espera el engranaje {1} ¡y tú llevas el {2}!"],
    [/^L'histoire du pain, dans l'ordre :   (.*)$/, "The story of bread, in order:   {1}", "La historia del pan, en orden:   {1}"],
    [/^Étage (\d) \/ 5     (.*)$/, "Floor {1} / 5     {2}", "Piso {1} / 5     {2}"], [/^Pilier (L-\d+)$/, "Pillar {1}", "Pilar {1}"],
    [/^Le pilier brille ! On y lit : « Vers (L-\d+) ».*$/, "The pillar shines! It reads: “To {1}”. This island's trial isn't ready yet: come back soon!", "¡El pilar brilla! Se lee: «Hacia {1}». La prueba de esta isla aún no está lista: ¡vuelve pronto!"],
    [/^On y lit : « Vers (L-\d+) ».*$/, "It reads: “To {1}”. The stone stays cold... Perhaps you need permission from the king, in the castle.", "Se lee: «Hacia {1}». La piedra sigue fría... Quizá haga falta el permiso del rey, en el castillo."],
    [/^([^:—\n]+) : ([^:\n]+) !$/, "{1}: {2}!", "{1}: ¡{2}!"],
    [/^Téléchargement du jeu : (\d+) %$/, "Downloading the game: {1}%", "Descargando el juego: {1} %"],
  ];
  const L = { code: "fr", ORDRE, NOMS, dico: DICO, manque: new Set() };
  try { const v = localStorage.getItem(CLE), n = (navigator.language || "fr").slice(0, 2).toLowerCase(); L.code = ORDRE.includes(v) ? v : ORDRE.includes(n) ? n : "en"; } catch (e) {}
  let cache = new Map();
  const connu = (s, i) => { const d = DICO[s]; return d ? d[i] : undefined; };
  const chercher = (s, i, fond) => {
    const d = connu(s, i); if (d !== undefined) return d;
    // « L'île médiévale » en minuscules, au milieu d'une phrase.
    if (/^[a-zà-ÿ]/.test(s)) { const m = connu(s[0].toUpperCase() + s.slice(1), i); if (m !== undefined) return i === 0 ? m : m[0].toLowerCase() + m.slice(1); }
    if (s === "1 cristal" || s === "0 cristal") return s[0] + (i === 0 ? (s[0] === "1" ? " crystal" : " crystals") : s[0] === "1" ? " cristal" : " cristales");
    for (const r of REGLES) { const m = r[1] && r[0].exec(s); if (m) return r[1 + i].replace(/\{(\d)\}/g, (_, n) => morceaux(m[+n], i, fond + 1)); }
    return undefined;
  };
  const SEPARE = [/(\n)/, /(   ·   )/, /(  →  |←  |  →|  >  )/, /( — )/, /( : )/, /( !)$/];
  const morceaux = (s, i, fond = 0) => {
    if (!s || !/[A-Za-zÀ-ÿ×]/.test(s)) return s;
    const d = chercher(s, i, fond); if (d !== undefined) return d;
    const bord = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); if (bord[1] || bord[3]) return bord[1] + morceaux(bord[2], i, fond) + bord[3];
    if (fond < 9) for (const re of SEPARE) if (re.test(s)) return s.split(re).map((p, k) => k % 2 ? (p === " : " ? ": " : p === " !" ? "!" : p) : morceaux(p, i, fond + 1)).join("");
    if (/^×[\d,]+$/.test(s)) return i === 0 ? s.replace(",", ".") : s;
    if (/[a-zà-ÿ]{3}|[A-ZÀ-Ý]{4}/.test(s)) L.manque.add(s);
    return s;
  };
  L.dire = (s) => {
    if (L.code === "fr" || !s) return s;
    let r = cache.get(s);
    if (r === undefined) { r = morceaux(s, L.code === "en" ? 0 : 1); if (cache.size > 3000) cache.clear(); cache.set(s, r); }
    return r;
  };
  const redire = () => { cache.clear(); try { document.documentElement.lang = L.code; } catch (e) {} };
  // Tous les textes déjà à l'écran, y compris ceux rangés dans un bouton.
  const tous = (S) => { for (const o of S.getAdhocListOfAllInstances ? S.getAdhocListOfAllInstances() : []) { if (o._renderer && o._renderer.__langue) o._renderer.updateString(); else if (o.getChildrenContainer) tous(o.getChildrenContainer()); } };
  L.choisir = (code, S) => { if (!ORDRE.includes(code) || code === L.code) return false; L.code = code; try { localStorage.setItem(CLE, code); } catch (e) {} redire(); tous(S); return true; };
  // Chaque texte garde sa phrase française ; son dessin reçoit la traduction.
  const R = gdjs.TextRuntimeObjectRenderer, vieux = R.prototype.updateString;
  R.prototype.__langue = true;
  R.prototype.updateString = function () { const o = this._object, a = o._str; o._str = L.dire(a); try { vieux.call(this); } finally { o._str = a; } };
  gdjs.TextRuntimeObjectRenderer = class extends R { constructor(o, c) { super(o, c); this.updateString(); } };
  redire(); tous(runtimeScene);
  return L;
})();
};
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x1b486a0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
// Musiques et volumes. Fabriqué par « outils demo/sons/ajouter.js » : modifier moteur.js, pas ce code.
// Musiques : FreePD.com (CC0, domaine public), par la boutique GDevelop.
if (!gdjs.musique) gdjs.musique = (() => {
  const CLE = "super_ninja_son", V = { musique: 1, sons: 1 }, NORMALE = "Adventure.aac";
  // Lieu : [musique, volume, seul]. « seul » : aucun événement de la scène ne la lance, c'est fait ici à l'arrivée.
  // Ailleurs, un événement qui demande la musique normale reçoit celle du lieu.
  const LIEUX = {
    "W-0_L-0 Île du début": ["Infinite Peace.aac", 100],
    "W-1_L-1 Plaine": ["Champ de tournesol.aac", 27, true],
    "W-1_L-1 Moulin": ["Barnville.aac", 24, true],
    "W-1_L-2 Forêt": ["Forest Night.aac", 32, true],
    "W-1_L-3 Montagne": ["Nordic Wist.aac", 19, true],
    "W-0_L-1 Entraînement": ["Action Strike.aac", 22, true],
  };
  try { const r = JSON.parse(localStorage.getItem(CLE) || "{}"); for (const k in V) if (r[k] >= 0 && r[k] <= 1) V[k] = r[k]; } catch (e) {}
  const borne = (v) => Math.max(0, Math.min(1, v));
  const H = gdjs.HowlerSound.prototype, M = gdjs.HowlerSoundManager.prototype;
  const facteur = (s) => V[s.__genre || "sons"];
  let ici = "", derniere = null, gestion = null;
  const musiques = () => (gestion ? [...Object.values(gestion._musics), ...gestion._freeMusics].filter(Boolean) : []);

  // ----- Volumes -----
  const creer = M.createHowlerSound, jouer = H.play, arreter = H.stop, fondu = H.fade, toutArreter = M.clearAll;
  M.createHowlerSound = function (nom, musique, ...r) { const s = creer.call(this, nom, musique, ...r); s.__genre = musique ? "musique" : "sons"; return s; };
  H.setVolume = function (v) { this._initialVolume = borne(v); if (this._id !== null && this.isActualId()) this._howl.volume(borne(this._initialVolume * facteur(this)), this._id); return this; };
  H.getVolume = function () { const f = facteur(this); return this._id === null || !this.isActualId() || !f ? this._initialVolume : borne(this._howl.volume(this._id) / f); };
  H.fade = function (a, b, t) { const f = facteur(this); return fondu.call(this, a * f, b * f, t); };

  // ----- Lecture -----
  // Le navigateur refuse la musique tant que le joueur n'a rien touché. Ce refus laisse dans le fichier des ordres en attente
  // qui bloquaient le volume à 0 pour toute la partie : on les efface, et on relance au premier geste.
  H.play = function () {
    this.__arret = false;
    if (!this.isLoaded()) {
      if (!this.__charge) { this.__charge = true; this._howl.once("load", () => { this.__charge = false; if (!this.__arret) this.play(); }); }
      return this;
    }
    const v = this._initialVolume;
    this._initialVolume = borne(v * facteur(this));
    try { jouer.call(this); } finally { this._initialVolume = v; }
    if (this.__genre === "musique" && this._id !== null) {
      const id = this._id;
      this._howl.once("playerror", () => { this._howl._queue.length = 0; if (this._id === id) { this._id = null; this.__bloque = performance.now(); } }, id);
    }
    return this;
  };
  H.stop = function () { this.__arret = true; this.__bloque = 0; return arreter.call(this); };
  M.clearAll = function () { for (const s of [...Object.values(this._musics), ...this._freeMusics, ...Object.values(this._sounds), ...this._freeSounds]) if (s) { s.__arret = true; s.__bloque = 0; } return toutArreter.call(this); };
  const relancer = (geste) => {
    const permis = geste === true || (navigator.userActivation ? navigator.userActivation.hasBeenActive : false);
    if (permis && gestion && !gestion._paused) for (const s of musiques()) if (s.__bloque && !s.__arret && (geste === true || performance.now() - s.__bloque > 400)) { s.__bloque = 0; s.play(); }
  };
  for (const n of ["touchend", "pointerup", "click", "keydown"]) document.addEventListener(n, () => relancer(true), true);
  // Écran éteint ou autre appli : la musique se tait, puis reprend au retour.
  document.addEventListener("visibilitychange", () => { if (gestion) { if (document.hidden) gestion.pauseAllActiveSounds(); else gestion.resumeAllActiveSounds(); } });

  // ----- La bonne musique au bon endroit -----
  const surCanal = M.playMusicOnChannel;
  M.playMusicOnChannel = function (nom, canal, boucle, volume, ...r) {
    const l = LIEUX[ici]; if (l && nom === NORMALE) { nom = l[0]; volume = l[1]; }
    return surCanal.call(this, nom, canal, boucle, volume, ...r);
  };
  const avant = (scene) => {
    gestion = scene.getGame().getSoundManager(); ici = scene.getName();
    if (scene !== derniere) { derniere = scene; const l = LIEUX[ici]; if (l && l[2]) gestion.playMusicOnChannel(l[0], 1, true, l[1], 1); }
    relancer();
    // Filet de sécurité : une musique qui joue a toujours le volume et la boucle demandés.
    for (const s of musiques()) {
      if (s._id === null || !s.isLoaded() || s._howl._playLock || !s.isActualId() || !s._howl.playing(s._id)) continue;
      const v = borne(s._initialVolume * facteur(s)), o = s._howl._soundById(s._id);
      if (Math.abs(o._volume - v) > 0.004 && !o._interval) { s._howl._queue.length = 0; s._howl.volume(v, s._id); }
      if (o._loop !== s._loop) s._howl.loop(s._loop, s._id);
    }
  };
  const regler = (genre, sens) => {
    const n = borne(Math.round((V[genre] + sens * 0.1) * 10) / 10); if (n === V[genre]) return false;
    V[genre] = n; try { localStorage.setItem(CLE, JSON.stringify(V)); } catch (e) {}
    if (gestion) for (const s of [...musiques(), ...Object.values(gestion._sounds), ...gestion._freeSounds]) if (s && s.__genre === genre) s.setVolume(s._initialVolume);
    return true;
  };
  return { V, LIEUX, avant, regler };
})();
gdjs.musique.avant(runtimeScene);
};
gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x192e2d0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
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
      if (invite && invite.mot) { const L = gdjs.langue.dire(invite.mot).length * 15 + 72; l.push({ n: "action", x: w - 40 - L / 2, y: enJeu ? h - 262 : h - 130, w: L, h: 76, mot: invite.mot, code: invite.code }); }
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
    const parlerEn = (code) => { if (gdjs.langue.choisir(code, scene)) son("Son objet pris.wav", 50, 1.3); };
    const reglerSon = (genre, sens) => { if (gdjs.musique.regler(genre, sens)) son("Son choix.wav", 60, 1 + sens * 0.15); else son("Son erreur.wav", 40); };
    const agir = (k, aLaSouris) => {
      const vol = /^(musique|sons)([-+])$/.exec(k); if (vol) { reglerSon(vol[1], vol[2] === "+" ? 1 : -1); return; }
      if (k.startsWith("langue_")) { parlerEn(k.slice(7)); return; }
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
      const LIGNES = [...lignes(), "musique", "sons", "langue"], nb = LIGNES.length, zm = zoomMenu(), zone = (d) => panneau.zones.find((b) => Math.abs(d.x / zm - b.x) < b.w / 2 && Math.abs(d.y / zm - b.y) < b.h / 2);
      for (const d of points) {
        const b = zone(d);
        if (d.neuf) d.zone = b ? b.k : null;
        if (b) panneau.sel = Math.max(0, LIGNES.indexOf(b.k === "moins" || b.k === "plus" ? "taille" : b.k.startsWith("langue_") ? "langue" : b.k.replace(/[-+]$/, "")));
        if (d.fini && b && d.zone === b.k) agir(b.k, d.r === "souris");
      }
      const t = (...codes) => codes.some((c) => E.wasKeyJustPressed(c)), av = panneau.sel;
      if (cran.haut || t(38, 90, 87)) panneau.sel = (panneau.sel + nb - 1) % nb;
      if (cran.bas || t(40, 83)) panneau.sel = (panneau.sel + 1) % nb;
      if (panneau.sel !== av && !points.length) son("Son choix.wav", 45, 1.1);
      if (panneau.sel >= nb) panneau.sel = 0;
      const k = LIGNES[panneau.sel], sens = cran.gauche || t(37, 81) ? -1 : cran.droite || t(39, 68) ? 1 : 0;
      if (k === "taille" && (sens || cran.ok || t(ESPACE, ENTREE))) changerTaille(sens || 1);
      else if ((k === "musique" || k === "sons") && (sens || cran.ok || t(ESPACE, ENTREE))) reglerSon(k, sens || 1);
      else if (k === "langue" && (sens || cran.ok || t(ESPACE, ENTREE))) { const o = gdjs.langue.ORDRE; parlerEn(o[(o.indexOf(gdjs.langue.code) + (sens || 1) + o.length) % o.length]); }
      else if (k === "plein" && (sens || cran.ok || t(ESPACE, ENTREE))) T.basculerPlein();
      else if ((k === "accueil" || k === "appli") && (cran.ok || t(ESPACE, ENTREE))) agir(k);
      else if ((k === "reprendre" && (cran.ok || t(ESPACE, ENTREE))) || cran.retour || cran.plus || (panneau.t > 0 && t(ECHAP))) reprendre(false);
      panneau.t++;
    };
    const zoomMenu = () => Math.min(1, scene.getGame().getGameResolutionWidth() / 1040);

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
          if (sel !== undefined && panneau.sel < lignes().length) boite(M("sel", "UiPanneau", 103), cx, sel, 596 * g, 96, "255;240;74");
          else if (panneau.sel < lignes().length + 2) boite(M("sel", "UiPanneau", 102), cx - 425, y2 + (panneau.sel === lignes().length ? -77 : 77), 176 * g, 162 * g, "255;240;74");
          else boite(M("sel", "UiPanneau", 102), cx + 425, y2, 176 * g, 312 * g, "255;240;74");
          [["musique", "Musique"], ["sons", "Sons"]].forEach(([genre, mot], i) => {
            const x = cx - 425, y = y2 + (i ? 77 : -77), v = gdjs.musique.V[genre];
            boite(M("v_" + genre, "UiPanneau", 103), x, y, 164, 148, "42;138;146");
            ecrit(M("vT_" + genre, "UiTexte", 105), mot, x, y - 49, 156, 23, "255;255;255"); ecrit(M("vV_" + genre, "UiTexte", 105), Math.round(v * 100) + " %", x, y - 22, 156, 22, "255;228;92");
            for (const [d, signe] of [[-35, "-"], [35, "+"]]) {
              boite(M("vB_" + genre + signe, "UiOcto", 105), x + d, y + 29, 64, 64, (d < 0 ? v > 0 : v < 1) ? "59;127;214" : "139;143;156"); ecrit(M("vS_" + genre + signe, "UiTexte", 106), signe, x + d, y + 29, 64, 38, "255;255;255");
              Z.push({ k: genre + signe, x: x + d, y: y + 26, w: 70, h: 84 });
            }
          });
          boite(M("lFond", "UiPanneau", 103), cx + 425, y2, 164, 300, "42;138;146");
          gdjs.langue.ORDRE.forEach((code, i) => {
            const y = y2 + (i - 1) * 92, ici = gdjs.langue.code === code;
            boite(M("l_" + code, "UiPanneau", 104), cx + 425, y, 140, 76, ici ? "76;154;63" : "18;63;71"); ecrit(M("lT_" + code, "UiTexte", 105), gdjs.langue.NOMS[code], cx + 425, y, 140, 24, "255;255;255");
            Z.push({ k: "langue_" + code, x: cx + 425, y, w: 160, h: 90 });
          });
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


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x17e1358(runtimeScene, eventsFunctionContext);

}


{


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x1b486a0(runtimeScene, eventsFunctionContext);

}


{


gdjs.evtsExt__CommandesTactiles__onScenePreEvents.userFunc0x192e2d0(runtimeScene, eventsFunctionContext);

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
