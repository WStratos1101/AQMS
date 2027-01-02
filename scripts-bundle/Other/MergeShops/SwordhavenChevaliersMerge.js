// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SwordhavenChevaliersMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SwordhavenChevaliersMerge = globalThis.SwordhavenChevaliersMerge = class SwordhavenChevaliersMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Granville Knight\u0027s Crest", "Reginolds Datura Crest", "Volkov Gold Crest"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("swordhavengardens", 2712, findIngredients, buyOnlyThis, buyMode);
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
        case "Granville Knight\u0027s Crest":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10721);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("swordhavengardens", "Swordhaven Knight", "Knight\u0027s Card", 10, true);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Reginolds Datura Crest":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10722);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("swordhavengardens", "Blithe Roses", "Violet Rose Honey", true);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Volkov Gold Crest":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10724);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("swordhavengardens", "Noble Ghost", "Antique Brooch", 14, true);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwordhavenChevaliersMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
