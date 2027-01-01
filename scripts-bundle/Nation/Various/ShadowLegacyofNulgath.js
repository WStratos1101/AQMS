// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ShadowLegacyofNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ShadowLegacyofNulgath = globalThis.ShadowLegacyofNulgath = class ShadowLegacyofNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSLoN();
    Core.SetOptions(false);
  }
  GetSLoN() {
    if (Core.CheckInventory("Shadow Legacy of Nulgath")) {
      return;
    }
    Core.AddDrop("Shadow Legacy of Nulgath", "Letter from Asuka and Tendou");
    this.Nation.ApprovalAndFavor(100, 0);
    this.Nation.Supplies("Voucher of Nulgath (non-mem)");
    this.Nation.EssenceofNulgath(100);
    Core.KillMonster("tercessuinotlim", "m4", "Right", "Shadow of Nulgath", "Hadean Onyx of Nulgath", 1, false);
    Core.HuntMonster("Citadel", "Burning Witch", "Letter from Asuka and Tendou", false);
    this.Farm.Gold(3000000);
    Core.BuyItem("archportal", 1211, "Shadow Legacy of Nulgath");
    Bot.Wait.ForPickup("Shadow Legacy of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowLegacyofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
