// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/YokaiTreasureMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var YokaiTreasureMerge = globalThis.YokaiTreasureMerge = class YokaiTreasureMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Wuji Steel", "Mercury Phial", "Tengu Typhoon Cutlass", "Stealthy Sea Hair", "Stealthy Sea Locks", "Stealthy Sea Patch Hair", "Stealthy Sea Patch Locks", "Moonlit Steel Rapier", "Iron Flight Cutlass"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DOY.YokaiTreasure();
    this.Adv.StartBuyAllMerge("yokaitreasure", 2339, findIngredients, buyOnlyThis, buyMode);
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
        case "Wuji Steel":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9406);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("yokaitreasure", "Admiral Zheng", "Shapeshifting Pearl", false);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("yokaitreasure", "Needle Mouth", "Condemned Brand", 4, false);
            Core.HuntMonster("yokaitreasure", "Imperial Warrior", "Imperial Seal", 4, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Mercury Phial":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("yokaitreasure", "Needle Mouth", req.Name, quant, false, false);
          break;
        case "Tengu Typhoon Cutlass":
        case "Moonlit Steel Rapier":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaitreasure", "Admiral Zheng", req.Name, quant, false, false);
          break;
        case "Stealthy Sea Hair":
        case "Stealthy Sea Locks":
        case "Stealthy Sea Patch Hair":
        case "Stealthy Sea Patch Locks":
        case "Iron Flight Cutlass":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("yokaitreasure", "Imperial Warrior", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiTreasureMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
