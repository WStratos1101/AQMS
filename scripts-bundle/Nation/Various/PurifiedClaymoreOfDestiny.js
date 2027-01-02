// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/PurifiedClaymoreOfDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");

var PurifiedClaymoreOfDestiny = globalThis.PurifiedClaymoreOfDestiny = class PurifiedClaymoreOfDestiny {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPCoD();
    Core.SetOptions(false);
  }
  GetPCoD() {
    if (Core.CheckInventory("Purified Claymore of Destiny")) {
      return;
    }
    Core.AddDrop("Purified Claymore of Destiny");
    this.Farm.Experience(15);
    this.Farm.GoodREP(8);
    Core.EnsureAccept(548);
    Core.HuntMonster("battleundera", "Undead Berserker", "Warrior Claymore Blade", false);
    Core.EnsureComplete(548);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PurifiedClaymoreOfDestiny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
