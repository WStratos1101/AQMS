// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/SummerBreakMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var SummerBreakMerge = globalThis.SummerBreakMerge = class SummerBreakMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Summer Sizzle Lotion", "Volleyball Captain", "Volleyball Hero", "Dark Angelica Wetsuit", "Solar Orb", "Dark Covenant Wetsuit", "Volcanic Fragment", "Volleyball Team A Mascot", "Volleyball Team B Mascot", "Volleyball Team C Mascot", "Volleyball Hero\u0027s Board Cape", "Volleyball Hero\u0027s WaterGuns", "Volleyball Hero\u0027s Foam Gauntlet", "Volleyball Hero\u0027s WaterGun", "Volleyball Hero\u0027s Hat \u002B Glasses", "Volleyball Heroine\u0027s Hat \u002B Glasses", "Volleyball Hero\u0027s Glasses", "Volleyball Heroine\u0027s Locks", "Model Hero\u0027s Cut", "Model Hero\u0027s Locks", "Model Hero\u0027s Morph", "Model Hero\u0027s Visage", "Volleyball Hero\u0027s Foam Spear", "Charcoal Beach Ball", "Volleyball Hero\u0027s Rod", "Volleyball Hero\u0027s Surfboard", "Diamond of Nulgath", "Legion Token", "Blue Beach Ball"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("summerbreak", 2155, findIngredients, buyOnlyThis, buyMode);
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
        case "Volleyball Captain":
        case "Volleyball Hero":
        case "Volleyball Hero\u0027s Hat":
        case "Volleyball Heroine\u0027s Hat":
        case "Volleyball Hero\u0027s Hat \u002B Glasses":
        case "Volleyball Heroine\u0027s Hat \u002B Glasses":
        case "Volleyball Hero\u0027s Glasses":
        case "Volleyball Team A Mascot":
        case "Volleyball Hero\u0027s Board Cape":
        case "Volleyball Team A Mascot Pet":
        case "Volleyball Hero\u0027s Rod":
        case "Volleyball Hero\u0027s Surfboard":
        case "Volleyball Hero\u0027s Foam Spear":
        case "Volleyball Hero\u0027s Foam Gauntlet":
        case "Volleyball Hero\u0027s WaterGun":
        case "Volleyball Hero\u0027s WaterGuns":
        case "Volleyball Hero\u0027s Hair":
        case "Volleyball Heroine\u0027s Locks":
        case "Volleyball Team B Mascot":
        case "Volleyball Team C Mascot":
        case "Volleyball Team B Mascot Pet":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.EnsureAccept(8794);
          Core.HuntMonster("summerbreak", "MMMirage", "Gum Ball", 6);
          Core.EnsureComplete(8794, req.ID);
          Core.CancelRegisteredQuests();
          break;
        case "Model Hero\u0027s Cut":
        case "Model Hero\u0027s Locks":
        case "Model Hero\u0027s Morph":
        case "Model Hero\u0027s Visage":
          Core.BuyItem(Bot.Map.Name(), 299, "Barber");
          break;
        case "Summer Sizzle Lotion":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8794);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("summerbreak", "MMMirage", "Gum Ball", 6);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Volcanic Fragment":
        case "Dark Angelica Wetsuit":
        case "Dark Covenant Wetsuit":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("lavarockbay", "r2", "Left", "*", req.Name, quant, false, false);
          break;
        case "Solar Orb":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("eventhub", "Solar Elemental", req.Name, quant, req.Temp);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Charcoal Beach Ball":
        case "Blue Beach Ball":
          Core.HuntMonster("summerbreak", "Cyborg Shark", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SummerBreakMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
