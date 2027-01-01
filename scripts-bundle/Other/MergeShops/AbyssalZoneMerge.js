// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/AbyssalZoneMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var AbyssalZoneMerge = globalThis.AbyssalZoneMerge = class AbyssalZoneMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  ScriptMain(Bot) {
    this.ProtectRequiredItems();
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  ProtectRequiredItems() {
    let items = ["Undine Base Scrip", "Water Elf Antler", "Waves of Tumult"];
    for (const item of __iter(items)) {
      if (!(Core.BankingBlackList || []).includes(item)) {
        (Core.BankingBlackList.push(item));
      }
    }
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ProtectRequiredItems();
    this.AOR.AbyssalZone();
    this.Adv.StartBuyAllMerge("abyssalzone", 2304, findIngredients, buyOnlyThis, buyMode);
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
        case "Undine Base Scrip":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("abyssalzone", "Kitefin Shark Bait", req.Name, quant, false, false);
          break;
        case "Water Elf Antler":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.EnsureAccept(9316);
            Core.HuntMonster("abyssalzone", "The Ashray", "Ashray Artifacts", false);
            Core.HuntMonster("abyssalzone", "Necro Adipocere", "Adipocere Antler", 3, false);
            Core.HuntMonster("abyssalzone", "Foam Scavenger", "Scavenger Foam", 6, false);
            Core.EnsureComplete(9316);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Waves of Tumult":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("abyssalzone", "Blighted Water", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AbyssalZoneMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
