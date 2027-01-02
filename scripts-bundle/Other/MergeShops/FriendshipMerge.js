// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FriendshipMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Friendship.js");

var FriendshipMerge = globalThis.FriendshipMerge = class FriendshipMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Fr() { return __singleton("Friendship"); }
  set Fr(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Faded Pigment", "Grapes", "Diamonds"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Fr.CompleteStory();
    this.Adv.StartBuyAllMerge("battleodium", 2236, findIngredients, buyOnlyThis, buyMode);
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
        case "Faded Pigment":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop("Roses", "Strawberries", "Rubies");
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9107);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("battleodium", "Widowing", "Roses", 1, false, false);
            Core.KillMonster("battleodium", "r6", "Left", "*", "Strawberries", 1, false, false);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(76286))) {
              Core.KillMonster("battleodium", "r6", "Left", "*", false);
            }
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Grapes":
        case "Diamonds":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("battleodium", "r6", "Left", "*", req.Name, quant, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FriendshipMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
