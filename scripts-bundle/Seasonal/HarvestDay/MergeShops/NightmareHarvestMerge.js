// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/NightmareHarvestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var NightmareHarvestMerge = globalThis.NightmareHarvestMerge = class NightmareHarvestMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Earplug "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("gothicdream")) {
      return;
    }
    (this.Adv.MergeItemisinShopExceptions.push("Gothic Textile"));
    this.Adv.StartBuyAllMerge("gothicdream", 1939, findIngredients, buyOnlyThis, ["Gothic Textile"], buyMode);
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
        case "Gothic Textile":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7795);
            Core.HuntMonster("gothicdream", "Bat Garland", "Bats Chased Out", 8);
            Core.HuntMonster("gothicdream", "Ice Scream", "Ice Scream Mopped Up", 8);
            Core.HuntMonster("gothicdream", "Spooky Lantern", "Lantern Pieces Doomba\u0027d", 8);
            Core.EnsureComplete(7795);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Earplug":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7808);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("memetnightmare", "Fire Cyclone", "Cyclones Subdued", 8);
            Core.HuntMonster("memetnightmare", "Burning Ember", "Embers Smothered", 8);
            Core.HuntMonster("memetnightmare", "Cannibal Mermaid", "Mermaids Dispersed", 8);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NightmareHarvestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
