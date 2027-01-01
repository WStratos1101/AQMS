// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ChaosMilitiaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");

var ChaosMilitiaMerge = globalThis.ChaosMilitiaMerge = class ChaosMilitiaMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Heroic Berserker", "Militia Merit", "Heroic Berserker Shag", "Heroic Berserker Locks", "Heroic Berserker Skullcap", "Heroic Berserker Blade", "Heroic Berserker Hammer", "Heroic Berserker Axe", "Heroic Berserker Accoutrements", "Darkblood Guards", "Enchanted Dark Blood"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Farm.ChaosREP();
    this.Adv.StartBuyAllMerge("crownsreach", 1890, findIngredients, buyOnlyThis, buyMode);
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
        case "Heroic Berserker":
        case "Heroic Berserker Shag":
        case "Heroic Berserker Locks":
        case "Heroic Berserker Skullcap":
        case "Heroic Berserker Blade":
        case "Heroic Berserker Hammer":
        case "Heroic Berserker Axe":
        case "Heroic Berserker Accoutrements":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("chaosmilitia", "Xiang", req.Name, quant, false, false);
          break;
        case "Militia Merit":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(5775, "citadel", "Inquisitor Guard");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Darkblood Guards":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("falguard", 544, req.Name, quant);
          break;
        case "Enchanted Dark Blood":
          Core.FarmingLogger(req.Name, quant);
          __self.Daily.EnchantedDarkBlood();
          if (!Core.CheckInventory(req.Name, quant)) {
            Core.Logger(`${req.Name} is a daily quest drop, you have ${Bot.Inventory.GetQuantity(req.Name)} out of ${quant}. Run the script again tomorrow.`);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosMilitiaMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
