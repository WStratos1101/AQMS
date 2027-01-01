// Transpiled by AQMS Roslyn AST Transpiler from Story/Lynaria/01BocklinGrove.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");

var BocklinGrove = globalThis.BocklinGrove = class BocklinGrove {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Lyn() { return __singleton("CoreLynaria"); }
  set Lyn(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Lyn.BocklinGrove();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinGrove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
