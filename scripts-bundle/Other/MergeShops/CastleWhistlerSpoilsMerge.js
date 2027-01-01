// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CastleWhistlerSpoilsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CastleWhistlerSpoilsMerge = globalThis.CastleWhistlerSpoilsMerge = class CastleWhistlerSpoilsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Pigment Powder", "Armorial Crown", "Winter\u0027s Dirge", "Midsummer Rhapsody"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    Core.Logger("Good luck killing \u0022King of the Dark\u0022... he hurts after awhile :D.");
    this.Adv.StartBuyAllMerge("castlewhistler", 2607, findIngredients, buyOnlyThis, buyMode);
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
        case "Pigment Powder":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          if (!Bot.Quests.IsUnlocked(10337)) {
            Core.Logger("unlocking farming quest for \u0022Pigment Powder\u0022");
            Core.EnsureAccept(10336);
            Core.HuntMonster("castlewhistler", "King of the Dark", "King\u0027s Pigment");
            Core.EnsureComplete(10336);
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Pigment Powder");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(10337);
            Core.HuntMonster("castlewhistler", "King of the Dark", "King\u0027s Varnish");
            Core.EnsureComplete(10337);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Winter\u0027s Dirge":
        case "Midsummer Rhapsody":
        case "Armorial Crown":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Armorial Crown", "Winter\u0027s Dirge", "Midsummer Rhapsody");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("castlewhistler", "King of the Dark", req.Name, quant, req.Temp);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CastleWhistlerSpoilsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
