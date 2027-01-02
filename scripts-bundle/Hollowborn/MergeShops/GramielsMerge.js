// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/GramielsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorBadge.js");
if (typeof Include === "function") Include("Hollowborn/Materials/DeathsPower.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GraceOrb.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GramielsEmblem.js");
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorCrest.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");
if (typeof Include === "function") Include("Hollowborn/MergeShops/DawnsanctumMerge.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornVindicator(NonInsignia).js");

var GramielsMerge = globalThis.GramielsMerge = class GramielsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DM() { return __singleton("DawnsanctumMerge"); }
  set DM(_v) {}
  get HBV() { return __singleton("HBVNonInsig"); }
  set HBV(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Trygve\u0027s Testament", "Fortress\u0027 Faith", "Tower\u0027s Trisagion", "Sanctum\u0027s Salvation", "Grandmaster Gramiel", "Grandmaster Gramiel Hair", "Celestial Gramiel Wings", "Gramiel the Graceful\u0027s Insignia", "Gramiel\u0027s Glorified Enoch", "Gramiel\u0027s Emblem", "Dawn Vindicator Castle", "Condensed Grace"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("ultragramielhub", 2593, findIngredients, buyOnlyThis, buyMode);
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
        case "Trygve\u0027s Testament":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("trygve", "Gramiel", req.Name, quant, false, false);
          break;
        case "Fortress\u0027 Faith":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("neofortress", "Vindicator General", req.Name, quant, false, false);
          break;
        case "Tower\u0027s Trisagion":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("neotower", "Vindicator Assassin", req.Name, quant, false, false);
          break;
        case "Sanctum\u0027s Salvation":
        case "Grandmaster Gramiel":
        case "Grandmaster Gramiel Hair":
        case "Celestial Gramiel Wings":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("dawnsanctum", "Grandmaster Gramiel", req.Name, quant, false, false);
          break;
        case "Gramiel the Graceful\u0027s Insignia":
          Core.Logger(`${req.Name} requires army, skipping...`);
          break;
        case "Gramiel\u0027s Glorified Enoch":
        case "Dawn Vindicator Castle":
          __self.DM.BuyAllMerge(req.Name);
          break;
        case "Condensed Grace":
          if (Bot.Quests.IsAvailable(10299)) {
            __self.HBV.GetClass(false, true, quant);
          }
          break;
        case "Gramiel\u0027s Emblem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dawnsanctum", "Celestial Gramiel", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GramielsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
