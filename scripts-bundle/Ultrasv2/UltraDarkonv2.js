// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraDarkonv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraDarkonv2 = globalThis.UltraDarkonv2 = class UltraDarkonv2 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDarkon-v2";
    this.isPrimaryTaunter = false;
    this.isSecondaryTaunter = false;
    this.fightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.TauntIntervalSeconds = 10;
    this.TauntWindowSeconds = 5;
    this.lastTauntTime = DateTime.MinValue;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  NormalizeString(input) {
    return String(String(((input ?? "")) || "").trim() || "").toLowerCase();
  }
  HasAssignedClass(assignedClass) {
    return (this.NormalizeString((Bot.Player.CurrentClass?.Name)) === this.NormalizeString(assignedClass));
  }
  IsTaunter() {
    return (this.isPrimaryTaunter || this.isSecondaryTaunter);
  }
  HasBossTarget(boss) {
    return (Bot.Player.HasTarget && (String((Bot.Player.Target?.Name) || "").toLowerCase() === String(boss || "").toLowerCase()));
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "darkon_class-v2.sync");
  }
  ScriptMain(bot) {
    this.C.Logger("Ultra Darkon loaded.");
    this.C.SetOptions();
    Core.Boot();
    try {
      this.Prep();
      this.Fight();
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  Prep() {
    this.EquipPresetClasses();
    let primaryTaunter = String(((Bot.Config.Get("PrimaryTaunter") ?? "")) || "").trim();
    let secondaryTaunter = String(((Bot.Config.Get("SecondaryTaunter") ?? "")) || "").trim();
    (this.isPrimaryTaunter = this.HasAssignedClass(primaryTaunter));
    (this.isSecondaryTaunter = this.HasAssignedClass(secondaryTaunter));
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, this.IsTaunter());
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, this.IsTaunter(), false);
    }
    let cn = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(!(primaryTaunter) || String(primaryTaunter).trim().length === 0) && cn.Equals(primaryTaunter, StringComparison.OrdinalIgnoreCase))) {
      (this.tauntOffsetSeconds = 0);
    } else {
      if ((!(!(secondaryTaunter) || String(secondaryTaunter).trim().length === 0) && cn.Equals(secondaryTaunter, StringComparison.OrdinalIgnoreCase))) {
        (this.tauntOffsetSeconds = 5);
      } else {
        (this.tauntOffsetSeconds = 0);
      }
    }
    this.C.Logger(`Taunter [${((this.IsTaunter() ? "Yes" : "No"))}] | Darkon taunt offset: ${this.tauntOffsetSeconds}s (class: ${cn})`);
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let boss = "Darkon the Conductor";
    if (!this.C.isCompletedBefore(8733)) {
      this.C.Logger("Quest 8733 (\u0022The World\u0022) not completed.");
      Bot.Quests.UpdateQuest(8733);
    }
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraDarkonWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraDarkonWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8746);
    this.C.AddDrop("Darkon Insignia");
    Core.Join("ultradarkon");
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "Ultra_Darkon.sync");
    void (Core.ChooseBestCell(boss));
    Core.EnableSkills();
    (this.fightStartTime = DateTime.Now);
    this.C.Logger(`Fight start time synced: ${this.fightStartTime}`);
    let armyWipeDetected = false;
    while (!Bot.ShouldStop()) {
      let allDead = UltraGeneral.IsWholeArmyDead(this.Ultra, Bot, wipeDeadSyncPath);
      if (allDead) {
        if (!armyWipeDetected) {
          this.C.Logger("Army wipe detected \u2014 all clients dead.");
        }
        (armyWipeDetected = true);
      }
      if (armyWipeDetected) {
        let allAlive = UltraGeneral.IsWholeArmyAlive(this.Ultra, Bot, wipeAliveSyncPath);
        if (allAlive) {
          this.C.Logger("Army wipe recovered \u2014 all clients alive again.");
          this.Ultra.ClearSyncFile(wipeDeadSyncPath);
          this.Ultra.ClearSyncFile(wipeAliveSyncPath);
          Bot.Combat.CancelTarget();
          (this.fightStartTime = DateTime.MinValue);
          (this.lastTauntTime = DateTime.MinValue);
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resetting taunt timing and resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        (this.lastTauntTime = DateTime.MinValue);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Darkon the Conductor Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8746);
        Bot.Wait.ForPickup("Darkon Insignia");
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Monsters.MapMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
        if (((Bot.Player.Target?.MapID) !== 1)) {
          Bot.Combat.Attack(1);
        }
      } else {
        if (!this.HasBossTarget(boss)) {
          Bot.Combat.Attack(boss);
        }
      }
      if ((this.IsTaunter() && Bot.Player.HasTarget)) {
        let timeSinceFightStart = (DateTime.Now - this.fightStartTime);
        let currentTime = timeSinceFightStart.TotalSeconds;
        let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.TauntIntervalSeconds);
        let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
        let cooldownExpired = (((DateTime.Now - this.lastTauntTime)).TotalSeconds >= (this.TauntIntervalSeconds - 1));
        if ((inTauntWindow && cooldownExpired)) {
          (this.lastTauntTime = DateTime.Now);
          Bot.Combat.Attack(boss);
          this.C.Logger(`Taunt window (${currentTime}s into fight, offset ${this.tauntOffsetSeconds}s) — taunting!`);
          for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          this.C.Logger("Taunt done \u2014 60 presses complete.");
          Bot.Sleep(100);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
  DoEnhs() {
    return this.Enh.ApplyNoVainglory();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDarkonv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
