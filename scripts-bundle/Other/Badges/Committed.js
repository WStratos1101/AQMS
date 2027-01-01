// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/Committed.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Asylum.js");

var Committed = globalThis.Committed = class Committed {
  constructor() {
    this.badge = "Committed";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Asylum() { return __singleton("Asylum"); }
  set Asylum(_v) {}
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
    Core.Logger(`Doing Asylum story for ${this.badge} badge`);
    this.Asylum.StoryLine();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Committed();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
