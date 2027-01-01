// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ArchFiendEnchantedOrbs.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");

var ArchFiendEnchantedOrbs = globalThis.ArchFiendEnchantedOrbs = class ArchFiendEnchantedOrbs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops.Concat(this.Nation.tercessBags).Concat(["Unidentified 34", "Unidentified 19", "Necrot", "Chaoroot", "Doomatter", "Mortality Cape of Revontheus", "Facebreakers of Nulgath", "SightBlinder Axes of Nulgath", "Mystic Tribal Sword", "King Klunk\u0027s Crown", "Golden Shadow Breaker", "Shadow Terror Axe"]) || [])));
    Core.SetOptions();
    this.GetAFEO();
    Core.SetOptions(false);
  }
  GetAFEO() {
    if (Core.CheckInventory("ArchFiend Enchanted Orbs")) {
      return;
    }
    this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(150);
    this.HB.FreshSouls(1, 100);
    this.Nation.FarmBloodGem(10);
    this.Nation.FarmVoucher(false);
    Core.BuyItem("tercessuinotlim", 1820, "ArchFiend Enchanted Orbs");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchFiendEnchantedOrbs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
