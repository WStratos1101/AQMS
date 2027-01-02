// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/MeateorShardMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MeateorShardMerge = globalThis.MeateorShardMerge = class MeateorShardMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Meateor Shard", "Cutie Cow Pet", "ChickenCow Teeth", "Silver Savior of Battleon", "Illustrious Savior of Battleon", "Armored Defender of Battleon", "Armored Victor of Battleon", "Silver Defender\u0027s Helm", "Silver Savior\u0027s Visor", "Silver Savior\u0027s Magical Wrap", "Illustrious Defender Pet", "Illustrious Savior\u0027s Blade", "Illustrious Savior\u0027s Blades", "Silver Victor\u0027s Hammer", "Silver Victor\u0027s Hammers"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("meateortown", 2128, findIngredients, buyOnlyThis, buyMode);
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
        case "Meateor Shard":
        case "Cutie Cow Pet":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("meateortown", "Giant ChickenCow", req.Name, quant, false, false);
          break;
        case "ChickenCow Teeth":
        case "Silver Savior of Battleon":
        case "Illustrious Savior of Battleon":
        case "Armored Defender of Battleon":
        case "Armored Victor of Battleon":
        case "Silver Defender\u0027s Helm":
        case "Silver Savior\u0027s Visor":
        case "Silver Savior\u0027s Magical Wrap":
        case "Illustrious Defender Pet":
        case "Illustrious Savior\u0027s Blade":
        case "Illustrious Savior\u0027s Blades":
        case "Silver Victor\u0027s Hammer":
        case "Silver Victor\u0027s Hammers":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          if (!Core.isCompletedBefore(8612)) {
            Core.EnsureAccept(8612);
            Core.HuntMonster("meateortown", "Giant ChickenCow", "ChickenCow Tamed");
            Core.EnsureComplete(8612);
          }
          Core.RegisterQuests(8613);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("meateortown", "Spicy ChickenCow");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MeateorShardMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
