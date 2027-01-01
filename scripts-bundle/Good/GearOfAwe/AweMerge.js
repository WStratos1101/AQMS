// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/AweMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/ArmorOfAwe.js");

var AweMerge = globalThis.AweMerge = class AweMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Awe() { return __singleton("CoreAwe"); }
  set Awe(_v) {}
  get AoA() { return __singleton("ArmorOfAwe"); }
  set AoA(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Aura of Awe", "Blade of Awe", "Staff of Awe", "Spear of Awe", "Dagger of Awe", "Guardian Patent", "Guardian Dragon Pet", "Baby Red Dragon", "Armor of Awe", "Cape of Awe"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Farm.BladeofAweREP();
    this.Adv.StartBuyAllMerge("museum", 632, findIngredients, buyOnlyThis, buyMode);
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
        case "Aura of Awe":
          if (!Core.IsMember) {
            Core.Logger("You need to be member.");
            break;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(2939);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("crashsite", "Mithril Man", "Evolution Of Awe", 13, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Blade of Awe":
        case "Spear of Awe":
        case "Dagger of Awe":
        case "Staff of Awe":
        case "Guardian Dragon Pet":
          __self.Adv.BuyItem("museum", 631, req.Name);
          break;
        case "Guardian Patent":
          if ((Bot.Flash.GetGameObject("world.myAvatar.objData.intAQ") > 0)) {
            __self.Adv.BuyItem("museum", 53, "Guardian Patent");
            break;
          } else {
            Core.Logger("Active Aq Guardian Acc Required for this Item.");
          }
          break;
        case "Baby Red Dragon":
          __self.Adv.BuyItem("AriaPet", 12, req.Name);
          break;
        case "Armor of Awe":
          __self.AoA.GetArmor();
          break;
        case "Cape of Awe":
          __self.Awe.GetAweRelic("Cape", 4178, 1, 1, "doomvault", "Binky");
          __self.Adv.BuyItem("museum", 1129, "Cape of Awe");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AweMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
