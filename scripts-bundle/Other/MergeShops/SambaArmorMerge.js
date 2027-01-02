// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SambaArmorMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SambaArmorMerge = globalThis.SambaArmorMerge = class SambaArmorMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Samba Hair", "Samba Outfit!", "Green Dancin\u0027 Feathers Merge", "Purple Dancin\u0027 Feathers Merge"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("bloodtusk", 302, findIngredients, buyOnlyThis, buyMode);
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
        case "Green Dancin\u0027 Feathers Merge":
        case "Samba Hair":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(1180);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("bloodtusk", "Horc Boar Scout", "Boar Bristles", 5);
            Core.HuntMonster("bloodtusk", "Horc Boar Scout", "Boar Bone");
            Core.HuntMonster("bloodtusk", "Jungle Vulture", "Dyed Feathers", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Purple Dancin\u0027 Feathers Merge":
        case "Samba Outfit!":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(1181);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("bloodtusk", "Horc Boar Scout", "Bolt of Cloth", 3);
            Core.HuntMonster("bloodtusk", "Rhison", "Shiny Metal", 3);
            Core.GetMapItem(46408, 10, "bloodtusk");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SambaArmorMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
