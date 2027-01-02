// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/WarTrainingMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Other/WarFuryEmblem.js");
if (typeof Include === "function") Include("Other/Classes/DragonslayerGeneral.js");
if (typeof Include === "function") Include("Story/Lair.js");
if (typeof Include === "function") Include("Other/Armor/FireChampionsArmor.js");

var WarTrainingMerge = globalThis.WarTrainingMerge = class WarTrainingMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Tynd() { return __singleton("CoreSoW"); }
  set Tynd(_v) {}
  get Emblem() { return __singleton("WarfuryEmblem"); }
  set Emblem(_v) {}
  get DSG() { return __singleton("DragonslayerGeneral"); }
  set DSG(_v) {}
  get FCA() { return __singleton("FireChampionsArmor"); }
  set FCA(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...([""] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Tynd.Tyndarius(true);
    this.Adv.StartBuyAllMerge("wartraining", 2035, findIngredients, buyOnlyThis, buyMode);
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
        case "Warfury Emblem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          __self.Emblem.WarfuryEmblemFarm(quant);
          break;
        case "WarFury Soldier\u0027s Morph":
        case "WarFury Soldier\u0027s Armor":
        case "WarFury Soldier\u0027s Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("wartraining", "Varga", req.Name, false);
          break;
        case "Enchanted Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          __self.DSG.EnchantedScaleandClaw(quant, 0);
          break;
        case "Flame-Forged Metal":
          if (!Bot.Quests.IsAvailable(793)) {
            Core.Logger("Legion required.");
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          __self.FCA.FlameForgedMetal(quant);
          break;
        case "Void Scale":
          Core.FarmingLogger(req.Name, quant);
          __self.FCA.VoidScale(quant);
          break;
        case "Dragon Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("lair", "Bronze Draconian", req.Name, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WarTrainingMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
