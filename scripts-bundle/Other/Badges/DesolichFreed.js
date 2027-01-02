// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/DesolichFreed.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/EtherstormWastes.js");

var DesolichFreed = globalThis.DesolichFreed = class DesolichFreed {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get ESW() { return __singleton("EtherStormWastes"); }
  set ESW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (!Core.IsMember) {
      return;
    }
    if (Core.HasWebBadge("Desoloth Freed")) {
      Core.Logger(`Already have the Desoloth Freed badge`);
      return;
    }
    Core.Logger("Gotta do the EtherStorm story first, will get the badge during the story don\u0027t worry :D");
    this.ESW.DoAll();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DesolichFreed();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
