
if (typeof gdjs.evtsExt__Sauvegarde__Continuer !== "undefined") {
  gdjs.evtsExt__Sauvegarde__Continuer.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__Sauvegarde__Continuer = {};
gdjs.evtsExt__Sauvegarde__Continuer.idToCallbackMap = new Map();


gdjs.evtsExt__Sauvegarde__Continuer.userFunc0x1b486a0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  if (gdjs.sauvegarde) gdjs.sauvegarde.continuer(runtimeScene);
};
gdjs.evtsExt__Sauvegarde__Continuer.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__Sauvegarde__Continuer.userFunc0x1b486a0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__Sauvegarde__Continuer.func = function(runtimeScene, parentEventsFunctionContext) {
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


gdjs.evtsExt__Sauvegarde__Continuer.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__Sauvegarde__Continuer.registeredGdjsCallbacks = [];