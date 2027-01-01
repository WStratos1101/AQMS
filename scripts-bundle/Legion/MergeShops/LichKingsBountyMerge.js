// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/LichKingsBountyMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var LichKingsBountyMerge = globalThis.LichKingsBountyMerge = class LichKingsBountyMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Ice Spike", "Sapphire Orb", "Ice Splinter", "Necrotic Orb"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("frozenlair", 1658, findIngredients, buyOnlyThis, buyMode);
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
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Ice Spike":
        case "Ice Splinter":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("frozenlair", "Frozen Legionnaire", req.Name, quant, false, false);
          break;
        case "Sapphire Orb":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Dodge);
          Core.HuntMonster("frozenlair", "Legion Lich Lord", req.Name, quant, false, false);
          Core.EquipClass(ClassType.Solo);
          break;
        case "Necrotic Orb":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("frozenlair", "Lich Lord", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LichKingsBountyMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
