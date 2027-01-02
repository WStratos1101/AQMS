// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/HarleysMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/TrainersStory.js");

var HarleysMerge = globalThis.HarleysMerge = class HarleysMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Harley\u0027s Reinforced Steel"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("trainers", 2572, findIngredients, buyOnlyThis, buyMode);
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
        case "Harley\u0027s Reinforced Steel":
          if (!Core.CheckInventory(["ArchPaladin", "Chaos Avenger", "Verus DoomKnight", "Void Highlord", "Void Highlord (IoDA)"], true)) {
            Core.Logger("These Classes are not required, but making killing the boss... possible atleast solo: AP/VDk/CAV/VHL. if you dont have *any* of them... good luck killing it", "**WARNING**");
            Core.Logger(`Bot will use ${(Bot.Player?.CurrentClass)} to farm Harley's Reinforced Steel`, "WARNING");
          } else {
            for (const ClassName of __iter(["Chaos Avenger", "Verus DoomKnight", "Void Highlord", "Void Highlord (IoDA)", "ArchPaladin"])) {
              if (Core.CheckInventory(ClassName)) {
                Core.Unbank(ClassName);
                Core.Equip(ClassName);
                Core.Logger(`Using ${ClassName} for farming Harley's Reinforced Steel`);
                break;
              }
              continue;
            }
          }
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10177);
          Core.KillMonster("trainers", "r3", "Left", "Warlord Harley", req.Name, req.Quantity);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarleysMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
