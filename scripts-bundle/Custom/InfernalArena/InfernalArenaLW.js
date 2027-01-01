// Transpiled by AQMS Roslyn AST Transpiler from Custom/InfernalArena/InfernalArenaLW.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");

var ClassChoice = globalThis.ClassChoice = { Optimized: 0, ArchPaladin: 1, Void_Highlord: 2, Shaman: 3, Unselected: 4 };
var InfernalArenaLW = globalThis.InfernalArenaLW = class InfernalArenaLW {
  constructor() {
    this.OptionsStorage = "InfernalArenaLW";
    this.DontPreconfigure = true;
    this.MultiOptions = ["Setup", "Farm"];
    this.Setup = [({}), ({}), ({})];
    this.Farm = [({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get _adv() { return __singleton("CoreAdvanced"); }
  set _adv(_v) {}
  get _story() { return __singleton("CoreStory"); }
  set _story(_v) {}
  get _celestialArena() { return __singleton("CelestialArenaQuests"); }
  set _celestialArena(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CelestialArena() { return __singleton("CelestialArenaQuests"); }
  set CelestialArena(_v) {}
  ScriptMain(Bot) {
    ((__c => __c == null ? null : __c.Configure())(Bot.Config));
    Core.SetOptions();
    try {
      this.Run();
    } finally {
      Core.SetOptions(false);
    }
  }
  Run() {
    let classChoice = null;
    let selectedClass = null;
    let selectedFarmCount = this.SelectedFarmCount();
    if ((selectedFarmCount > 1)) {
      Core.Logger("WARNING: Select only one Farm option at a time. Stopping the script.");
      return;
    }
    let farmSelected = (selectedFarmCount === 1);
    this.Story.PreLoad(this);
    if (farmSelected) {
      if (!this.TryGetSelectedClass(null)) {
        return;
      }
      if (!this.PrepareSelectedFarm(classChoice)) {
        return;
      }
      while (!Bot.ShouldStop()) {
        if (!this.RunSelectedFarms(classChoice)) {
          return;
        }
      }
      return;
    }
    if (Core.isCompletedBefore(9377)) {
      return;
    }
    if (!Core.isCompletedBefore(9372)) {
      this.CelestialArena.DoAll();
      this.CompleteStandardFights();
    }
    if (!Core.isCompletedBefore(9372)) {
      return;
    }
    if (!this.TryGetSelectedClass(null)) {
      return;
    }
    this.CompleteProgression(selectedClass);
  }
  CompleteStandardFights() {
    this.Story.KillQuest(9356, "infernalarena", "Infernal Mage");
    this.Story.KillQuest(9357, "infernalarena", "Infernal Revenger");
    this.Story.KillQuest(9358, "infernalarena", "Infernal Harbinger");
    this.Story.KillQuest(9359, "infernalarena", "First Fallen");
    this.Story.KillQuest(9360, "infernalarena", "Fallen Warlord");
    this.Story.KillQuest(9361, "infernalarena", "Malicious Maw");
    this.Story.KillQuest(9362, "infernalarena", "Wicked Rotfinger");
    this.Story.KillQuest(9363, "infernalarena", "Dark Devourax");
    this.Story.KillQuest(9364, "infernalarena", "Corrupt Terror");
    this.Story.KillQuest(9365, "infernalarena", "Infernal Abominator");
    this.Story.KillQuest(9366, "infernalarena", "Twisted Harpy");
    this.Story.KillQuest(9367, "infernalarena", "Infernal Izotz");
    this.Story.KillQuest(9368, "infernalarena", "Infernal Krampus");
    this.Story.KillQuest(9369, "infernalarena", "Destructive Defiler");
    this.Story.KillQuest(9370, "infernalarena", "Infernal Naga");
    this.Story.KillQuest(9371, "infernalarena", "Accursed Agape");
    this.Story.KillQuest(9372, "infernalarena", "Accursed Apephyrx");
  }
  DoStory(returnEarly = false) {
    if (Core.isCompletedBefore((returnEarly ? 9376 : 9377))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.isCompletedBefore(9372)) {
      this.CelestialArena.DoAll();
      this.CompleteStandardFights();
    }
    if (!Core.isCompletedBefore(9372)) {
      return;
    }
    if (!Core.isCompletedBefore(9373)) {
      this.FightDeadlyDuo(ClassChoice.Optimized);
    }
    if (!Core.isCompletedBefore(9374)) {
      this.FightCervusMalus(ClassChoice.Optimized);
    }
    if (!Core.isCompletedBefore(9375)) {
      this.FightKeyOfSholemoh(ClassChoice.Optimized);
    }
    if (!Core.isCompletedBefore(9376)) {
      this.FightAzalithsScythe(ClassChoice.Optimized);
    }
    if ((!returnEarly && !Core.isCompletedBefore(9377))) {
      this.FightNaal(ClassChoice.Optimized);
    }
  }
  CompleteProgression(classChoice) {
    if ((!Core.isCompletedBefore(9373) && !this.FightDeadlyDuo(classChoice))) {
      return false;
    }
    if ((!Core.isCompletedBefore(9374) && !this.FightCervusMalus(classChoice))) {
      return false;
    }
    if ((!Core.isCompletedBefore(9375) && !this.FightKeyOfSholemoh(classChoice))) {
      return false;
    }
    if ((!Core.isCompletedBefore(9376) && !this.FightAzalithsScythe(classChoice))) {
      return false;
    }
    return (Core.isCompletedBefore(9377) || this.FightNaal(classChoice));
  }
  RunSelectedFarms(classChoice) {
    if ((this.FarmEnabled("FarmDeadlyDuo") && !this.FightDeadlyDuo(classChoice, false))) {
      return false;
    }
    if ((this.FarmEnabled("FarmCervusMalus") && !this.FightCervusMalus(classChoice, false))) {
      return false;
    }
    if ((this.FarmEnabled("FarmKeyOfSholemoh") && !this.FightKeyOfSholemoh(classChoice, false))) {
      return false;
    }
    if ((this.FarmEnabled("FarmAzalithsScythe") && !this.FightAzalithsScythe(classChoice, false))) {
      return false;
    }
    if ((this.FarmEnabled("FarmNaal") && !this.FightNaal(classChoice, false))) {
      return false;
    }
    return true;
  }
  PrepareSelectedFarm(classChoice) {
    let farmClass = this.ResolveClass(classChoice, this.FarmEnabled("FarmAzalithsScythe"));
    if (!this.EquipClass(farmClass, _)) {
      return false;
    }
    let useRevitalize = ((this.FarmEnabled("FarmKeyOfSholemoh") || this.FarmEnabled("FarmAzalithsScythe")) || (((classChoice === ClassChoice.Void_Highlord) && this.FarmEnabled("FarmNaal"))));
    this.PrepareLoadout(farmClass, useRevitalize);
    return true;
  }
  SelectedFarmCount() {
    return (["FarmDeadlyDuo", "FarmCervusMalus", "FarmKeyOfSholemoh", "FarmAzalithsScythe", "FarmNaal"] || []).filter(this.FarmEnabled.bind(this)).length;
  }
  GetConfigOrDefault(category, name, fallback) {
    if ((Bot.Config == null)) {
      return fallback;
    }
    try {
      return Bot.Config.Get(category, name);
    } catch (_err) {
      return fallback;
    }
  }
  FarmEnabled(option) {
    return this.GetConfigOrDefault("Farm", option, false);
  }
  TryGetSelectedClass(classChoice) {
    (classChoice = this.GetConfigOrDefault("Setup", "ClassChoice", ClassChoice.Optimized));
    if ((classChoice !== ClassChoice.Unselected)) {
      return true;
    }
    Core.Logger("WARNING: Choose Optimized, ArchPaladin, Void Highlord, or Shaman for the custom fights.");
    return false;
  }
  ResolveClass(classChoice, useShaman) {
    return ((classChoice === ClassChoice.Optimized) ? (useShaman ? ClassChoice.Shaman : ClassChoice.ArchPaladin) : classChoice);
  }
  FarmDeadlyDuo(item, quantity, isTemp = false) {
    return this.FarmBossItem(ClassChoice.ArchPaladin, "Deadly Duo", item, quantity, isTemp, "1 | 2 | 4", (() => { if ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Eating"))) {   this.UseConditionalSkill(3); }  }));
  }
  FarmCervusMalus(item, quantity, isTemp = false) {
    return this.FarmBossItem(ClassChoice.ArchPaladin, "Cervus Malus", item, quantity, isTemp, "3 | 1 | 4", (() => { if (!Bot.Self.HasActiveAura("Contrarium")) {   this.UseConditionalSkill(2); }  }));
  }
  FarmKeyOfSholemoh(item, quantity, isTemp = false) {
    return this.FarmBossItem(ClassChoice.ArchPaladin, "Key of Sholemoh", item, quantity, isTemp, "3 | 1 | 4", (() => { if (this.PlayerHealthBelow(0.5)) {   this.UseConditionalSkill(2); }  }));
  }
  FarmAzalithsScythe(item, quantity, isTemp = false) {
    return this.FarmBossItem(ClassChoice.Shaman, "Azalith\u0027s Scythe", item, quantity, isTemp, "1 | 2", (() => {  }), true);
  }
  FarmNaal(item, quantity, isTemp = false) {
    return this.FarmBossItem(ClassChoice.ArchPaladin, "Na\u0027al", item, quantity, isTemp, "1", (() => { if ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Restrained"))) {   return; } if (Bot.Self.HasActiveAura("Veni")) {   this.UseConditionalSkill(3); } else {   if (Bot.Self.HasActiveAura("Vidi")) {     this.UseConditionalSkill(4);   } else {     if (this.PlayerHealthBelow(0.67)) {       this.UseConditionalSkill(2);     }   } }  }), (() => ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Restrained")) ? "1 | 2" : "1")));
  }
  FarmBossItem(classChoice, monsterName, item, quantity, isTemp, initialCombo, mechanics, attackWithoutTarget = false, comboSelector = null) {
    let className = null;
    if ((((!(item) || String(item).trim().length === 0) || (quantity <= 0)) || this.HasFarmItem(item, quantity, isTemp))) {
      return;
    }
    this.Adv.GearStore(true);
    try {
      if (!isTemp) {
        Core.AddDrop(item);
      }
      Core.FarmingLogger(item, quantity);
      if (!this.EquipClass(classChoice, null, false)) {
        let requiredClass = ((classChoice === ClassChoice.Shaman) ? "Shaman" : "ArchPaladin");
        Core.Logger(`WARNING: ${requiredClass} is unavailable. Falling back to the standard farm method for ${monsterName}.`);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("infernalarena", monsterName, item, quantity, isTemp);
        return;
      }
      let useRevitalize = (((monsterName === "Key of Sholemoh") || (monsterName === "Azalith\u0027s Scythe")) || (monsterName === "Na\u0027al"));
      this.PrepareLoadout(classChoice, useRevitalize, true, true);
      this.FightBoss(classChoice, className, monsterName, initialCombo, mechanics, attackWithoutTarget, comboSelector, (() => this.HasFarmItem(item, quantity, isTemp)), useRevitalize, true);
    } finally {
      this.Adv.GearStore(true, true);
    }
  }
  HasFarmItem(item, quantity, isTemp) {
    return (isTemp ? Bot.TempInv.Contains(item, quantity) : Core.CheckInventory(item, quantity));
  }
  FightDeadlyDuo(classChoice, prepareLoadout = true) {
    return this.FightQuest(classChoice, 9373, "Deadly Duo", "Deadly Duo", "Duo Construct Defeated", "1 | 2 | 4", (() => { if ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Eating"))) {   this.UseConditionalSkill(3); }  }), prepareLoadout);
  }
  FightCervusMalus(classChoice, prepareLoadout = true) {
    return this.FightQuest(classChoice, 9374, "Cervus Malus", "Cervus Malus", "Cervus Construct Defeated", "3 | 1 | 4", (() => { if (!Bot.Self.HasActiveAura("Contrarium")) {   this.UseConditionalSkill(2); }  }), prepareLoadout);
  }
  FightKeyOfSholemoh(classChoice, prepareLoadout = true) {
    return this.FightQuest(classChoice, 9375, "Key of Sholemoh", "Key of Sholemoh", "Key Construct Defeated", "3 | 1 | 4", (() => { if (this.PlayerHealthBelow(0.5)) {   this.UseConditionalSkill(2); }  }), true, prepareLoadout);
  }
  FightAzalithsScythe(classChoice, prepareLoadout = true) {
    return this.FightQuest(classChoice, 9376, "Azaliths Scythe", "Azalith\u0027s Scythe", "Scythe Construct Defeated", "3 | 1 | 4", (() => { if (this.PlayerHealthBelow(0.5)) {   this.UseConditionalSkill(2); }  }), true, true, prepareLoadout);
  }
  FightNaal(classChoice, prepareLoadout = true) {
    return this.FightQuest(classChoice, 9377, "Naal", "Na\u0027al", "Na\u0027al Defeated", "1", (() => { if ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Restrained"))) {   return; } if (Bot.Self.HasActiveAura("Veni")) {   this.UseConditionalSkill(3); } else {   if (Bot.Self.HasActiveAura("Vidi")) {     this.UseConditionalSkill(4);   } else {     if (this.PlayerHealthBelow(0.67)) {       this.UseConditionalSkill(2);     }   } }  }), (classChoice === ClassChoice.Void_Highlord), (() => ((Bot.Player.HasTarget && Bot.Target.HasActiveAura("Restrained")) ? "1 | 2" : "1")), prepareLoadout);
  }
  FightQuest(classChoice, questID, logName, monsterName, questItem, initialCombo, mechanics, useRevitalize = false, attackWithoutTarget = false, comboSelector = null, prepareLoadout = true) {
    let className = null;
    (classChoice = this.ResolveClass(classChoice, (questID === 9376)));
    if (!this.EquipClass(classChoice, null)) {
      return false;
    }
    if (prepareLoadout) {
      this.PrepareLoadout(classChoice, useRevitalize);
    } else {
      this.ApplyPotions(useRevitalize);
    }
    if (!Core.EnsureAccept(questID)) {
      Core.Logger(`WARNING: ${logName} quest could not be accepted.`);
      return false;
    }
    Core.Logger(`Fighting ${logName}.`);
    if ((!Bot.TempInv.Contains(questItem) && !this.FightBoss(classChoice, className, monsterName, initialCombo, mechanics, attackWithoutTarget, comboSelector, (() => Bot.TempInv.Contains(questItem)), useRevitalize, true))) {
      return false;
    }
    if (!Core.EnsureComplete(questID)) {
      Core.Logger(`WARNING: ${logName} quest could not be completed.`);
      return false;
    }
    return true;
  }
  FightBoss(classChoice, className, monsterName, initialCombo, mechanics, attackWithoutTarget, comboSelector, stopCondition, useRevitalize = false, refreshPotions = false) {
    let map = "infernalarena";
    let previousAttackWithoutTarget = Bot.Options.AttackWithoutTarget;
    let activeCombo = initialCombo;
    let lastPotionCheck = 0;
    try {
      Core.Join(map);
      (Bot.Options.AttackWithoutTarget = attackWithoutTarget);
      Bot.Skills.Stop();
      if (!Bot.Wait.ForTrue((() => !Bot.Skills.TimerRunning), 100)) {
        Core.Logger("WARNING: The previous skill timer did not stop. The fight cannot start safely.");
        return false;
      }
      if ((classChoice === ClassChoice.Void_Highlord)) {
        Bot.Skills.StartAdvanced(className, false, ClassUseMode.Def);
      } else {
        if ((classChoice === ClassChoice.Shaman)) {
          Bot.Skills.StartAdvanced("1 | 2");
        } else {
          Bot.Skills.StartAdvanced(initialCombo);
        }
      }
      while ((!Bot.ShouldStop() && !stopCondition())) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        if (!(String(Bot.Map.Name() || "").toLowerCase() === String(map || "").toLowerCase())) {
          Core.Join(map);
        }
        let boss = ((Bot.Monsters.MapMonsters || []).find((monster => (monster.Alive && (String(monster.Name || "").toLowerCase() === String(monsterName || "").toLowerCase())))) ?? null);
        if ((boss == null)) {
          Bot.Sleep(250);
          continue;
        }
        if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(boss.Cell || "").toLowerCase())) {
          Core.Jump(boss.Cell, "Left");
        }
        if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.MapID) !== boss.MapID))) {
          Bot.Combat.Attack(boss.MapID);
        }
        let targetingBoss = (Bot.Player.HasTarget && ((Bot.Player.Target?.MapID) === boss.MapID));
        if ((targetingBoss && (classChoice === ClassChoice.ArchPaladin))) {
          if ((comboSelector != null)) {
            this.SetAdvancedCombo(comboSelector(), activeCombo);
          }
          mechanics();
        } else {
          if ((targetingBoss && (classChoice === ClassChoice.Shaman))) {
            let elementalEmbraceRemaining = ((Bot.Target.GetAura("Elemental Embrace")?.RemainingTime) ?? 0);
            if ((elementalEmbraceRemaining <= 5)) {
              this.UseConditionalSkill(4);
            }
          }
        }
        if ((refreshPotions && ((Environment.TickCount64 - lastPotionCheck) >= 5000))) {
          (lastPotionCheck = Environment.TickCount64);
          this.ApplyPotions(useRevitalize, true);
        }
        Bot.Sleep(100);
      }
    } finally {
      Bot.Skills.Stop();
      (Bot.Options.AttackWithoutTarget = previousAttackWithoutTarget);
    }
    return stopCondition();
  }
  SetAdvancedCombo(combo, activeCombo) {
    if ((String(combo || "").toLowerCase() === String(activeCombo || "").toLowerCase())) {
      return;
    }
    Bot.Skills.LoadAdvanced(combo);
    if ((Bot.Skills.OverrideProvider != null)) {
      Bot.Skills.SetProvider(Bot.Skills.OverrideProvider);
    }
    if (!Bot.Skills.TimerRunning) {
      Bot.Skills.Start();
    }
    (activeCombo = combo);
  }
  UseConditionalSkill(skill) {
    if (Bot.Skills.CanUseSkill(skill)) {
      Bot.Skills.UseSkill(skill);
    }
  }
  PlayerHealthBelow(percentage) {
    return (Bot.Player.HP() < (Bot.Player.MaxHP() * percentage));
  }
  EquipClass(classChoice, className, logFailure = true) {
    (className = ((classChoice === ClassChoice.ArchPaladin) ? "ArchPaladin" : ((classChoice === ClassChoice.Void_Highlord) ? "Void Highlord (IoDA)" : ((classChoice === ClassChoice.Void_Highlord) ? "Void Highlord" : ((classChoice === ClassChoice.Shaman) ? "Shaman" : "")))));
    if ((!(className) || String(className).trim().length === 0)) {
      let missingClass = ((classChoice === ClassChoice.Void_Highlord) ? "Void Highlord" : ((classChoice === ClassChoice.Shaman) ? "Shaman" : "ArchPaladin"));
      if (logFailure) {
        Core.Logger(`WARNING: ${missingClass} was not found.`);
      }
      return false;
    }
    Core.Equip(className);
    Bot.Wait.ForItemEquip(className);
    if ((String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(className || "").toLowerCase())) {
      return true;
    }
    if (logFailure) {
      Core.Logger(`WARNING: ${className} could not be equipped.`);
    }
    return false;
  }
  PrepareLoadout(classChoice, useRevitalize = false, usePotions = null, doEnhancements = null) {
    if ((doEnhancements ?? this.GetConfigOrDefault("Setup", "DoEnhancements", true))) {
      Bot.Sleep(3000);
      this.ApplyEnhancements(classChoice);
    }
    let shouldUsePotions = (usePotions ?? this.GetConfigOrDefault("Setup", "UsePotions", true));
    if (!shouldUsePotions) {
      return;
    }
    this.PreparePotion("Fate Tonic", "Gold Voucher 500k", 4, 500000, 10, 8);
    this.PreparePotion((useRevitalize ? "Potent Revitalize Elixir" : "Potent Battle Elixir"), "Gold Voucher 500k", (useRevitalize ? 8 : 4), 500000, (useRevitalize ? 20 : 8));
    this.PreparePotion("Felicitous Philtre", "Gold Voucher 100k", 2, 100000, 25);
    this.ApplyPotions(useRevitalize, true);
  }
  ApplyPotions(useRevitalize, usePotions = null) {
    if (!((usePotions ?? this.GetConfigOrDefault("Setup", "UsePotions", true)))) {
      return;
    }
    this.UsePotion("Fate Tonic", "Fate");
    let elixir = (useRevitalize ? "Potent Revitalize Elixir" : "Potent Battle Elixir");
    this.UsePotion(elixir, elixir);
    this.UsePotion("Felicitous Philtre", "Felicitous Philtre");
  }
  ApplyEnhancements(classChoice) {
    let disabled = null;
    try {
      if ((Core.CBOBool("DisableAutoEnhance", null) && disabled)) {
        Core.Logger("AutoEnhance is disabled in CoreBots Options. The custom Infernal Arena enhancement setup will override it.");
      }
      let capeEnhancement = null;
      let helmEnhancement = null;
      let weaponEnhancement = null;
      let baseEnhancement = null;
      if ((classChoice === ClassChoice.Void_Highlord)) {
        let ravenousAvailable = this.Adv.uRavenous();
        let animaAvailable = this.Adv.uAnima();
        let vaingloryAvailable = this.Adv.uVainglory();
        (weaponEnhancement = (ravenousAvailable ? WeaponSpecial.Ravenous : WeaponSpecial.Health_Vamp));
        (helmEnhancement = (animaAvailable ? HelmSpecial.Anima : HelmSpecial.None));
        (capeEnhancement = (vaingloryAvailable ? CapeSpecial.Vainglory : CapeSpecial.None));
        (baseEnhancement = EnhancementType.Lucky);
        if (!ravenousAvailable) {
          Core.Logger("WARNING: Ravenous is not unlocked. Lucky Health Vamp will be used on the weapon instead.");
        }
        if (!animaAvailable) {
          Core.Logger("WARNING: Anima is not unlocked. Lucky will be used on the helm instead.");
        }
        if (!vaingloryAvailable) {
          Core.Logger("WARNING: Vainglory is not unlocked. Lucky will be used on the cape instead.");
        }
      } else {
        if ((classChoice === ClassChoice.Shaman)) {
          let absolutionAvailable = this.Adv.uAbsolution();
          let elysiumAvailable = this.Adv.uElysium();
          (capeEnhancement = (absolutionAvailable ? CapeSpecial.Absolution : CapeSpecial.None));
          (helmEnhancement = HelmSpecial.None);
          (weaponEnhancement = (elysiumAvailable ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp));
          (baseEnhancement = EnhancementType.Wizard);
          if (!absolutionAvailable) {
            Core.Logger("WARNING: Absolution is not unlocked. Wizard will be used on the cape instead.");
          }
          if (!elysiumAvailable) {
            Core.Logger("WARNING: Elysium is not unlocked. Wizard Mana Vamp will be used on the weapon instead.");
          }
        } else {
          let penitenceAvailable = this.Adv.uPenitence();
          (capeEnhancement = (penitenceAvailable ? CapeSpecial.Penitence : CapeSpecial.None));
          (helmEnhancement = HelmSpecial.None);
          (weaponEnhancement = WeaponSpecial.Health_Vamp);
          (baseEnhancement = EnhancementType.Lucky);
          if (!penitenceAvailable) {
            Core.Logger("WARNING: Penitence is not unlocked. Lucky will be used on the cape instead.");
          }
        }
      }
      if ((((weaponEnhancement === WeaponSpecial.Health_Vamp) || (weaponEnhancement === WeaponSpecial.Mana_Vamp)) && !this.Adv.uAwe())) {
        let aweEnhancement = ((weaponEnhancement === WeaponSpecial.Mana_Vamp) ? "Mana Vamp" : "Health Vamp");
        Core.Logger(`WARNING: ${aweEnhancement} is not unlocked. Enhancement setup will continue without stopping the script.`);
      }
      let autoEnhance = "CoreAdvanced".GetMethod("AutoEnhance", (BindingFlags.Instance | BindingFlags.NonPublic));
      if ((autoEnhance == null)) {
        throw __singleton("MissingMethodException");
      }
      let equippedItems = Bot.Inventory.Items.FindAll((item => (item.Equipped && (((((item.Category === ItemCategory.Class) || (item.Category === ItemCategory.Helm)) || (item.Category === ItemCategory.Cape)) || (item.ItemGroup === "Weapon"))))));
      autoEnhance.Invoke(this.Adv, [equippedItems, baseEnhancement, capeEnhancement, helmEnhancement, weaponEnhancement, false]);
      let baseApplied = (((((Bot.Inventory.Items || []).filter((item => (item.Equipped && (((((item.Category === ItemCategory.Class) || (item.Category === ItemCategory.Helm)) || (item.Category === ItemCategory.Cape)) || (item.ItemGroup === "Weapon")))))) || []).filter((item => (item.ItemGroup !== "Weapon"))) || []).filter((item => ((capeEnhancement === CapeSpecial.None) || (item.Category !== ItemCategory.Cape)))) || []).filter((item => ((helmEnhancement === HelmSpecial.None) || (item.Category !== ItemCategory.Helm)))) || []).every((item => (item.EnhancementPatternID === baseEnhancement)));
      let cape = ((Bot.Inventory.Items || []).find((item => (item.Equipped && (item.Category === ItemCategory.Cape)))) ?? null);
      let expectedCapeEnhancement = ((capeEnhancement === CapeSpecial.None) ? baseEnhancement : capeEnhancement);
      let capeApplied = ((cape == null) || (cape.EnhancementPatternID === expectedCapeEnhancement));
      let helm = ((Bot.Inventory.Items || []).find((item => (item.Equipped && (item.Category === ItemCategory.Helm)))) ?? null);
      let expectedHelmEnhancement = ((helmEnhancement === HelmSpecial.None) ? baseEnhancement : helmEnhancement);
      let helmApplied = ((helm == null) || (helm.EnhancementPatternID === expectedHelmEnhancement));
      let weapon = ((Bot.Inventory.Items || []).find((item => (item.Equipped && (item.ItemGroup === "Weapon")))) ?? null);
      let expectedWeaponEnhancement = (((weaponEnhancement > 0) && (weaponEnhancement <= 6)) ? baseEnhancement : 10);
      let weaponApplied = (((weapon != null) && (weapon.EnhancementPatternID === expectedWeaponEnhancement)) && (Core.GetItemProperty(weapon, "ProcID") === weaponEnhancement));
      if ((((!baseApplied || !capeApplied) || !helmApplied) || !weaponApplied)) {
        Core.Logger("WARNING: The selected enhancements could not be applied to every equipped item. Continuing with the current enhancements.");
      }
    } catch (ex) {
      Bot.Log(`Class enhancement setup failed: ${ex}`);
      Core.Logger("WARNING: Class enhancement setup failed. Continuing with the current enhancements.");
    }
  }
  PreparePotion(itemName, voucherName, voucherQuantity, voucherCost, purchaseQuantity, requiredAlchemyRank = 0) {
    try {
      if (Bot.Inventory.Contains(itemName)) {
        return;
      }
      if (Bot.Bank.Contains(itemName)) {
        if ((Core.InventoryBagFreeSlots <= 0)) {
          this.WarnPotion(itemName, "no free inventory slot is available");
          return;
        }
        Bot.Bank.EnsureToInventory(itemName);
        Bot.Wait.ForTrue((() => Bot.Inventory.Contains(itemName)), 20);
        if (!Bot.Inventory.Contains(itemName)) {
          this.WarnPotion(itemName, "it could not be moved from the bank");
        }
        return;
      }
      if (((requiredAlchemyRank > 0) && !Bot.Reputation.HasRank("Alchemy", requiredAlchemyRank))) {
        this.WarnPotion(itemName, `Alchemy rank ${requiredAlchemyRank} is required`);
        return;
      }
      let voucherNeedsInventorySlot = !Bot.Inventory.Contains(voucherName);
      let requiredSlots = (voucherNeedsInventorySlot ? 2 : 1);
      if ((Core.InventoryBagFreeSlots < requiredSlots)) {
        this.WarnPotion(itemName, `${requiredSlots} free inventory slots are required`);
        return;
      }
      if (Bot.Bank.Contains(voucherName)) {
        Bot.Bank.EnsureToInventory(voucherName);
        Bot.Wait.ForTrue((() => Bot.Inventory.Contains(voucherName)), 20);
      }
      let missingVouchers = Math.Max(0, (voucherQuantity - Bot.Inventory.GetQuantity(voucherName)));
      let requiredGold = (missingVouchers * voucherCost);
      if ((Bot.Player.Gold() < requiredGold)) {
        this.WarnPotion(itemName, `${requiredGold} gold is required`);
        return;
      }
      Core.Join("alchemyacademy");
      Bot.Shops.Load(2036);
      if ((!Bot.Shops.IsLoaded || (Bot.Shops.ID !== 2036))) {
        this.WarnPotion(itemName, "the potion shop could not be loaded");
        return;
      }
      if ((missingVouchers > 0)) {
        Bot.Shops.BuyItem(voucherName, missingVouchers);
        Bot.Wait.ForTrue((() => (Bot.Inventory.GetQuantity(voucherName) >= voucherQuantity)), 20);
      }
      if ((Bot.Inventory.GetQuantity(voucherName) < voucherQuantity)) {
        this.WarnPotion(itemName, "the required vouchers could not be purchased");
        return;
      }
      Core.BuyItem("alchemyacademy", 2036, itemName, purchaseQuantity);
      Bot.Wait.ForTrue((() => Bot.Inventory.Contains(itemName)), 20);
      if (!Bot.Inventory.Contains(itemName)) {
        this.WarnPotion(itemName, "it could not be purchased");
      }
    } catch (ex) {
      Bot.Log(`Potion preparation failed for ${itemName}: ${ex}`);
      this.WarnPotion(itemName, "preparation failed");
    }
  }
  UsePotion(itemName, auraName) {
    try {
      if (Bot.Self.HasActiveAura(auraName)) {
        return;
      }
      if (!Bot.Inventory.Contains(itemName)) {
        this.WarnPotion(itemName, "it is not in the inventory");
        return;
      }
      Bot.Inventory.EquipUsableItem(itemName);
      Bot.Wait.ForItemEquip(itemName);
      if (!Bot.Inventory.IsEquipped(itemName)) {
        this.WarnPotion(itemName, "it could not be equipped");
        return;
      }
      Bot.Sleep(500);
      let applied = false;
      for (let attempt = 0; ((attempt < 3) && !Bot.ShouldStop()); attempt++) {
        let quantityBefore = Bot.Inventory.GetQuantity(itemName);
        Core.UsePotion();
        let started = Environment.TickCount64;
        while ((!Bot.ShouldStop() && ((Environment.TickCount64 - started) < 1500))) {
          if ((Bot.Self.HasActiveAura(auraName) || (Bot.Inventory.GetQuantity(itemName) < quantityBefore))) {
            (applied = true);
            break;
          }
          Bot.Sleep(50);
        }
        if (applied) {
          break;
        }
        Bot.Sleep(250);
      }
      if (!applied) {
        this.WarnPotion(itemName, "its effect could not be verified");
      }
    } catch (ex) {
      Bot.Log(`Potion use failed for ${itemName}: ${ex}`);
      this.WarnPotion(itemName, "use failed");
    }
  }
  WarnPotion(itemName, reason) {
    return Core.Logger(`WARNING: ${itemName} was skipped because ${reason}. Continuing without it.`);
  }
};
InfernalArenaLW.ClassChoice = ClassChoice;
InfernalArenaLW.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalArenaLW();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
