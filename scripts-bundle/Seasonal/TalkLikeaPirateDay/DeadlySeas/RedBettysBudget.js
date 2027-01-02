// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DeadlySeas/RedBettysBudget.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DeadlySeas/Deadlyseas.js");

var RedBettysBudget = globalThis.RedBettysBudget = class RedBettysBudget {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DeadlySeas() { return __singleton("Deadlyseas"); }
  set DeadlySeas(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Isthmian Seashell", "Mermaid Hunter Hair", "Mermaid Hunter Locks", "Royal Isthmian Gauntlet", "Royal Isthmian Gauntlets", "Royal Isthmian Wand"] || [])));
    Core.SetOptions();
    this.DeadlySeas.Storyline();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("deadlyseas", 2767, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Isthmian Seashell":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10868 : 10867));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("deadlyseas", "Isthmian Guard", "Guard\u0027s Pearl Polish", 4);
            Core.HuntMonster("deadlyseas", "Isthmian Leviathan", "Leviathan\u0027s Egg", 1);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("deadlyseas", "Isthmian Eel", "Smoked Eel", 9);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Mermaid Hunter Hair":
        case "Mermaid Hunter Locks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("deadlyseas", "Mermaid Hunter", req.Name, quant, req.Temp);
          break;
        case "Royal Isthmian Gauntlet":
        case "Royal Isthmian Gauntlets":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deadlyseas", "Isthmian Leviathan", req.Name, quant, req.Temp);
          break;
        case "Royal Isthmian Wand":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deadlyseas", "Isthmian Guard", req.Name, quant, req.Temp);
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
  const __inst = new RedBettysBudget();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
