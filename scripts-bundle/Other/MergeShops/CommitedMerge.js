// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CommitedMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Asylum.js");

var CommitedMerge = globalThis.CommitedMerge = class CommitedMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Asylum() { return __singleton("Asylum"); }
  set Asylum(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Crawler Leg", "Zombie Dragon Scale", "De\u0027Sawed\u0027s Stinger "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Asylum.StoryLine();
    this.Adv.StartBuyAllMerge("asylum", 506, findIngredients, buyOnlyThis, buyMode);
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
        case "Crawler Leg":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mirrormaze", "Doom Crawler", req.Name, quant, false);
          break;
        case "Zombie Dragon Scale":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mirrormaze", "Zombie Dragon", req.Name, quant, false);
          break;
        case "De\u0027Sawed\u0027s Stinger":
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("catacombs", "Boss2", "Left", "Dr. De\u0027Sawed", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CommitedMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
