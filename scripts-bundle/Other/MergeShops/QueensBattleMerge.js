// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/QueensBattleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/OrbHunt.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/QueenBattle.js");

var QueensBattleMerge = globalThis.QueensBattleMerge = class QueensBattleMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get QB() { return __singleton("QueenBattle"); }
  set QB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Severed Tentacle", "1st Hero of Balance", "1st Hero of Balance Hood", "1st Hero of Balance Cloak", "Good Hero of Balance", "Good Hero of Balance Morph", "Evil Hero of Balance", "Evil Hero of Balance Morph", "3rd Hero of Balance", "3rd Hero of Balance Locks", "3rd Hero of Balance Scarf", "3rd Hero of Balance Daggers", "3rd Hero of Balance Dirk", "4th Hero of Balance", "4th Hero of Balance Cloak", "5th Hero of Balance", "5th Hero of Balance Morph", "5th Hero of Balance Wings", "7th Hero of Balance", "7th Hero of Balance Morph"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.QB.StoryLine();
    this.Adv.StartBuyAllMerge("queenbattle", 2061, findIngredients, buyOnlyThis, buyMode);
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
        case "Severed Tentacle":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8362);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("queenbattle", "Proto Chaos Champion", "Proto Chaos Champion Redefeated", false);
            Core.HuntMonster("queenbattle", "Queen of Monsters", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "1st Hero of Balance":
        case "1st Hero of Balance Hood":
        case "1st Hero of Balance Cloak":
        case "Good Hero of Balance":
        case "Good Hero of Balance Morph":
        case "Evil Hero of Balance":
        case "Evil Hero of Balance Morph":
        case "3rd Hero of Balance":
        case "3rd Hero of Balance Locks":
        case "3rd Hero of Balance Scarf":
        case "3rd Hero of Balance Daggers":
        case "3rd Hero of Balance Dirk":
        case "4th Hero of Balance":
        case "4th Hero of Balance Cloak":
        case "5th Hero of Balance":
        case "5th Hero of Balance Morph":
        case "5th Hero of Balance Wings":
        case "7th Hero of Balance":
        case "7th Hero of Balance Morph":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("queenbattle", "Queen of Monsters", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QueensBattleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
