// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/LibrarysLostandFoundMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LibrarysLostandFoundMerge = globalThis.LibrarysLostandFoundMerge = class LibrarysLostandFoundMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Argus\u0027 Iris", "Underworld Linen", "River Glowstone", "Teacup Mace", "Oizys\u0027 Forgotten Memory", "Unholy Incantation"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("legionlibrary", 2563, findIngredients, buyOnlyThis, buyMode);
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
        case "Argus\u0027 Iris":
          __self.Iris(quant);
          break;
        case "Underworld Linen":
          __self.Linen(quant);
          break;
        case "River Glowstone":
          __self.Glowstone(quant);
          break;
        case "Teacup Mace":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("junkhoard", "Junk Golem", req.Name, quant, false, false);
          break;
        case "Oizys\u0027 Forgotten Memory":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest(10621, ["lethe", "Oizys", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Unholy Incantation":
          __self.UnholyIncantation(quant);
          break;
      }
    }
  }
  Iris(quant = 1000) {
    Core.FarmingLogger("Argus\u0027 Iris", quant);
    Core.AddDrop("Argus\u0027 Iris");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Argus\u0027 Iris", quant))) {
      Core.HuntMonsterQuest(10097, ["phlegethon", "Argus Panoptes", ClassType.Solo]);
      Bot.Wait.ForPickup("Argus\u0027 Iris");
    }
  }
  Linen(quant = 1000) {
    Core.FarmingLogger("Underworld Linen", quant);
    Core.AddDrop("Underworld Linen");
    if (!Core.isCompletedBefore(10098)) {
      Core.HuntMonsterQuest(10098, ["dagefortress", "Scorned Knight", ClassType.Farm]);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Underworld Linen", quant))) {
      Core.EnsureAccept(10099);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("judgement", "Minos", "Minos\u0027 Scylla");
      Core.HuntMonster("judgement", "Rhadamanthys", "Rhadamanthys\u0027 Asterion");
      Core.HuntMonster("judgement", "Aeacus", "Aeacus\u0027 Marrow");
      Core.EnsureComplete(10099);
      Bot.Wait.ForPickup("Underworld Linen");
    }
  }
  Glowstone(quant = 1000) {
    Core.FarmingLogger("River Glowstone", quant);
    Core.AddDrop("River Glowstone");
    if (!Core.isCompletedBefore(10098)) {
      this.Linen(1);
    }
    if (!Core.isCompletedBefore(10100)) {
      Core.HuntMonsterQuest(10100, ["Phlegethon ", "Cerberus Pup", ClassType.Farm]);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("River Glowstone", quant))) {
      Core.HuntMonsterQuest(10101, ["styx", "Styx Hydra", ClassType.Solo]);
      Bot.Wait.ForPickup("River Glowstone");
    }
  }
  UnholyIncantation(quant = 1000) {
    Core.FarmingLogger("Unholy Incantation", quant);
    Core.AddDrop("Unholy Incantation");
    if (!Core.isCompletedBefore(10101)) {
      this.Glowstone(1);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unholy Incantation", quant))) {
      Core.HuntMonsterQuest(10622, ["lethe", "Mourner", ClassType.Solo]);
      Bot.Wait.ForPickup("Unholy Incantation");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LibrarysLostandFoundMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
