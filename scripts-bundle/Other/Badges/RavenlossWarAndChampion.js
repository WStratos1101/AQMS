// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/RavenlossWarAndChampion.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/RavenlossSaga.js");

var RavenlossWarAndChampion = globalThis.RavenlossWarAndChampion = class RavenlossWarAndChampion {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Ravenloss() { return __singleton("RavenlossSaga"); }
  set Ravenloss(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasWebBadge("Ravenloss War") || Core.HasWebBadge("Ravenloss Champion"))) {
      Core.Logger("Already have the Ravenloss War and Champion badge");
      return;
    }
    Core.Logger("Doing Ravenloss story for Ravenloss War and Champion badge");
    this.Ravenloss.DoAll();
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(8668);
    Core.HuntMonster("ravenloss", "ChaosWeaver Magi", "ChaosWeaver Defeated", 100, false);
    Core.EnsureComplete(8668);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RavenlossWarAndChampion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
