// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/HollowbornMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var HollowbornMerge = globalThis.HollowbornMerge = class HollowbornMerge {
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
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Hollowborn Adept", "Hollowborn Spirit", "Hollowborn Spite", "Hollowborn Locks", "Hollowborn Shag", "Hollowborn Blades", "Hollowborn Cleaver", "Hollowborn Executioner\u0027s Axe", "Druidic Soothsayer", "Druidic Soothsayer\u0027s Antlered Skull", "Druidic Soothsayer\u0027s Hooded Visage", "Druidic Soothsayer Hood", "Druidic Soothsayer\u0027s Runed Cape", "Druidic Soothsayer\u0027s Cape", "Druidic Soothsayer\u0027s Runes", "Druidic Soothsayer\u0027s Burning Cape", "Druidic Soothsayer\u0027s Burning Aura", "Druidic Soothsayer Rune Gate", "Druidic Soothsayer Staff", "Druidic Soothsayer Spike", "Druidic Soothsayer Spikes", "Druidic Soothsayer Gauntlet"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("hbchallenge", 1887, findIngredients, buyOnlyThis, buyMode);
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
        case "Hollowborn Adept":
        case "Hollowborn Locks":
        case "Hollowborn Shag":
        case "Hollowborn Blades":
        case "Hollowborn Cleaver":
        case "Hollowborn Executioner\u0027s Axe":
          Core.HuntMonster("hbchallenge", "Shadow Rider", req.Name, false);
          break;
        case "Hollowborn Spirit":
        case "Hollowborn Spite":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7548);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("hbchallenge", "Enter", "Spawn", "Hollowborn Tamer", "Hollowborn Tamer Defeated", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Druidic Soothsayer":
        case "Druidic Soothsayer\u0027s Antlered Skull":
        case "Druidic Soothsayer Hood":
        case "Druidic Soothsayer\u0027s Hooded Visage":
        case "Druidic Soothsayer\u0027s Runed Cape":
        case "Druidic Soothsayer\u0027s Cape":
        case "Druidic Soothsayer\u0027s Runes":
        case "Druidic Soothsayer\u0027s Burning Aura":
        case "Druidic Soothsayer\u0027s Burning Cape":
        case "Druidic Soothsayer Rune Gate":
        case "Druidic Soothsayer Staff":
        case "Druidic Soothsayer Spike":
        case "Druidic Soothsayer Spikes":
        case "Druidic Soothsayer Gauntlet":
          __self.Adv.BuyItem(`dragonrune`, 689, req.Name, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowbornMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
