// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/MergeShops/ManaCradleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var ManaCradleMerge = globalThis.ManaCradleMerge = class ManaCradleMerge {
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
  get SOWM() { return __singleton("CoreSoWMats"); }
  set SOWM(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Willpower", "Garish Remnant", "Prismatic Seams", "Unbound Thread", "Acquiescence", "Elemental Core", "Mainyu Tail", "Mainyu Rune", "Mainyu Wings"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SoW.CompleteCoreSoW();
    this.Adv.StartBuyAllMerge("manacradle", 2242, findIngredients, buyOnlyThis, buyMode);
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
        case "Willpower":
          Core.AddDrop("ShadowFlame Healer", "ShadowFlame Mage");
          __self.SOWM.Willpower(quant);
          break;
        case "Garish Remnant":
          __self.SOWM.GarishRemnant(quant);
          break;
        case "Prismatic Seams":
          __self.SOWM.PrismaticSeams(quant);
          break;
        case "Unbound Thread":
          __self.SOWM.UnboundThread(quant);
          break;
        case "Acquiescence":
          __self.SOWM.Acquiescence(quant);
          break;
        case "Elemental Core":
          __self.SOWM.ElementalCore(quant);
          break;
        case "Mainyu Rune":
        case "Mainyu Wings":
        case "Mainyu Tail":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(Array.from(__self.SoW.MalgorDrops.Concat(__self.SoW.MainyuDrops) || []));
          __self.Adv.GearStore(true);
          Core.UseBossClass();
          Core.HuntMonster("manacradle", "The Mainyu", req.Name, false);
          __self.Adv.GearStore(true, true);
          break;
      }
    }
    Core.ToBank(Array.from(this.SoW.MalgorDrops.Concat(this.SoW.MainyuDrops) || []));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ManaCradleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
