// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/GlacialTombMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var GlacialTombMerge = globalThis.GlacialTombMerge = class GlacialTombMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Frostvale() { return __singleton("CoreFrostvale"); }
  set Frostvale(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Fimbul\u0027s Frost", "Frostguarde Blade", "Frostguarde Blades", "Polaris Duelist Rapier", "Polaris Duelist Rapiers", "Frost Shatter Spear"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Frostvale.GlaceTomb();
    this.Adv.StartBuyAllMerge("glacetomb", 2377, findIngredients, buyOnlyThis, buyMode);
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
        case "Fimbul\u0027s Frost":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9507);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("glacetomb", "Draugr", "Frozen Marrow", 8);
            Core.HuntMonster("glacetomb", "Snow Fairy", "Crystalline Wings", 8);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonsterMapID("glacetomb", 7, "Valedictorian Speech");
          }
          Core.CancelRegisteredQuests();
          break;
        case "Frostguarde Blade":
        case "Frostguarde Blades":
        case "Polaris Duelist Rapiers":
        case "Polaris Duelist Rapier":
        case "Frost Shatter Spear":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("glacetomb", 7, req.Name, 1, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GlacialTombMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
