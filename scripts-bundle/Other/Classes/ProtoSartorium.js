// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ProtoSartorium.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ProtoSartorium = globalThis.ProtoSartorium = class ProtoSartorium {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPS();
    Core.SetOptions(false);
  }
  GetPS(rankUpClass = true) {
    if ((Core.CheckInventory("ProtoSartorium") || !Core.IsMember)) {
      if ((rankUpClass && Core.IsMember)) {
        this.Adv.RankUpClass("ProtoSartorium");
      }
      return;
    }
    Core.AddDrop("ProtoSartorium");
    Core.HuntMonster("crashsite", "ProtoSartorium", "ProtoSartorium", false);
    if (rankUpClass) {
      this.Adv.RankUpClass("ProtoSartorium");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ProtoSartorium();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
