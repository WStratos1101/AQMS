// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DiogonsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DiogonsMerge = globalThis.DiogonsMerge = class DiogonsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Toxic Gem", "Gamma Toxic Gem"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("ectocave", 2449, findIngredients, buyOnlyThis, buyMode);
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
        case "Toxic Gem":
          Core.FarmingLogger(req.Name, quant);
          __self.FarmToxicGem(quant);
          break;
        case "Gamma Toxic Gem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9751);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Adv.BuyItem("tercessuinotlim", 1951, "Doomatter", false);
            __self.Adv.BuyItem("ectocave", 2449, "Toxian Metal", false);
            __self.FarmToxicGem(5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
  FarmToxicGem(quant = 500) {
    if (Core.CheckInventory("Toxic Gem", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    if (!Core.CheckInventory("Toxian Gas Mask")) {
      Core.Logger("Toxian Gas Mask is not in inventory. Farming it now.");
      Core.AddDrop("Toxian Gas Mask");
      Core.EnsureAccept(9748);
      this.Adv.BuyItem("ectocave", 2449, "Toxian Metal", 3);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("therift", "Noxious Fumes", "Noxious Fumes", 7);
      Core.KillMonster("shadowattack", "r2", "Left", "Toxic Fiend", "Toxic Fiend Blood", 3);
      Core.HuntMonster("ectocave", "Sludge Beast", "Sludge Beast\u0027s Tentacle");
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ectocave", "Ektorax", "Ektorax\u0027s Ectoplasm");
      Core.EnsureComplete(9748);
    }
    Core.RegisterQuests(9750);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Toxic Gem", quant))) {
      Core.HuntMonster("extriki", "Extriki", "Extriki\u0027s Shard", false);
      Bot.Wait.ForPickup("Toxic Gem");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DiogonsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
