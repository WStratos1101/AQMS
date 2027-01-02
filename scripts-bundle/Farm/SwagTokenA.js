// Transpiled by AQMS Roslyn AST Transpiler from Farm/SwagTokenA.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SwagTokenA = globalThis.SwagTokenA = class SwagTokenA {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Super-Fan Swag Token A", "Super-Fan Swag Token B", "Super-Fan Swag Token C", "Super-Fan Swag Token D"] || [])));
    Core.SetOptions();
    this.GetToken();
    Core.SetOptions(false);
  }
  GetToken() {
    this.Farm.SwagTokenA();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwagTokenA();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
