// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/Wentira.cs
if (typeof Include === "function") Include("CoreStory.js");

var Wentira = globalThis.Wentira = class Wentira {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((!Core.isSeasonalMapActive("wentira") || Core.isCompletedBefore(9341))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9340, "wentira", "Pesugihan Boar");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9341, "wentira", "Kabasaran Waranei");
    Core.EquipClass(ClassType.Farm);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Wentira();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
