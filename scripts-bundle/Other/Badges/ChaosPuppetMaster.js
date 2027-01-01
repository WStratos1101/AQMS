// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/ChaosPuppetMaster.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");

var ChaosPuppetMaster = globalThis.ChaosPuppetMaster = class ChaosPuppetMaster {
  constructor() {
    this.badge = "Chaos PuppetMaster";
    this.Bot = Bot;
    this.Core = Core;
  }
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing QOM story for ${this.badge} badge`);
    this.QOM.CompleteEverything();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosPuppetMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
