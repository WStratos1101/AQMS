// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/ElodeasCandyHaulMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/UngourdlyGearMerge.js");
if (typeof Include === "function") Include("Story/TrainersStory.js");

var ElodeasCandyHaulMerge = globalThis.ElodeasCandyHaulMerge = class ElodeasCandyHaulMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get _CoreMogloween() { return __singleton("CoreMogloween"); }
  set _CoreMogloween(_v) {}
  get _Ungourdly() { return __singleton("UngourdlyGearMerge"); }
  set _Ungourdly(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Mog() { return __singleton("CoreMogloween"); }
  set Mog(_v) {}
  get UGM() { return __singleton("UngourdlyGearMerge"); }
  set UGM(_v) {}
  get WarMonger() { return __singleton("WarMonger"); }
  set WarMonger(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Nudibranch Roe", "Barnacle Rash", "Shrimp Noodle Pack", "Dzeza Welcome Pack", "Dzeza Coconuts", "Desiccated Bulbs", "Head of Hair", "Bucket of Molars", "Thok\u0027s War Armor", "Arcana\u0027s Vesture", "Metrea\u0027s Garb", "Juvania\u0027s Robes", "Great Calabaza Blade", "Great Calabaza Blades", "Pumpkin King\u0027s Revenge", "Dual Pumpkin King\u0027s Revenge", "Pumpkin Fever Staff", "Kabocha King Naginata", "Pumpkin King\u0027s Wrath", "Dual Pumpkin King\u0027s Wrath", "Pumpkin Fever Axe", "Pumpkin Fever Axes", "Thok\u0027s Hair", "Arcana\u0027s Locks", "Metrea\u0027s Locks", "Juvania\u0027s Locks"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.WarMonger.Trainers();
    this.Mog.EldritchWorld();
    this.Adv.StartBuyAllMerge("eldritchworld", 2632, findIngredients, buyOnlyThis, buyMode);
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
        case "Nudibranch Roe":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10458, "eldritchworld", "Nudibranch");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Barnacle Rash":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10459, "eldritchworld", "Infested Fisherman");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Shrimp Noodle Pack":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10460, "eldritchworld", "Kathool Cultist");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dzeza Welcome Pack":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10461, "eldritchworld", "Dzeza Cultist");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dzeza Coconuts":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10462, "eldritchworld", "Dzeza Sapling");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Desiccated Bulbs":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10463, "eldritchworld", "Infested Mummy");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Head of Hair":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10468, "eldritchworld", "Mass of Hair");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bucket of Molars":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10464, "eldritchworld", "Mass of Teeth");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Thok\u0027s War Armor":
        case "Thok\u0027s Hair":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.BuyItem("classhalla", 170, req.Name, quant);
          break;
        case "Arcana\u0027s Vesture":
        case "Arcana\u0027s Locks":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.Adv.BuyItem("classhalla", 174, req.Name, quant);
          break;
        case "Metrea\u0027s Garb":
        case "Metrea\u0027s Locks":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.Adv.BuyItem("classhalla", 172, req.Name, quant);
          break;
        case "Juvania\u0027s Robes":
        case "Juvania\u0027s Locks":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.Adv.BuyItem("classhalla", 176, req.Name, quant);
          break;
        case "Great Calabaza Blade":
        case "Great Calabaza Blades":
        case "Pumpkin King\u0027s Revenge":
        case "Dual Pumpkin King\u0027s Revenge":
        case "Pumpkin Fever Staff":
        case "Kabocha King Naginata":
        case "Pumpkin King\u0027s Wrath":
        case "Dual Pumpkin King\u0027s Wrath":
        case "Pumpkin Fever Axe":
        case "Pumpkin Fever Axes":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.UGM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ElodeasCandyHaulMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
