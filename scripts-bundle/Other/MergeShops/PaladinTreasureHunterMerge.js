// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/PaladinTreasureHunterMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/SilverExaltedPaladin.js");

var PaladinTreasureHunterMerge = globalThis.PaladinTreasureHunterMerge = class PaladinTreasureHunterMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get SEP() { return __singleton("SEP"); }
  set SEP(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Silver Exalted Paladin", "Ancient Alloy", "Silver Exalted Winged Helm", "Silver Exalted Winged Visor", "Silver Exalted Helmet", "Silver Exalted Visor", "Silver Exalted Haloed Wings", "Silver Exalted Paladin Spear", "Silver Exalted Paladin Blade", "Silver Exalted Paladin Poleaxe", "Silver Exalted Paladin Axe", "Silver Exalted Spears of Light"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SEP.SilverExaltedPaladin();
    this.Farm.TreasureHunterREP(5);
    this.Adv.StartBuyAllMerge("lightguard", 1897, findIngredients, buyOnlyThis, buyMode);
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
        case "Silver Exalted Paladin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7586);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("warhorc", "General Drox", "Paladin Armor Found");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Ancient Alloy":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.Name);
          Core.RegisterQuests(7587);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("shadowvault", "Shadowstryke", "Alloy Materials", quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silver Exalted Winged Visor":
        case "Silver Exalted Winged Helm":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7582);
            Core.HuntMonster("frozentower", "FrostDeep Dweller", "Paladin Helmet Wings");
            Core.EnsureComplete(7582, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Silver Exalted Visor":
        case "Silver Exalted Helmet":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7581);
            Core.HuntMonster("ectocave", "Ichor Dracolich", "Sticky Paladin Helm");
            Core.EnsureComplete(7581, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Silver Exalted Haloed Wings":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7583);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("thirdspell", "Great Solar Elemental", "Wings Found");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silver Exalted Spears of Light":
        case "Silver Exalted Paladin Poleaxe":
        case "Silver Exalted Paladin Spear":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7584);
            Core.HuntMonster("table", "Roach", "Paladin Polearm Found");
            Core.EnsureComplete(7584, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Silver Exalted Paladin Axe":
        case "Silver Exalted Paladin Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7585);
            Core.HuntMonster("dracocon", "Singer", "Paladin Weapon Found");
            Core.EnsureComplete(7585, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PaladinTreasureHunterMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
