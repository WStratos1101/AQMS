// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/PortalsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BaseCamp.js");

var PortalsMerge = globalThis.PortalsMerge = class PortalsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  get BC() { return __singleton("BaseCamp"); }
  set BC(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Shadow Breaker", "Banana", "Ingredients?", "Beast Soul", "Undead Energy", "Silver", "Iron Draconian Sword", "Water Draconian Sword", "Venom Draconian Sword", "Mammoth Crusher Blade", "Hydra Scale Piece", "Spear of the Deep One", "Mana Golem\u0027s Core", "1st Lord Of Chaos Helm", "Chaos King Crown", "Chaos Lord Alteon", "Celestial Quintessence", "Binky Companion", "Eternity Blade", "Tainted Soul"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.BC.StoryLine();
    this.Adv.StartBuyAllMerge("basecamp", 2585, findIngredients, buyOnlyThis, buyMode);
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
        case "Golden Shadow Breaker":
          Core.FarmingLogger("Golden Shadow Breaker", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(857);
          Core.HuntMonster("citadel", "Grand Inquisitor", req.Name, quant, req.Temp, false);
          break;
        case "Banana":
          Core.FarmingLogger("Banana", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(52924);
          if (Core.CheckInventory(52924)) {
            Core.Logger("Preselling existing bananas as it can break.. somehow (AE fuckery?)");
            Core.SellItem(52924, true);
          }
          Core.RegisterQuests(7324);
          Core.HuntMonster("arcangrove", "Gorillaphant", req.Name, quant, req.Temp, false);
          break;
        case "Ingredients?":
        case "Binky Companion":
          Core.FarmingLogger("Ingredients?", quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(52925);
          Core.HuntMonster("doomvault", "Binky", req.Name, quant, req.Temp, false, true);
          break;
        case "Iron Draconian Sword":
          Core.FarmingLogger("Iron Draconian Sword", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(571);
          Core.HuntMonster("lair", "Purple Draconian", req.Name, quant, req.Temp, false);
          break;
        case "Water Draconian Sword":
          Core.FarmingLogger("Water Draconian Sword", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(568);
          Core.HuntMonster("lair", "Water Draconian", req.Name, quant, req.Temp, false);
          break;
        case "Venom Draconian Sword":
          Core.FarmingLogger("Venom Draconian Sword", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(570);
          Core.HuntMonster("lair", "Venom Draconian", req.Name, quant, req.Temp, false);
          break;
        case "Spear of the Deep One":
          Core.FarmingLogger("Spear of the Deep One", quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(79498);
          Core.HuntMonster("deepchaos", "Kathool", req.Name, quant, req.Temp, false);
          break;
        case "1st Lord Of Chaos Helm":
          Core.FarmingLogger("1st Lord Of Chaos Helm", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(1173);
          Core.KillEscherion(req.Name, quant, req.Temp, false);
          break;
        case "Chaos King Crown":
        case "Chaos Lord Alteon":
          Core.FarmingLogger("Chaos King Crown", quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(20671);
          Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", req.Name, quant, req.Temp, false);
          break;
        case "Tainted Soul":
          Core.FarmingLogger("Tainted Soul", quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(4960);
          Core.HuntMonster("evilmarsh", "Tainted Soul", req.Name, quant, req.Temp, false);
          break;
        case "Beast Soul":
          if (Core.CheckInventory(req.Name, quant)) {
            break;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.GearStore(false);
          if (Core.CheckInventory("ArchPaladin")) {
            Core.Equip("ArchPaladin");
          } else {
            Core.EquipClass(ClassType.Solo);
          }
          Core.HuntMonster("sevencircleswar", "The Beast", req.Name, quant, false, true);
          __self.Adv.GearStore(true, true);
          break;
        case "Undead Energy":
          __self.Farm.BattleUnderB("Undead Energy", quant);
          break;
        case "Silver":
          __self.Dailies.MineCrafting(["Silver"], quant);
          break;
        case "Mammoth Crusher Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("lair", "Bronze Draconian", req.Name, quant, false, false);
          break;
        case "Hydra Scale Piece":
          Core.HuntMonster("hydrachallenge", "Hydra Head 25", req.Name, quant, false, true);
          break;
        case "Mana Golem\u0027s Core":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("elemental", "Mana Golem", "Mana Golem\u0027s Core", false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Celestial Quintessence":
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("CelestialPast", "Blessed Bear", req.Name, quant, false);
            Core.HuntMonster("CelestialPast", "Blessed Deer", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Eternity Blade":
          Core.EquipClass(ClassType.Solo);
          Core.EnsureAccept(3485);
          Core.HuntMonster("towerofdoom10", "Slugbutter", "Eternity Blade");
          Core.EnsureComplete(3485);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PortalsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
