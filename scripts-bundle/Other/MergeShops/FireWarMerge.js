// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FireWarMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var FireWarMerge = globalThis.FireWarMerge = class FireWarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DFO() { return __singleton("DragonFableOrigins"); }
  set DFO(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Flame Guardian", "Dragon Flame", "Dragon Eye", "Flame Guardian Helm", "Flame Guardian\u0027s Wrap", "Flame Guardian\u0027s Blade", "Flame Guardian\u0027s Lance", "Flame Guardian\u0027s Blade \u002B Shield", "Flame Guardian\u0027s Accoutrements"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DFO.GreatFireWar();
    this.Adv.StartBuyAllMerge("firewar", 1587, findIngredients, buyOnlyThis, buyMode);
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
        case "Flame Guardian":
        case "Flame Guardian Helm":
        case "Flame Guardian\u0027s Wrap":
        case "Flame Guardian\u0027s Blade":
        case "Flame Guardian\u0027s Lance":
        case "Flame Guardian\u0027s Blade \u002B Shield":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("firewar", 1586, req.Name);
          break;
        case "Dragon Flame":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(6300);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("firewar", "Fire Dragon", "Fire Dragon Slain", 3);
            Core.KillMonster("firewar", "r8", "Left", "Inferno Dragon", "Inferno Dragon Slain", 2);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dragon Eye":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("firewar", "Uriax", "Dragon Eye", quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Flame Guardian\u0027s Accoutrements":
          Core.FarmingLogger(req.Name, quant);
          if (Core.IsMember) {
            __self.Adv.BuyItem("firewar", 1586, "Flame Guardian\u0027s Accoutrements");
          } else {
            Core.Logger("Membership is required.");
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FireWarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
