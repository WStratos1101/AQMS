// Transpiled by AQMS Roslyn AST Transpiler from Story/Lynaria/03BocklinSanctum.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");

var BocklinSanctum = globalThis.BocklinSanctum = class BocklinSanctum {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Lyn() { return __singleton("CoreLynaria"); }
  set Lyn(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Lyn.BocklinSanctum();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinSanctum();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
