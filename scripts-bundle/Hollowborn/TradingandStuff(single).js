// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/TradingandStuff(single).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var TradingandStuffSingle = globalThis.TradingandStuffSingle = class TradingandStuffSingle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBlade();
    Core.SetOptions(false);
  }
  GetBlade() {
    if ((Core.CheckInventory("Hollowborn Oblivion Blade") || !Core.CheckInventory("Oblivion Blade of Nulgath"))) {
      return;
    }
    Core.AddDrop("Hollowborn Oblivion Blade");
    Core.EnsureAccept(7295);
    this.Farm.Experience(80);
    this.Nation.FarmVoucher(false);
    this.ArchFiendEnchantedOrbs();
    Core.HuntMonster("shadowattack", "Death", "Death\u0027s Power", false);
    if (!Core.CheckInventory("Unidentified 25")) {
      this.Farm.Gold(15000000);
      Core.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Bot.Wait.ForPickup("Unmoulded Fiend Essence");
      Core.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    }
    this.HB.FreshSouls(1, 100);
    Core.EnsureComplete(7295);
    Bot.Wait.ForPickup("Hollowborn Oblivion Blade");
    this.Adv.EnhanceItem("Hollowborn Oblivion Blade", EnhancementType.Lucky, CapeSpecial.None, HelmSpecial.None, WeaponSpecial.Spiral_Carve);
  }
  ArchFiendEnchantedOrbs() {
    if (Core.CheckInventory("ArchFiend Enchanted Orbs")) {
      return;
    }
    Core.Logger("Farming ArchFiend Enchanted Orbs.");
    this.HB.FreshSouls(1, 100);
    if (!Core.CheckInventory("Unidentified 25")) {
      this.Farm.Gold(15000000);
      Core.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Core.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    }
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(150);
    this.Nation.FarmBloodGem(10);
    this.Nation.FarmVoucher(false);
    Core.BuyItem("tercessuinotlim", 1820, "ArchFiend Enchanted Orbs");
    Bot.Wait.ForPickup("ArchFiend Enchanted Orbs");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TradingandStuffSingle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
