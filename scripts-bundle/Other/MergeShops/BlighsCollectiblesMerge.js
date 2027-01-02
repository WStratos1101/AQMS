// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BlighsCollectiblesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var BlighsCollectiblesMerge = globalThis.BlighsCollectiblesMerge = class BlighsCollectiblesMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Gold Voucher 100k", "Nova Gemstone"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.ForgeCitrinitas();
    this.Adv.StartBuyAllMerge("forgecitrinitas", 2724, findIngredients, buyOnlyThis, buyMode);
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
        case "Nova Gemstone":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10735);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("forgecitrinitas", "Luma Lifeform", "Lifeform\u0027s Hope", 12, true, false);
            Core.HuntMonster("forgecitrinitas", "Defense Droid", "Droid\u0027s Battery Acid", 9, true, false);
            Core.HuntMonster("forgecitrinitas", "Clematis", "Clematis\u0027 Blood Sample", 1, true, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Gold Voucher 100k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlighsCollectiblesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
