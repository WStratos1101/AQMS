// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/EtherstormEvilMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EtherstormEvilMerge = globalThis.EtherstormEvilMerge = class EtherstormEvilMerge {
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
    (Core.BankingBlackList.push(...(["Dark Earth Token", "Dark Water Token", "Dark Fire Token", "Dark Air Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("etherwarevil", 382, findIngredients, buyOnlyThis, buyMode);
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
        case "Dark Earth Token":
        case "Dark Water Token":
        case "Dark Fire Token":
        case "Dark Air Token":
          if (Core.IsMember) {
            Core.FarmingLogger(req.Name, quant);
            Core.RegisterQuests(1718, 1719);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("etherwarevil", "Tainted Emu", "Twisted Emu Feather", 6, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Pelican", "Twisted Pelican Feather", 6, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Hummingbird", "Twisted Hummingbird Feather", 6, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Phoenix", "Twisted Phoenix Feather", 6, true, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.FarmingLogger(req.Name, quant);
            Core.RegisterQuests(1719);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("etherwarevil", "Tainted Emu", "Twisted Emu Feather", 3, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Pelican", "Twisted Pelican Feather", 3, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Hummingbird", "Twisted Hummingbird Feather", 3, true, false);
              Core.HuntMonster("etherwarevil", "Tainted Phoenix", "Twisted Phoenix Feather", 3, true, false);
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
  const __inst = new EtherstormEvilMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
