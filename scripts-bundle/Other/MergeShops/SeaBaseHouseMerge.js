// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SeaBaseHouseMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var SeaBaseHouseMerge = globalThis.SeaBaseHouseMerge = class SeaBaseHouseMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Sun Zone Chit", "Undine Visitor Badge", "Undine Base Scrip", "Sundered Tentacle", "Leviathan Scale", "Water Elf Pearl", "Undine Coffee Table", "Scattered Bones", "Experimentation Chair", "Sleeping Monitor", "Water Temple Pedestal", "Ascending Kathool Tentacle", "Ashray Trench Pedestal"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AoR.DeepWater();
    this.Adv.StartBuyAllMerge("twilightzone", 2289, findIngredients, buyOnlyThis, buyMode);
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
        case "Sun Zone Chit":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9252);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("sunlightzone", "Marine Snow", "Marine Sample", false);
            Core.HuntMonster("sunlightzone", "Infernal Illusion", "Infernal Sample", 10, false);
            Core.HuntMonster("sunlightzone", "Seraphic Illusion", "Seraphic Sample", 10, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Undine Visitor Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("sunlightzone", "Astravian Illusion", req.Name, quant, false, false);
          break;
        case "Undine Base Scrip":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("sunlightzone", "Marine Snow", req.Name, quant, false, false);
          break;
        case "Sundered Tentacle":
          Core.FarmingLogger(req.Name, quant);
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
          break;
        case "Water Elf Pearl":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9302);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("midnightzone", "Shadow Viscera", "Fleshy Shadows", 8, false);
            Core.HuntMonster("midnightzone", "Venerated Wraith", "Wraith Memento", 8, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("midnightzone", "Sparagmos", "Memory Card", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Undine Coffee Table":
        case "Sleeping Monitor":
        case "Water Temple Pedestal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("midnightzone", "Sparagmos", req.Name, quant, false, false);
          break;
        case "Scattered Bones":
        case "Experimentation Chair":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("midnightzone", "Undead Prisoner", req.Name, quant, false, false);
          break;
        case "Ascending Kathool Tentacle":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("abyssalzone", "The Ashray", req.Name, quant, false, false);
          break;
        case "Ashray Trench Pedestal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("trenchobserve", "Lady Noelle", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SeaBaseHouseMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
