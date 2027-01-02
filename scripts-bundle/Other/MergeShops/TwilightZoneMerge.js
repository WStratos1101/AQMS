// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TwilightZoneMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var TwilightZoneMerge = globalThis.TwilightZoneMerge = class TwilightZoneMerge {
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
  get AoR() { return __singleton("CoreAOR"); }
  set AoR(_v) {}
  ScriptMain(Bot) {
    this.ProtectRequiredItems();
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  ProtectRequiredItems() {
    let items = ["Undine Visitor Badge", "Sundered Tentacle", "Leviathan Scale"];
    for (const item of __iter(items)) {
      if (!(Core.BankingBlackList || []).includes(item)) {
        (Core.BankingBlackList.push(item));
      }
    }
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ProtectRequiredItems();
    this.AoR.TwilightZone();
    this.Adv.StartBuyAllMerge("twilightzone", 2293, findIngredients, buyOnlyThis, buyMode);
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
        case "Undine Visitor Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("sunlightzone", "Astravian Illusion", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Sundered Tentacle":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9269);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("twilightzone", "Leviathan", "Leviathan Tentacle", 1, true, false);
            Core.HuntMonster("twilightzone", "Decay Spirit", "Decay Essence", 8, true, false);
            Core.HuntMonster("twilightzone", "Ice Guardian", "Tarnished Icicle", 8, true, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Leviathan Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.Logger("Better to use alts to farm it faster.");
          Core.HuntMonster("twilightzone", "Leviathan", "Leviathan Scale", quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TwilightZoneMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
