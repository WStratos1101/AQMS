// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FestivalofVictorsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/VictorMatsuri.js");

var FestivalofVictorsMerge = globalThis.FestivalofVictorsMerge = class FestivalofVictorsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get VM() { return __singleton("VictorMatsuri"); }
  set VM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Jade Silk", "Crimson Silk", "Midnight Silk", "Stellar Wish"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.VM.Storyline(true);
    this.Adv.StartBuyAllMerge("victormatsuri", 2592, findIngredients, buyOnlyThis, buyMode);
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
        case "Jade Silk":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10292, ["victormatsuri", "Narcis Arrhythmia", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Crimson Silk":
        case "Midnight Silk":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10290, ["victormatsuri", "Kitsune Himawari", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Stellar Wish":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10788, "victormatsuri", "Doomknight Prince");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FestivalofVictorsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
