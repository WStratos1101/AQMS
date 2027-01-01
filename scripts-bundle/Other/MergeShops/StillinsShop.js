// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/StillinsShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/KiyametGrove.js");

var StillinsShop = globalThis.StillinsShop = class StillinsShop {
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
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Kiyamet() { return __singleton("KiyametGrove"); }
  set Kiyamet(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Apocalyptic Colossus Guard", "Apocalyptic Student\u2019s Hair", "Apocalyptic Student\u2019s Locks", "Apocalyptic Student\u2019s Mistake", "Azure Rune", "Golem Hand Gauntlets"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Kiyamet.Storyline();
    this.Adv.StartBuyAllMerge("kiyametgrove", 2806, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Apocalyptic Colossus Guard":
        case "Apocalyptic Student\u2019s Hair":
        case "Apocalyptic Student\u2019s Locks":
        case "Apocalyptic Student\u2019s Mistake":
        case "Golem Hand Gauntlets":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("kiyametgrove", "Overcharged Colossus", req.Name, quant, req.Temp);
          break;
        case "Azure Rune":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10937);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("kiyametgrove", "Overcharged Colossus", "Overcharged Golem Stone", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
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
  const __inst = new StillinsShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
