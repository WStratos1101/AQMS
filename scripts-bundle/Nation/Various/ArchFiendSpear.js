// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ArchFiendSpear.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/ArchFiendEnchantedOrbs.js");

var ArchFiendSpear = globalThis.ArchFiendSpear = class ArchFiendSpear {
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
  get Will() { return __singleton("WillpowerExtraction"); }
  set Will(_v) {}
  get AFEO() { return __singleton("ArchFiendEnchantedOrbs"); }
  set AFEO(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops.Concat(this.Nation.tercessBags).Concat(["Unidentified 34", "Unidentified 19", "Necrot", "Chaoroot", "Doomatter", "Mortality Cape of Revontheus", "Facebreakers of Nulgath", "SightBlinder Axes of Nulgath", "Mystic Tribal Sword", "King Klunk\u0027s Crown", "Golden Shadow Breaker", "Shadow Terror Axe"]) || [])));
    Core.SetOptions();
    this.GetAFS();
    Core.SetOptions(false);
  }
  GetAFS() {
    if (Core.CheckInventory("ArchFiend Spear")) {
      return;
    }
    this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    this.AFEO.GetAFEO();
    this.Will.Unidentified34(1);
    this.Nation.FarmDiamondofNulgath(200);
    this.HB.FreshSouls(1, 100);
    this.Nation.FarmBloodGem(20);
    this.Nation.FarmVoucher(false);
    Core.BuyItem("tercessuinotlim", 1820, "ArchFiend Spear");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchFiendSpear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
