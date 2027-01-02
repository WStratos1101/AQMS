// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvovledHexOrbItems[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedHexOrb.js");
if (typeof Include === "function") Include("Other/Various/Potions.js");

var EvovledHexOrbItems = globalThis.EvovledHexOrbItems = class EvovledHexOrbItems {
  constructor() {
    this.Rewards = ["Evolved Hex of Nulgath", "Evolved Hex Helm", "Evolved Hex Staf"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get EHO() { return __singleton("EvolvedHexOrb"); }
  set EHO(_v) {}
  get Potion() { return __singleton("PotionBuyer"); }
  set Potion(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    if ((!Core.IsMember || Core.CheckInventory(this.Rewards, false))) {
      return;
    }
    this.EHO.GetEvolvedHexOrb();
    Core.Unbank(33197);
    this.UnlockedevovledHexArmor();
    this.CutOffOneHead();
    this.EmpoweringtheEmpowered();
  }
  UnlockedevovledHexArmor() {
    if (((!Core.CheckInventory("Platinum Coin of Nulgath: 2500") || !Core.CheckInventory(33197)) || Core.CheckInventory("Evolved Hex of Nulgath"))) {
      return;
    }
    this.Adv.BuyItem(Bot.Map.Name(), 299, "Oracle");
    this.Adv.RankUpClass("Oracle");
    Core.AddDrop("Evolved Hex of Nulgath", "Unidentified 22");
    Core.EnsureAccept(4764);
    this.Nation.FarmUni13(3);
    Core.Logger(("Aquiring uni 22 via \u0060The Assistant\u0060 (with War-Torn Memorabilia)," + "as otherwise it costs 15m gold ( you can also aquire the \u00224th Betrayal Blade of Nulgath Pet\u0022 along the way)"));
    this.Nation.TheAssistant("Unidentified 22", 1);
    this.Nation.TheAssistant("4th Betrayal Blade of Nulgath Pet");
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("tercessuinotlim", "Taro Blademaster", "Polish\u0027s Book of Avalon", false);
    this.Farm.BludrutBrawlBoss(500);
    this.Adv.BuyItem(Bot.Map.Name(), 222, "Warden of Light");
    Core.EnsureComplete(4764);
    Bot.Wait.ForPickup("Evolved Hex of Nulgath");
  }
  CutOffOneHead() {
    if (((!Core.CheckInventory("Platinum Coin of Nulgath: 300") || !Core.CheckInventory(33197)) || Core.CheckInventory("Evolved Hex Helm"))) {
      return;
    }
    Core.EnsureAccept(4769);
    Core.HuntMonster("marsh2", "Soulseeker", "Deathdoll enchant", false);
    this.Nation.FarmDiamondofNulgath(10);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmTotemofNulgath(1);
    this.Nation.FarmBloodGem(5);
    Core.HuntMonster("void", "Void Dragon", "Heart of the Void", false);
    Core.EnsureComplete(4769);
    Bot.Wait.ForPickup("Evolved Hex Helm");
  }
  EmpoweringtheEmpowered() {
    if (((!Core.CheckInventory("Platinum Coin of Nulgath: 2500") || !Core.CheckInventory(33197)) || Core.CheckInventory("Evolved Hex Staff"))) {
      return;
    }
    Core.EnsureAccept(4770);
    this.Nation.FarmUni10(30);
    this.Nation.FarmTaintedGem(30);
    this.Nation.FarmDarkCrystalShard(30);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmTotemofNulgath(10);
    this.Nation.Supplies("Unidentified 29");
    this.Adv.BuyItem("alchemyacademy", 2114, 11626, 10, 9724);
    Core.EnsureComplete(4770);
    Bot.Wait.ForPickup("Evolved Hex Staff");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvovledHexOrbItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
