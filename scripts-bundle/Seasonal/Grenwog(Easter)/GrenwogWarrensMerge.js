// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/GrenwogWarrensMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Grenwog(Easter)/GrenWogWarren.js");

var GrenwogWarrensMerge = globalThis.GrenwogWarrensMerge = class GrenwogWarrensMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get GrenWogWarren() { return __singleton("GrenWogWarren"); }
  set GrenWogWarren(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Rubber Egg", "Sugary Egg", "Scaly Egg", "Aged Egg", "Liquid Egg", "Cabdury Egg"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.GrenWogWarren.Storyline();
    this.Adv.StartBuyAllMerge("grenwogwarren", 2571, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      let UseableMonsters = ["Grenwog", "Sugar Grenwog", "Draconic Grenwog", "Jurassic Grenwog", "Elixir Grenwog", "Alpha Cabdury"];
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Rubber Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[0], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Sugary Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[1], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Scaly Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[2], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Aged Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[3], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Liquid Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[4], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Cabdury Egg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("grenwogwarren", UseableMonsters[5], req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GrenwogWarrensMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
