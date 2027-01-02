// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/FrostvalBarbarian.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("CoreDailies.js");

var FrostvalBarbarian = globalThis.FrostvalBarbarian = class FrostvalBarbarian {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Frostvale() { return __singleton("CoreFrostvale"); }
  set Frostvale(_v) {}
  get Glacera() { return __singleton("GlaceraStory"); }
  set Glacera(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetFB();
    Core.SetOptions(false);
  }
  GetFB(rankUpClass = true) {
    if (Core.CheckInventory("Frostval Barbarian")) {
      return;
    }
    if (!Core.isSeasonalMapActive("frostvale")) {
      return;
    }
    this.Glacera.Northstar();
    this.Frostvale.ColdWindValley();
    if ((!Core.CheckInventory("Infernal Ice Heart") && !Core.CheckInventory("Crypto Token", 5))) {
      this.Daily.CryptoToken();
    }
    Core.AddDrop("Frostval Barbarian", "Frosty Barbarian\u0027s Helm", "Frosty Barbarian\u0027s Horns", "Bearded Barbarian Helm", "Frostval Barbarian Cape", "Frostval Barbarian Sword");
    Core.EnsureAccept(6649);
    this.Adv.BuyItem("frostdeep", 520, "Sword Of Hope");
    if (!Core.CheckInventory("Sassafras\u0027 War Helm")) {
      Core.AddDrop("Sassafras\u0027 War Helm");
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Sassafras\u0027 War Helm"))) {
        Core.EnsureAccept(2570);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("newbie", "Slime", "Potent Dried Slime", 6);
        Core.EnsureComplete(2570);
      }
      Bot.Wait.ForPickup("Sassafras\u0027 War Helm");
    }
    if ((!Core.CheckInventory("Fur Tuft") && !Core.isCompletedBefore(1513))) {
      this.Frostvale.Alpine();
    }
    if (!Core.CheckInventory("Fur Tuft")) {
      Core.AddDrop("Fur Tuft");
      Core.EnsureAccept(1513);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("alpine", "Wendigo", "Woebegone Wendigo");
      Core.EnsureComplete(1513);
      Bot.Wait.ForPickup("Fur Tuft");
    }
    if (!Core.CheckInventory("Icy Holly")) {
      Core.AddDrop("Icy Holly");
      Core.EnsureAccept(6132);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("coldwindvalley", "Snow Golem", "Elemental Ice", 5);
      Core.GetMapItem(5557, 8, "coldwindvalley");
      Core.EnsureComplete(6132);
      Bot.Wait.ForPickup("Icy Holly");
    }
    if (!Core.CheckInventory("Glaceran Key")) {
      Core.AddDrop("Glaceran Key");
      Core.EnsureAccept(3971);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("northstar", "Karok The Fallen", "Karok defeated", 1);
      Core.EnsureComplete(3971);
      Bot.Wait.ForPickup("Glaceran Key");
    }
    if (!Core.CheckInventory("Infernal Ice Heart")) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("frostvalfuture", "Wargoth the Frozen", "Frozen Orb", 5, false);
      if (!Core.CheckInventory("Crypto Token", 5)) {
        Core.Logger(`Please do the Crypto Token Daily ${(5 - Bot.Inventory.GetQuantity("Crypto Token"))} more times to merge Infernal Ice Heart`, true, true);
        return;
      }
      this.Adv.BuyItem("curio", 1539, "Infernal Ice Heart");
      Bot.Wait.ForPickup("Infernal Ice Heart");
    }
    Core.EnsureComplete(6649);
    Bot.Wait.ForPickup("Frostval Barbarian");
    if (rankUpClass) {
      this.Adv.RankUpClass("Frostval Barbarian");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrostvalBarbarian();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
