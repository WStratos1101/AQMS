// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/EtherstormGoodMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EtherstormGoodMerge = globalThis.EtherstormGoodMerge = class EtherstormGoodMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Water Defender Token", "Fire Defender Token", "Earth Defender Token", "Air Defender Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("etherwargood", 378, findIngredients, buyOnlyThis, buyMode);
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
        case "Water Defender Token":
        case "Fire Defender Token":
        case "Earth Defender Token":
        case "Air Defender Token":
          if (Core.IsMember) {
            Core.FarmingLogger(req.Name, quant);
            Core.RegisterQuests(1716, 1717);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("etherwargood", "Tainted Emu", "Twisted Emu Feather", 6, true, false);
              Core.HuntMonster("etherwargood", "Tainted Pelican", "Twisted Pelican Feather", 6, true, false);
              Core.HuntMonster("etherwargood", "Tainted Hummingbird", "Twisted Hummingbird Feather", 6, true, false);
              Core.HuntMonster("etherwargood", "Tainted Phoenix", "Twisted Phoenix Feather", 6, true, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.FarmingLogger(req.Name, quant);
            Core.RegisterQuests(1717);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("etherwargood", "Tainted Emu", "Twisted Emu Feather", 3, true, false);
              Core.HuntMonster("etherwargood", "Tainted Pelican", "Twisted Pelican Feather", 3, true, false);
              Core.HuntMonster("etherwargood", "Tainted Hummingbird", "Twisted Hummingbird Feather", 3, true, false);
              Core.HuntMonster("etherwargood", "Tainted Phoenix", "Twisted Phoenix Feather", 3, true, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EtherstormGoodMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
