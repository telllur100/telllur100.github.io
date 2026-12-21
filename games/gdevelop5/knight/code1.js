gdjs.Game_32EndCode = {};
gdjs.Game_32EndCode.localVariables = [];
gdjs.Game_32EndCode.idToCallbackMap = new Map();
gdjs.Game_32EndCode.GDTheEndObjects1= [];
gdjs.Game_32EndCode.GDTheEndObjects2= [];
gdjs.Game_32EndCode.GDTheEndObjects3= [];
gdjs.Game_32EndCode.GDBlackBarsObjects1= [];
gdjs.Game_32EndCode.GDBlackBarsObjects2= [];
gdjs.Game_32EndCode.GDBlackBarsObjects3= [];
gdjs.Game_32EndCode.GDCloudsObjects1= [];
gdjs.Game_32EndCode.GDCloudsObjects2= [];
gdjs.Game_32EndCode.GDCloudsObjects3= [];
gdjs.Game_32EndCode.GDTilesObjects1= [];
gdjs.Game_32EndCode.GDTilesObjects2= [];
gdjs.Game_32EndCode.GDTilesObjects3= [];
gdjs.Game_32EndCode.GDFloorcapsObjects1= [];
gdjs.Game_32EndCode.GDFloorcapsObjects2= [];
gdjs.Game_32EndCode.GDFloorcapsObjects3= [];
gdjs.Game_32EndCode.GDKnightArtworkObjects1= [];
gdjs.Game_32EndCode.GDKnightArtworkObjects2= [];
gdjs.Game_32EndCode.GDKnightArtworkObjects3= [];
gdjs.Game_32EndCode.GDFireObjects1= [];
gdjs.Game_32EndCode.GDFireObjects2= [];
gdjs.Game_32EndCode.GDFireObjects3= [];
gdjs.Game_32EndCode.GDDarknessObjects1= [];
gdjs.Game_32EndCode.GDDarknessObjects2= [];
gdjs.Game_32EndCode.GDDarknessObjects3= [];
gdjs.Game_32EndCode.GDEndingDialogObjects1= [];
gdjs.Game_32EndCode.GDEndingDialogObjects2= [];
gdjs.Game_32EndCode.GDEndingDialogObjects3= [];


gdjs.Game_32EndCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Fire"), gdjs.Game_32EndCode.GDFireObjects1);
gdjs.copyArray(runtimeScene.getObjects("KnightArtwork"), gdjs.Game_32EndCode.GDKnightArtworkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32EndCode.GDKnightArtworkObjects1.length;i<l;++i) {
    if ( gdjs.Game_32EndCode.GDKnightArtworkObjects1[i].getX() > (( gdjs.Game_32EndCode.GDFireObjects1.length === 0 ) ? 0 :gdjs.Game_32EndCode.GDFireObjects1[0].getPointX("")) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32EndCode.GDKnightArtworkObjects1[k] = gdjs.Game_32EndCode.GDKnightArtworkObjects1[i];
        ++k;
    }
}
gdjs.Game_32EndCode.GDKnightArtworkObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32EndCode.GDKnightArtworkObjects1 */
{for(var i = 0, len = gdjs.Game_32EndCode.GDKnightArtworkObjects1.length ;i < len;++i) {
    gdjs.Game_32EndCode.GDKnightArtworkObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Game_32EndCode.asyncCallback11890172 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32EndCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("EndingDialog"), gdjs.Game_32EndCode.GDEndingDialogObjects3);
{for(var i = 0, len = gdjs.Game_32EndCode.GDEndingDialogObjects3.length ;i < len;++i) {
    gdjs.Game_32EndCode.GDEndingDialogObjects3[i].hide(false);
}
}
gdjs.Game_32EndCode.localVariables.length = 0;
}
gdjs.Game_32EndCode.idToCallbackMap.set(11890172, gdjs.Game_32EndCode.asyncCallback11890172);
gdjs.Game_32EndCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32EndCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Game_32EndCode.asyncCallback11890172(runtimeScene, asyncObjectsList)), 11890172, asyncObjectsList);
}
}

}


};gdjs.Game_32EndCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32EndCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EndingDialog"), gdjs.Game_32EndCode.GDEndingDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32EndCode.GDEndingDialogObjects1.length;i<l;++i) {
    if ( gdjs.Game_32EndCode.GDEndingDialogObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32EndCode.GDEndingDialogObjects1[k] = gdjs.Game_32EndCode.GDEndingDialogObjects1[i];
        ++k;
    }
}
gdjs.Game_32EndCode.GDEndingDialogObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32EndCode.GDEndingDialogObjects1.length;i<l;++i) {
    if ( gdjs.Game_32EndCode.GDEndingDialogObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32EndCode.GDEndingDialogObjects1[k] = gdjs.Game_32EndCode.GDEndingDialogObjects1[i];
        ++k;
    }
}
gdjs.Game_32EndCode.GDEndingDialogObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};gdjs.Game_32EndCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndingDialog"), gdjs.Game_32EndCode.GDEndingDialogObjects1);
{for(var i = 0, len = gdjs.Game_32EndCode.GDEndingDialogObjects1.length ;i < len;++i) {
    gdjs.Game_32EndCode.GDEndingDialogObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "TheEnd.mp3", true, 100, 1);
}

{ //Subevents
gdjs.Game_32EndCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.Game_32EndCode.eventsList2(runtimeScene);
}


};

gdjs.Game_32EndCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32EndCode.GDTheEndObjects1.length = 0;
gdjs.Game_32EndCode.GDTheEndObjects2.length = 0;
gdjs.Game_32EndCode.GDTheEndObjects3.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects1.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects2.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects3.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects1.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects2.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects3.length = 0;
gdjs.Game_32EndCode.GDTilesObjects1.length = 0;
gdjs.Game_32EndCode.GDTilesObjects2.length = 0;
gdjs.Game_32EndCode.GDTilesObjects3.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects1.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects2.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects3.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects1.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects2.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects3.length = 0;
gdjs.Game_32EndCode.GDFireObjects1.length = 0;
gdjs.Game_32EndCode.GDFireObjects2.length = 0;
gdjs.Game_32EndCode.GDFireObjects3.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects1.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects2.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects3.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects1.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects2.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects3.length = 0;

gdjs.Game_32EndCode.eventsList3(runtimeScene);
gdjs.Game_32EndCode.GDTheEndObjects1.length = 0;
gdjs.Game_32EndCode.GDTheEndObjects2.length = 0;
gdjs.Game_32EndCode.GDTheEndObjects3.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects1.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects2.length = 0;
gdjs.Game_32EndCode.GDBlackBarsObjects3.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects1.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects2.length = 0;
gdjs.Game_32EndCode.GDCloudsObjects3.length = 0;
gdjs.Game_32EndCode.GDTilesObjects1.length = 0;
gdjs.Game_32EndCode.GDTilesObjects2.length = 0;
gdjs.Game_32EndCode.GDTilesObjects3.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects1.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects2.length = 0;
gdjs.Game_32EndCode.GDFloorcapsObjects3.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects1.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects2.length = 0;
gdjs.Game_32EndCode.GDKnightArtworkObjects3.length = 0;
gdjs.Game_32EndCode.GDFireObjects1.length = 0;
gdjs.Game_32EndCode.GDFireObjects2.length = 0;
gdjs.Game_32EndCode.GDFireObjects3.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects1.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects2.length = 0;
gdjs.Game_32EndCode.GDDarknessObjects3.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects1.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects2.length = 0;
gdjs.Game_32EndCode.GDEndingDialogObjects3.length = 0;


return;

}

gdjs['Game_32EndCode'] = gdjs.Game_32EndCode;
