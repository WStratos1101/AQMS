// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/DeleuzeTundraMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");

var DeleuzeTundraMerge = globalThis.DeleuzeTundraMerge = class DeleuzeTundraMerge {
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
  get DT() { return __singleton("DeleuzeTundraStory"); }
  set DT(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Geode of Oblivion", "Outrider\u0027s Broken Blade"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DT.DeleuzeTundra();
    this.Adv.StartBuyAllMerge("deleuzetundra", 2520, findIngredients, buyOnlyThis, buyMode);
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
        case "Geode of Oblivion":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(10033);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("deleuzetundra", "r4", "Left", "Oblivion Magus", "Honeycomb Flesh", 8);
            Core.KillMonster("deleuzetundra", "Enter", "Spawn", "Empty Creature", "Empty Carcass", 8);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("deleuzetundra", "r5", "Left", "Oblivion\u0027s Herald", "Obsidian Bone Shard");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Outrider\u0027s Broken Blade":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("deleuzetundra", "r2", "Left", "Nation Outrider", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeleuzeTundraMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
