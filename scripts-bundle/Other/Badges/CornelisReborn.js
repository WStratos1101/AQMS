// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/CornelisReborn.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Cornelis[mem].js");

var CornelisRebornbadge = globalThis.CornelisRebornbadge = class CornelisRebornbadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Corn() { return __singleton("Cornelis"); }
  set Corn(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasAchievement(13)) {
      Core.Logger("Already have the Cornelis Reborn badge");
      return;
    }
    Core.Logger(`Doing Cornelis story for the badge`);
    this.Corn.StoryLine();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CornelisRebornbadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
