// Transpiled by AQMS Roslyn AST Transpiler from Chaos/ChampionDrakathMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var ChampionDrakathMerge = globalThis.ChampionDrakathMerge = class ChampionDrakathMerge {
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
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get DAB() { return __singleton("DrakathArmorBot"); }
  set DAB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Champion Drakath Insignia", "Escherion\u0027s Robe", "Vath\u0027s Chaotic Dragonlord Armor", "Chaos Shogun Armor", "Wolfwing Armor", "Discordia Armor", "Ledgermayne", "Tibicenas", "Soul of Chaos Armor", "Iadoa", "Chaos Lionfang Armor", "Chaos Lord Alteon", "Xiang Chaos", "Drakath Armor", "Original Drakath Armor", "Blade of Chaos", "Chaos Avenger\u0027s Greatsword", "Chaos Avenger Armor", "Legendary Sword of Dragon Control", "The Supreme Arcane Staff", "Discordia Rose of Chaos", "Chaos Rose", "Kitsune\u0027s Chaos Mask"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isCompletedBefore(8301)) {
      Core.Logger("Quest \u0022Chaos Avenger Class\u0022 required, gl.. it requires an army");
      return;
    }
    this.LOC.Hero();
    this.Adv.StartBuyAllMerge("championdrakath", 2055, findIngredients, buyOnlyThis, buyMode);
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
        case "Chaos Lord Alteon":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(20671);
          Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", req.Name, quant, req.Temp, false);
          break;
        case "Drakath Armor":
          __self.DAB.DrakathArmorQuest();
          break;
        case "Chaos Avenger Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("championdrakath", 2056, req.Name, quant, false);
          break;
        case "Kitsune\u0027s Chaos Mask":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          __self.FarmKitsunesMask(req.Name);
          break;
        case "Tibicenas":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("djinn", "Tibicenas", req.Name, quant, req.Temp, false);
          break;
        case "Soul of Chaos Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("dreamnexus", "Khasaanda", req.Name, quant, req.Temp, false);
          break;
        case "Iadoa":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
          Core.HuntMonster("timespace", "Chaos Lord Iadoa", req.Name, quant, req.Temp, false);
          break;
        case "Chaos Lionfang Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Bot.Quests.UpdateQuest(2814);
          Core.HuntMonster("stormtemple", "Chaos Lord Lionfang", req.Name, quant, req.Temp, false);
          break;
        case "Chaos Shogun Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.KillKitsune(req.Name, quant, false);
          break;
        case "Wolfwing Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("wolfwing", "Wolfwing", req.Name, quant, req.Temp, false);
          break;
        case "Escherion\u0027s Robe":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.KillEscherion(req.Name, quant, false);
          break;
        case "Champion Drakath Insignia":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.Logger("You have to kill Champion Drakath weekly to get his insignias, use your army to kill it easily");
            return;
          }
          break;
        case "Original Drakath Armor":
          __self.DAB.DrakathOriginalArmor();
          break;
        case "Blade of Chaos":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ultradrakath", "Champion of Chaos", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Xiang Chaos":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          __self.Adv.GearStore(true);
          Core.KillXiang("Xiang Chaos");
          __self.Adv.GearStore(true, true);
          break;
        case "Chaos Avenger\u0027s Greatsword":
          Core.EquipClass(ClassType.Solo);
          __self.Adv.BuyItem("championdrakath", 2056, req.Name);
          break;
        case "Vath\u0027s Chaotic Dragonlord Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.KillVath(req.Name, quant, false);
          break;
        case "Legendary Sword of Dragon Control":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.KillVath(req.Name, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "The Supreme Arcane Staff":
        case "Ledgermayne":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ledgermayne", "Ledgermayne", req.Name, quant, req.Temp, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Discordia Rose of Chaos":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("palooza", "Chaos Lord Discordia", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Discordia Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("palooza", "Discordia", req.Name, quant, req.Temp, false);
          break;
        case "Chaos Rose":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("palooza", "Chaos Lord Discordia", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
  FarmKitsunesMask(item = null) {
    let masks = ((item == null) ? ["Kitsune\u0027s Chaos Mask", "Kitsune\u0027s Mask"] : [item]);
    if (((((item == null) && Core.CheckInventory(masks))) || (((item != null) && Core.CheckInventory(item))))) {
      return;
    }
    (Core.BankingBlackList.push(...(["Lock Spell 1", "Lock Spell 2", "Mystical Chaos Runes", "Spy\u0027s Disclosure", "Bandit\u0027s Map", "Unusual Rocks", "Chaotic Talking Gem", "Kitsune\u0027s Mask", "Kitsune\u0027s Chaos Mask"] || [])));
    Core.AddDrop(["Lock Spell 1", "Lock Spell 2", "Mystical Chaos Runes", "Spy\u0027s Disclosure", "Bandit\u0027s Map", "Unusual Rocks", "Chaotic Talking Gem", "Kitsune\u0027s Mask", "Kitsune\u0027s Chaos Mask"]);
    Core.EquipClass(ClassType.Farm);
    for (const mask of __iter(masks)) {
      if (Core.CheckInventory(mask)) {
        continue;
      }
      Core.FarmingLogger(mask, 1);
      this.EnsureLockSpell2();
      this.EnsureLockSpell1();
      this.Adv.BuyItem("chaosmarsh", 2365, mask);
      Bot.Wait.ForPickup(mask);
    }
  }
  EnsureLockSpell1() {
    if (Core.CheckInventory("Lock Spell 1")) {
      return;
    }
    this.BuyMysticalChaosRunes();
    Core.GetMapItem(12330, 1, "warundead");
  }
  EnsureLockSpell2() {
    if (Core.CheckInventory("Lock Spell 2")) {
      return;
    }
    this.EnsureLockSpell1();
    Core.GetMapItem(12331, 1, "ravenloss");
  }
  BuyMysticalChaosRunes() {
    if (Core.CheckInventory("Mystical Chaos Runes")) {
      return;
    }
    this.EnsureChaoticTalkingGem();
    this.EnsureUnusualRocks();
    this.EnsureBanditsMap();
    this.EnsureSpysDisclosure();
    this.Adv.BuyItem("relativity", 2344, "Mystical Chaos Runes");
    Bot.Wait.ForPickup("Mystical Chaos Runes");
  }
  EnsureSpysDisclosure() {
    if (Core.CheckInventory("Spy\u0027s Disclosure")) {
      return;
    }
    Core.GetMapItem(12221, 1, "museum");
  }
  EnsureBanditsMap() {
    if (Core.CheckInventory("Bandit\u0027s Map")) {
      return;
    }
    Core.HuntMonster("poisonforest", "Bandit", "Bandit\u0027s Map", false);
  }
  EnsureUnusualRocks() {
    if (Core.CheckInventory("Unusual Rocks")) {
      return;
    }
    Core.GetMapItem(12222, 1, "wargrounds");
  }
  EnsureChaoticTalkingGem() {
    if (Core.CheckInventory("Chaotic Talking Gem")) {
      return;
    }
    Core.GetMapItem(12223, 1, "mountainpath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChampionDrakathMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
