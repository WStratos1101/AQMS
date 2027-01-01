// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SeaVoiceMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var SeaVoiceMerge = globalThis.SeaVoiceMerge = class SeaVoiceMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    this.ProtectRequiredItems();
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  ProtectRequiredItems() {
    let items = ["Algal Bloom", "Bioluminessence", "Dark Elf Pearl", "Glaucus Mystic", "Water Elf Pearl", "Water Elf Antler", "Glaucus Companion", "Sundered Tentacle", "Calamity Atlanticus Trident", "Glaucus Sage", "Midnight Glaucus Mystic", "Midnight Glaucus Sage"];
    for (const item of __iter(items)) {
      if (!(Core.BankingBlackList || []).includes(item)) {
        (Core.BankingBlackList.push(item));
      }
    }
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ProtectRequiredItems();
    this.Adv.StartBuyAllMerge("seavoice", 2320, findIngredients, buyOnlyThis, buyMode);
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
        case "Bioluminessence":
        case "Calamity Atlanticus Trident":
        case "Glaucus Mystic":
        case "Glaucus Companion":
          Core.FarmingLogger(req.Name, req.Quantity);
          __self.AttackVoiceInTheSea(req.Name, quant);
          break;
        case "Dark Elf Pearl":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9339);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("trenchobserve", "Lady Noelle", "Noelle\u0027s Brooch", false);
            Core.HuntMonster("trenchobserve", "Sea Spirit", "Green Sea Jelly", 2, false);
            Core.HuntMonster("trenchobserve", "Necro Adipocere", "Elf Adipocere", false);
            Core.EnsureComplete(9339);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Water Elf Pearl":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9302);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("midnightzone", "Shadow Viscera", "Fleshy Shadows", 8, false);
            Core.HuntMonster("midnightzone", "Venerated Wraith", "Wraith Memento", 8, false);
            Core.HuntMonster("midnightzone", "Sparagmos", "Memory Card", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Water Elf Antler":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9316);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("abyssalzone", "The Ashray", "Ashray Artifacts", false);
            Core.HuntMonster("abyssalzone", "Necro Adipocere", "Adipocere Antler", 3, false);
            Core.HuntMonster("abyssalzone", "Foam Scavenger", "Scavenger Foam", 6, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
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
      }
    }
  }
  AttackVoiceInTheSea(itemName, quant) {
    let disableBestGear = null;
    let PossibleSoloClasses = ["ArchPaladin"];
    let bestGearDisabled = (Core.CBOBool("DisableBestGear", null) && disableBestGear);
    if ((!bestGearDisabled && !Core.CheckInventory(PossibleSoloClasses, true))) {
      Core.Logger("ArchPaladin not owned. Continuing with configured Solo class.");
    }
    Core.RegisterQuests(9349);
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Algal Bloom", itemName);
    Core.Unbank("Algal Bloom", itemName);
    this.Adv.GearStore(true);
    let selectedClass = (Bot.Player.CurrentClass?.Name);
    if (!bestGearDisabled) {
      (selectedClass = (((PossibleSoloClasses || []).find((className => ((Bot.Inventory.Items || []).some((item => (item.Name === className))) || (Bot.Bank.Items || []).some((item => (item.Name === className)))))) ?? null) ?? selectedClass));
    }
    if ((!(selectedClass) || String(selectedClass).trim().length === 0)) {
      Core.Logger("No soloing class found and nothing equipped; aborting SeaVoice.");
      return;
    }
    Core.Logger(`Fighting Voice in the Sea with ${selectedClass}`);
    this.Adv.SmartEnhance(selectedClass);
    Core.Equip(selectedClass);
    this.AOR.FightVoiceInTheSea(itemName, quant);
    this.Adv.GearStore(true, true);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SeaVoiceMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
