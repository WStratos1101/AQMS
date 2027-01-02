// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/IceDungeonMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var IceDungeonMerge = globalThis.IceDungeonMerge = class IceDungeonMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Glacera() { return __singleton("GlaceraStory"); }
  set Glacera(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Icy Token I", "Icy Token II", "Icy Token III", "Icy Token IV", "Warrior of Kyanos", "Glacial Envoy\u0027s Helm", "Glacial Portal", "Glacial Envoy\u0027s Wrap", "Floating Glacial Shards Mace", "Warrior of Kyanos Daggers", "Glacial Envoy\u0027s Buzzcut", "Glacial Envoy\u0027s Locks "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Glacera.IceDungeon();
    this.Adv.StartBuyAllMerge("icedungeon", 1948, findIngredients, buyOnlyThis, buyMode);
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
        case "Icy Token I":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7838);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("icedungeon", "Frosted Banshee", "Frosted Banshee Defeated", 10);
            Core.HuntMonster("icedungeon", "Frozen Undead", "Frozen Undead Defeated", 10);
            Core.HuntMonster("icedungeon", "Ice Symbiote", "Ice Symbiote Defeated", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Icy Token II":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7839);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("icedungeon", "Spirit of Ice", "Spirit of Ice Defeated", 10);
            Core.HuntMonster("icedungeon", "Ice Crystal", "Ice Crystal Defeated", 10);
            Core.HuntMonster("icedungeon", "Frigid Spirit", "Frigid Spirit Defeated", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Icy Token III":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7840);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("icedungeon", "Living Ice", "Living Ice Defeated", 5);
            Core.HuntMonster("icedungeon", "Crystallized Elemental", "Crystallized Elemental Defeated", 5);
            Core.HuntMonster("icedungeon", "Frozen Demon", "Frozen Demon Defeated", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Icy Token IV":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7841);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("icedungeon", "Image of Glace", "Glace\u0027s Approval");
            Core.HuntMonster("icedungeon", "Abel", "Abel\u0027s Approval");
            Core.HuntMonster("icedungeon", "Shade of Kyanos", "Kyanos\u0027 Approval");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Warrior of Kyanos":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("icedungeon", "Shade of Kyanos", req.Name, false);
          break;
        case "Glacial Envoy\u0027s Helm":
        case "Glacial Envoy\u0027s Wrap":
        case "Warrior of Kyanos Daggers":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("icedungeon", "Abel", req.Name, false);
          break;
        case "Glacial Portal":
        case "Floating Glacial Shards Mace":
        case "Glacial Envoy\u0027s Buzzcut":
        case "Glacial Envoy\u0027s Locks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("icedungeon", "Image of Glace", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new IceDungeonMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
