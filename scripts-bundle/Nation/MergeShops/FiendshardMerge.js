// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/FiendshardMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Nation/Fiendshard.js");
if (typeof Include === "function") Include("Story/Nation/Originul.js");

var FiendshardMerge = globalThis.FiendshardMerge = class FiendshardMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Fiendshard() { return __singleton("Fiendshard_Story"); }
  set Fiendshard(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Shard of the Shard", "Void General Surveillance "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("fiendshard", 1965, findIngredients, buyOnlyThis, buyMode);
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
        case "Shard of the Shard":
          __self.Fiendshard.Fiendshard_QuestlineP1();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7901);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("fiendshard", "r9", "Left", 15, "Piece of the Shard");
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Void General Surveillance":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("Fiendshard", "Dirtlicker", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendshardMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
