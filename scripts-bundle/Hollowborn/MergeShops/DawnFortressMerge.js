// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/DawnFortressMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DawnFortressMerge = globalThis.DawnFortressMerge = class DawnFortressMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Grace Orb", "Vindicator Badge", "Vindicator Soldier\u0027s Hair", "Vindicator Scout\u0027s Bow", "Blessed Sigil of Vindication", "Hammer of Vindication", "Hammers of Vindication", "Hollow Soul", "Bone Dust", "Gilded Scout\u0027s Quiver", "Blessed Rune of Vindication", "Battlegear of Vindication"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("neofortress", 2300, findIngredients, buyOnlyThis, buyMode);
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
        case "Grace Orb":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9291);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("neofortress", "Vindicator Recruit", "Grace Extracted", 20, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Vindicator Badge":
          Core.FarmingLogger(req.Name, quant);
          Bot.Quests.UpdateQuest(8297);
          Core.RegisterQuests(8299);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("trygve", "r3", "Left", "Blood Eagle", "Eagle Heart", 8);
            Core.KillMonster("trygve", "r4", "Left", "Rune Boar", "Boar Heart", 8);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("trygve", "Gramiel", "Vindicator Seal");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Vindicator Soldier\u0027s Hair":
          Core.HuntMonster("neofortress", "Vindicator Soldier", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Vindicator Scout\u0027s Bow":
          Core.HuntMonster("neofortress", "Vindicator Recruit", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blessed Sigil of Vindication":
        case "Hammer of Vindication":
        case "Hammers of Vindication":
          Core.HuntMonster("neofortress", "Vindicator General", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hollow Soul":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAcceptmultiple([7553, 7555]);
            Core.KillMonster("shadowrealm", "r2", "Left", "Gargrowl", "Darkseed", 8, false);
            Core.KillMonster("shadowrealm", "r2", "Left", "Shadow Guardian", "Shadow Medallion", 5, false);
            Core.EnsureComplete(7553);
            Core.EnsureComplete(7555);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Bone Dust":
          __self.Farm.BattleUnderB(req.Name, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gilded Scout\u0027s Quiver":
          Core.HuntMonster("neofortress", "Vindicator Recruit", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blessed Rune of Vindication":
        case "Battlegear of Vindication":
          Core.HuntMonster("neofortress", "Vindicator General", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DawnFortressMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
