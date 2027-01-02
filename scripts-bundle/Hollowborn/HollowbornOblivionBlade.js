// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornOblivionBlade.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var HollowbornOblivionBlade = globalThis.HollowbornOblivionBlade = class HollowbornOblivionBlade {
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
    if (Core.CheckInventory("Hollowborn Oblivion Blade")) {
      return;
    }
    Core.AddDrop("Hollowborn Oblivion Blade", "4th Dimension Gem");
    Core.EnsureAccept(7294);
    this.Farm.Experience(80);
    this.Nation.FarmVoucher(false, true);
    this.ArchFiendEnchantedOrbs();
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(500);
    if (!Core.CheckInventory("Unidentified 25")) {
      this.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Bot.Wait.ForPickup("Unmoulded Fiend Essence");
      this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    }
    this.Nation.ApprovalAndFavor(0, 1000);
    this.Nation.FarmBloodGem(50);
    Core.HuntMonster("lostruinswar", "Diabolical Warlord", "Diabolical Minion\u0027s Seed", false);
    if (!Core.CheckInventory("4th Dimension Gem")) {
      Core.EnsureAccept(5163);
      Core.HuntMonster("blackholesun", "Black Light Elemental", "Black Light", 5);
      Core.EnsureComplete(5163);
      Bot.Wait.ForPickup("4th Dimension Gem");
    }
    Core.HuntMonster("goldenarena", "Blessed Dragon", "Celestial Seal", false);
    Core.HuntMonster("shadowattack", "Death", "Death\u0027s Power", false);
    this.HB.FreshSouls(1, 350);
    Core.EnsureComplete(7294);
    Bot.Wait.ForPickup("Hollowborn Oblivion Blade");
    this.Adv.EnhanceItem("Hollowborn Oblivion Blade", EnhancementType.Lucky, CapeSpecial.None, HelmSpecial.None, WeaponSpecial.Spiral_Carve);
  }
  ArchFiendEnchantedOrbs() {
    if (Core.CheckInventory("ArchFiend Enchanted Orbs")) {
      return;
    }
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
  const __inst = new HollowbornOblivionBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
