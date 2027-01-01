// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/NanurklurkShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Nanurluk.js");

var NanurklurkShop = globalThis.NanurklurkShop = class NanurklurkShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nanurklurk() { return __singleton("Nanurluk"); }
  set Nanurklurk(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Nanurluk Fur", "Nanurluk\u0027s Will Bow", "Nanurluk\u0027s Will Hood", "Snow Moon Aura", "Ursine Guardian Cape"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("nanurluk")) {
      Core.Logger("Map is not in season", true);
      return;
    }
    this.Nanurklurk.Storyline();
    this.Adv.StartBuyAllMerge("nanurluk", 2816, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Nanurluk Fur":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10973);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("nanurluk", "Nanurluk", "Nanurluk Claw", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Nanurluk\u0027s Will Bow":
        case "Nanurluk\u0027s Will Hood":
        case "Snow Moon Aura":
        case "Ursine Guardian Cape":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("nanurluk", "Nanurluk", req.Name, quant, req.Temp);
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NanurklurkShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
