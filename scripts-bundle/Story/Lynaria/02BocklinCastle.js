// Transpiled by AQMS Roslyn AST Transpiler from Story/Lynaria/02BocklinCastle.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");

var BocklinCastle = globalThis.BocklinCastle = class BocklinCastle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Lyn() { return __singleton("CoreLynaria"); }
  set Lyn(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Lyn.BocklinCastle();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinCastle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
