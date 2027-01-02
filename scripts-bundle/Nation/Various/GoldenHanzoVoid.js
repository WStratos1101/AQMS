// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/GoldenHanzoVoid.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var GoldenHanzoVoid = globalThis.GoldenHanzoVoid = class GoldenHanzoVoid {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGHV();
    Core.SetOptions(false);
  }
  GetGHV() {
    if (Core.CheckInventory("Golden Hanzo Void")) {
      return;
    }
    this.Nation.ApprovalAndFavor(50, 0);
    this.Nation.FarmTaintedGem(45);
    this.Nation.TheAssistant("Dark Crystal Shard", 45);
    this.Nation.FarmDiamondofNulgath(75);
    this.Nation.FarmVoucher(false);
    this.Adv.BuyItem("evilwarnul", 456, 27843, 2694);
    Bot.Wait.ForItemBuy();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldenHanzoVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
