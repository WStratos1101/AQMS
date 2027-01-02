// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/GlaceraREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("CoreStory.js");

var GlaceraREP = globalThis.GlaceraREP = class GlaceraREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get GlaceraStory() { return __singleton("GlaceraStory"); }
  set GlaceraStory(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GlaceraStory.DoAll();
    this.Farm.GlaceraREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GlaceraREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
