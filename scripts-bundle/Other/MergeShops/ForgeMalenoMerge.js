// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ForgeMalenoMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var ForgeMalenoMerge = globalThis.ForgeMalenoMerge = class ForgeMalenoMerge {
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
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Yew Ember", "Black Flame of Maleno", "Shadowbrand\u0027s Edge", "Shadowbrand\u0027s Edges", "Blackfire Halberd", "Nightcleaver", "Nightcleavers", "Maleno Obsidian", "Drow Silver", "Maleno\u0027s Fang", "Maleno\u0027s Fangs"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.MountMaleno();
    this.Adv.StartBuyAllMerge("mountmaleno", 2615, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      let quant = __self.Adv.externalQuant;
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Black Flame of Maleno":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          let questID = 10369;
          if (Core.IsMember) {
            (questID = 10370);
          }
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(questID);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("mountmaleno", "Draconian Bandit", "Lapis Infernalis", 9);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("mountmaleno", "Maleno Elemental", "Plumbago", 3);
            Core.HuntMonster("mountmaleno", "Idalion", "Powder of Algaroth");
            Core.EnsureComplete(questID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Shadowbrand\u0027s Edge":
        case "Shadowbrand\u0027s Edges":
        case "Blackfire Halberd":
        case "Nightcleaver":
        case "Nightcleavers":
        case "Maleno\u0027s Fang":
        case "Maleno\u0027s Fangs":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mountmaleno", "Idalion", req.Name, quant, false, false);
          break;
        case "Yew Ember":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("warwickforest", "Rubedo Elemental", req.Name, quant, false);
          break;
        case "Maleno Obsidian":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Maleno Elemental", req.Name, quant, false, false);
          break;
        case "Drow Silver":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Drow Soldier", req.Name, quant, false, false);
          break;
        case "Steel Ingot":
          Core.RegisterQuests((Core.IsMember ? 10358 : 10357));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("thelimacity", "Flame of Maleno", "Melano Flicker");
            Core.HuntMonster("thelimacity", "Maleno Elemental", "Elemental Ferrum", 3);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("thelimacity", "Maleno Match", "Ferrum Blood", 12);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ForgeMalenoMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
