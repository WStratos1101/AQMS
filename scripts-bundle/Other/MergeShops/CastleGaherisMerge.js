// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CastleGaherisMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var CastleGaherisMerge = globalThis.CastleGaherisMerge = class CastleGaherisMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Gaheris Sigil", "Courtly Mana Scholar Hair", "Courtly Mana Scholar Locks", "Delicate Snowflake Rapier", "Delicate Snowflake Rapiers", "Militis Snowflake Rapier", "Militis Snowflake Rapiers", "Grimoire of Abra-Melin"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.CastleGaheris();
    this.Adv.StartBuyAllMerge("castlegaheris", 2465, findIngredients, buyOnlyThis, buyMode);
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
        case "Gaheris Sigil":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9829);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("castlegaheris", "Glacial Crystal", "Glacial Memory", 30, false);
            Core.HuntMonster("castlegaheris", "Elemental Hybrid", "Hybrid Residue", 9, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("castlegaheris", "Thundersnow Storm", "Thundersnow Sigh", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Courtly Mana Scholar Hair":
        case "Courtly Mana Scholar Locks":
        case "Militis Snowflake Rapier":
        case "Militis Snowflake Rapiers":
        case "Grimoire of Abra-Melin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castlegaheris", "Thundersnow Storm", req.Name, quant, req.Temp, false);
          break;
        case "Delicate Snowflake Rapier":
        case "Delicate Snowflake Rapiers":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castlegaheris", "Glacial Crystal", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CastleGaherisMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
