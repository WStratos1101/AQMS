// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/TercesInvasionMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/Nation/OblivionTundra.js");
if (typeof Include === "function") Include("Story/Nation/tercesarchive.js");
if (typeof Include === "function") Include("Story/Nation/TercesInvasion.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/NationLoyaltyRewarded.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/MergeShops/NationMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TercesArchiveMerge.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiegeMerge.js");

var TercesInvasionMerge = globalThis.TercesInvasionMerge = class TercesInvasionMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get TAM() { return __singleton("TercesArchiveMerge"); }
  set TAM(_v) {}
  get TSM() { return __singleton("TempleSiegeMerge"); }
  set TSM(_v) {}
  get Jugg() { return __singleton("JuggernautItemsofNulgath"); }
  set Jugg(_v) {}
  get TI() { return __singleton("TercesInvasion"); }
  set TI(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Wrath of Nulgath E", "Fiendish Fury of Ascension", "Evolved DragonFire of Nulgath", "Purified Claw of Nulgath", "Blade of Affliction", "Polish Hussar Spear", "Makai Bloodtaker", "Unidentified 13", "Blood Gem of the Archfiend", "Blood From the Void", "Solstice Blood Axe"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.TI.StoryLine();
    this.Adv.StartBuyAllMerge("tercesinvasion", 2670, findIngredients, buyOnlyThis, buyMode);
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
        case "Wrath of Nulgath E":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.Farm.BludrutBrawlBoss((quant * 350));
          __self.Adv.BuyItem("battleon", 222, req.Name, quant);
          break;
        case "Fiendish Fury of Ascension":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.TAM.BuyAllMerge(req.Name);
          break;
        case "Evolved DragonFire of Nulgath":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.TSM.BuyAllMerge(req.Name);
          break;
        case "Purified Claw of Nulgath":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.EnsureAccept(668);
          __self.Nation.FarmTaintedGem(7);
          __self.Nation.Supplies("Claw of Nulgath");
          Core.ResetQuest(7551);
          Core.DarkMakaiItem("Dark Makai Sigil");
          Core.EnsureComplete(668);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Polish Hussar Spear":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Jugg.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Polish_Hussar_Spear);
          break;
        case "Makai Bloodtaker":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(4008);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("tercessuinotlim", "Dark Makai");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Blood From the Void":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest((Core.IsMember ? 10583 : 10582), [["tercesinvasion", "Archfiend Rodeleros", ClassType.Solo], ["tercesinvasion", "Archfiend Vigneron", ClassType.Solo], ["tercesinvasion", "Archfiend Casimir", ClassType.Solo]]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Solstice Blood Axe":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("tercesinvasion", "Archfiend Vigneron", req.Name, quant, req.Temp, false);
          break;
        case "Blade of Affliction":
          Core.FarmingLogger(req.Name, quant);
          Core.BuyItem("Tercessuinotlim", 68, req.Name, quant);
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TercesInvasionMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
