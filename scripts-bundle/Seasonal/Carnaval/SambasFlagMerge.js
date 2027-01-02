// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/SambasFlagMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Carnaval/SambaFlag.js");

var SambasFlagMerge = globalThis.SambasFlagMerge = class SambasFlagMerge {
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
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SF() { return __singleton("SambasFlag"); }
  set SF(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Costume Piece", "Ceremonial Standard", "Cavaquinho", "Pandeiro", "Tantan", "Dan\u00E7a das Sombras Hair", "Dan\u00E7a das Sombras Locks"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("Sambaflag")) {
      return;
    }
    this.SF.StoryLine();
    this.Adv.StartBuyAllMerge("sambaflag", 2237, findIngredients, buyOnlyThis, buyMode);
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
        case "Ceremonial Standard":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9115);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("sambaflag", "Flag Bearer", "Flag Standard");
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("sambaflag", "Master Of Ceremonies", "Ceremony Feather");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Costume Piece":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9110);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bloodtusk", "Jungle Vulture", "Vulture Feathers", 8);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bloodtusk", "Rhison", "Rhison Fur", 8);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Pandeiro":
        case "Tantan":
        case "Cavaquinho":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("sambaflag", "Master Of Ceremonies", req.Name, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dan\u00E7a das Sombras Hair":
        case "Dan\u00E7a das Sombras Locks":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("sambaflag", "Flag Bearer", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SambasFlagMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
