// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ThelimaJewelersMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Evil/ShadowFallMerge.js");

var ThelimaJewelersMerge = globalThis.ThelimaJewelersMerge = class ThelimaJewelersMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get SFM() { return __singleton("ShadowFallMerge"); }
  set SFM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Mystic Topaz", "Dwarven Gold", "Maleno Obsidian", "Drow Silver", "Dwarven Emerald", "Drow Amethyst", "Silver Claymore", "Necrotized Claymore", "Stark\u0027s Ice", "Grave Terror", "The Unholy", "Heavy Holy Blade", "Blade of the Desert Dunes"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.ThelimaCity();
    this.Adv.StartBuyAllMerge("thelimacity", 2616, findIngredients, buyOnlyThis, buyMode);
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
        case "Mystic Topaz":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Noelle Knight", req.Name, quant, false, false);
          break;
        case "Dwarven Gold":
        case "Dwarven Emerald":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Dwarven Aegis", req.Name, quant, false, false);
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
        case "Drow Amethyst":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Drow Soldier", req.Name, quant, false, false);
          break;
        case "Silver Claymore":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(739);
            while ((!Bot.ShouldStop() && !Core.CheckInventory("Racing Trophy", 20))) {
              Core.ChainComplete(746);
            }
            Core.HuntMonster("table", "Roach", "Gold Roach Antenna", 10);
            Core.EnsureCompleteChoose(739, [req.Name]);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Necrotized Claymore":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.Logger("Cannot Get Item, requires manual pvp.");
          break;
        case "Stark\u0027s Ice":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("blindingsnow", 236, req.Name, quant);
          break;
        case "Grave Terror":
        case "The Unholy":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.SFM.BuyAllMerge(req.Name);
          break;
        case "Heavy Holy Blade":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("necropolis", 408, req.Name, quant);
          break;
        case "Blade of the Desert Dunes":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("sandsea", 242, req.Name, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThelimaJewelersMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
