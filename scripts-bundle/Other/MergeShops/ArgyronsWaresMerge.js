// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ArgyronsWaresMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var ArgyronsWaresMerge = globalThis.ArgyronsWaresMerge = class ArgyronsWaresMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Dread Thread", "Abaddon Vertebrae", "Arachnosapien Visage", "Arachnosapien Locks", "Spineback Abaddon Carapace", "Spineback Abaddon Guest", "Spineback Abaddon Guard"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    Core.AddDrop("Dread Thread", "Abaddon Vertebrae", "Arachnosapien Visage", "Arachnosapien Locks", "Spineback Abaddon Carapace");
    this.PreFarm();
    this.Adv.StartBuyAllMerge("abaddoncave", 2626, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Dread Thread":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10427);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("abaddoncave", "Cursed Dreadspider", "Dreadspider Carapace", 9);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Abaddon Vertebrae":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10428);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("abaddoncave", "Spineback Abaddon", "Abaddon Carapace");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Spineback Abaddon Guard":
        case "Spineback Abaddon Guest":
        case "Spineback Abaddon Carapace":
        case "Arachnosapien Locks":
        case "Arachnosapien Visage":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("abaddoncave", "Spineback Abaddon", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gold Voucher 100k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
      }
    }
  }
  PreFarm() {
    if (Core.isCompletedBefore(10427)) {
      return;
    }
    this.Story.KillQuest(10427, "abaddoncave", "Cursed Dreadspider");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArgyronsWaresMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
