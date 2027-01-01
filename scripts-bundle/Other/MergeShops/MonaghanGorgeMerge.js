// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/MonaghanGorgeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MonaghanGorgeMerge = globalThis.MonaghanGorgeMerge = class MonaghanGorgeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Apocalyptic Nihil Coin", "Trickster\u0027s Apprentice", "Dark Omen Trickster Morph", "Dark Omen Trickster Hair", "Dark Omen Trickster Visage", "Dark Omen Trickster Locks", "Dark Omen Cards", "Dark Omen Card Familiar", "Trickster\u0027s Dark Omen", "Dark Omen Barb", "Dark Omen Barbs", "Dark Omen Trick Card", "Trickster\u0027s Hidden Grin"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("monaghangorge", 2499, findIngredients, buyOnlyThis, buyMode);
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
        case "Apocalyptic Nihil Coin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(9929, "monaghangorge", "Trickster Duartaine");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Trickster\u0027s Apprentice":
        case "Dark Omen Trickster Morph":
        case "Dark Omen Trickster Hair":
        case "Dark Omen Trickster Visage":
        case "Dark Omen Trickster Locks":
        case "Dark Omen Cards":
        case "Dark Omen Card Familiar":
        case "Trickster\u0027s Dark Omen":
        case "Dark Omen Barb":
        case "Dark Omen Barbs":
        case "Dark Omen Trick Card":
        case "Trickster\u0027s Hidden Grin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("monaghangorge", "Trickster Duartaine", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MonaghanGorgeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
