
if (typeof gdjs.evtsExt__CommandesTactiles__onScenePostEvents !== "undefined") {
  gdjs.evtsExt__CommandesTactiles__onScenePostEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__CommandesTactiles__onScenePostEvents = {};
gdjs.evtsExt__CommandesTactiles__onScenePostEvents.idToCallbackMap = new Map();


gdjs.evtsExt__CommandesTactiles__onScenePostEvents.userFunc0x1b486a0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  if (gdjs.tactile) gdjs.tactile.apres(runtimeScene);
};
gdjs.evtsExt__CommandesTactiles__onScenePostEvents.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__CommandesTactiles__onScenePostEvents.userFunc0x1b486a0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__CommandesTactiles__onScenePostEvents.func = function(runtimeScene, parentEventsFunctionContext) {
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


gdjs.evtsExt__CommandesTactiles__onScenePostEvents.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__CommandesTactiles__onScenePostEvents.registeredGdjsCallbacks = [];
gdjs.evtsExt__CommandesTactiles__onScenePostEvents.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__CommandesTactiles__onScenePostEvents.func(runtimeScene, runtimeScene);
})
gdjs.registerRuntimeScenePostEventsCallback(gdjs.evtsExt__CommandesTactiles__onScenePostEvents.registeredGdjsCallbacks[gdjs.evtsExt__CommandesTactiles__onScenePostEvents.registeredGdjsCallbacks.length - 1]);
