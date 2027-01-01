// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/RavenlossREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/RavenlossSaga.js");
if (typeof Include === "function") Include("CoreStory.js");

var RavenlossREP = globalThis.RavenlossREP = class RavenlossREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get RLS() { return __singleton("RavenlossSaga"); }
  set RLS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.RLS.DoAll();
    this.Farm.RavenlossREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RavenlossREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
