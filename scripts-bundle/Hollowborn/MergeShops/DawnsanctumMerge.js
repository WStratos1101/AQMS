// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/DawnsanctumMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Other/MergeShops/TrygveMerge.js");

var DawnsanctumMerge = globalThis.DawnsanctumMerge = class DawnsanctumMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HBS() { return __singleton("CoreHollowbornStory"); }
  set HBS(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  get TM() { return __singleton("TrygveMerge"); }
  set TM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Vindicator Badge", "Grace Orb", "Vindicator Crest", "Gramiel\u0027s Emblem", "Gramiel\u0027s Shattered Enoch", "Gramiel\u0027s Shattered Enochs", "Hollow Soul", "Vindicator Draconian", "Hollowborn Draconian Morph", "Draconian Vindication Axe", "Draconian Vindication Axes", "Vindicator Beast Tamer", "Vindicator Beast Tamer Mask", "Vindicator Beast Tamer Hood", "Vindicator Beast Tamer Claws", "Vindicator Assassin", "Vindicator Assassin Mask", "Vindicator Assassin Hood", "Vindicator Assassin Dirk", "Vindicator Assassin Daggers", "Dawn Vindicator Soldier", "Dawn Vindicator Helm", "Dawn Vindicator Sword", "Dawn Vindicator Swords", "Vindicator Priest", "Vindicator Priest Mask", "Vindicator Priest Hood", "Dawn Vindication Tome", "Dawn Vindication Grace Texts", "Dawn Vindication Spellbooks", "Dawn Vindication Grimoires", "Vindicator Priest Staff"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HBS.DawnSanctum();
    this.Adv.StartBuyAllMerge("dawnsanctum", 2505, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Vindicator Badge":
          VindicatorBadge(quant);
          break;
        case "Grace Orb":
          GraceOrb(quant);
          break;
        case "Vindicator Crest":
          VindicatorCrest(quant);
          break;
        case "Gramiel\u0027s Emblem":
        case "Gramiel\u0027s Shattered Enoch":
        case "Gramiel\u0027s Shattered Enochs":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dawnsanctum", "Celestial Gramiel", req.Name, quant, false);
          break;
        case "Hollow Soul":
          __self.HS.GetYaSoulsHeeeere(quant);
          break;
        case "Vindicator Draconian":
        case "Draconian Vindication Axe":
        case "Draconian Vindication Axes":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("dawnsanctum", "r7", "Left", "Vindicator Draconian", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hollowborn Draconian Morph":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("dawnsanctum", "r8", "Left", "Hollowborn Draconian", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dawn Vindicator Helm":
        case "Dawn Vindicator Sword":
        case "Dawn Vindicator Swords":
        case "Dawn Vindicator Soldier":
          __self.TM.BuyAllMerge(req.Name);
          break;
        case "Vindicator Priest":
        case "Vindicator Beast Tamer":
        case "Vindicator Assassin":
          VindicatorCrest(20);
          __self.Adv.BuyItem("neotower", 2474, req.Name);
          break;
        case "Vindicator Assassin Mask":
        case "Vindicator Beast Tamer Hood":
        case "Vindicator Beast Tamer Mask":
        case "Vindicator Priest Mask":
          VindicatorCrest(10);
          __self.Adv.BuyItem("neotower", 2474, req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Vindicator Assassin Hood":
        case "Vindicator Assassin Dirk":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("neotower", 12, req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Vindicator Beast Tamer Claws":
        case "Vindicator Priest Staff":
        case "Vindicator Assassin Daggers":
          VindicatorCrest(15);
          __self.Adv.BuyItem("neotower", 2474, req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dawn Vindication Grace Texts":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("neotower", 28, "Dawn Vindication Tome", false);
          Core.HuntMonsterMapID("neotower", 28, "Dawn Vindication Spellbooks", false);
          Core.HuntMonsterMapID("neotower", 28, "Dawn Vindication Grimoires", false);
          __self.Adv.BuyItem("neotower", 2474, req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dawn Vindication Tome":
        case "Dawn Vindication Spellbooks":
        case "Dawn Vindication Grimoires":
        case "Vindicator Priest Hood":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("neotower", 28, req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
    function VindicatorCrest(quant) {
      if (Core.CheckInventory("Vindicator Crest", quant)) {
        return;
      }
      Core.FarmingLogger("Vindicator Crest", quant);
      Core.AddDrop("Vindicator Crest");
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(9865);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Vindicator Crest", quant))) {
        Core.HuntMonsterMapID("neotower", 12, "Vindicated Blades");
        Core.HuntMonsterMapID("neotower", 17, "Vindicated Chain");
        Core.HuntMonsterMapID("neotower", 28, "Vindicated Scripture");
        Bot.Wait.ForPickup("Vindicator Crest");
      }
      Core.CancelRegisteredQuests();
    }
    function VindicatorBadge(quant) {
      if (Core.CheckInventory("Vindicator Badge", quant)) {
        return;
      }
      Core.FarmingLogger("Vindicator Badge", quant);
      Bot.Quests.UpdateQuest(8297);
      Core.RegisterQuests(8299);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Vindicator Badge", quant))) {
        Core.EquipClass(ClassType.Farm);
        Core.KillMonster("trygve", "r3", "Left", "Blood Eagle", "Eagle Heart", 8);
        Core.KillMonster("trygve", "r4", "Left", "Rune Boar", "Boar Heart", 8);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("trygve", "Gramiel", "Vindicator Seal");
        Bot.Wait.ForPickup("Vindicator Badge");
      }
      Core.CancelRegisteredQuests();
    }
    function GraceOrb(quant) {
      if (Core.CheckInventory("Grace Orb", quant)) {
        return;
      }
      Core.FarmingLogger("Grace Orb", quant);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(9291);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Grace Orb", quant))) {
        Core.HuntMonster("neofortress", "Vindicator Recruit", "Grace Extracted", 20, false, false);
        Bot.Wait.ForPickup("Grace Orb");
      }
      Core.CancelRegisteredQuests();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DawnsanctumMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
