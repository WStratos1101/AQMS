// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraDragov2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var UltraDragov2 = globalThis.UltraDragov2 = class UltraDragov2 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDrago-v2";
    this.isPrimaryTaunter = false;
    this.isSecondaryTaunter = false;
    this.fightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.TauntIntervalSeconds = 12;
    this.TauntWindowSeconds = 6;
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
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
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
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "drago_class-v2.sync");
  }
  ScriptMain(bot) {
    this.C.Logger("Ultra Drago loaded.");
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
    this.C.Join("whitemap");
    this.EquipPresetClasses();
    this.Astravia.AstraviaJudgement();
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
      this.Pots.EnsureRecommendedPotions(potionQuant, (this.isPrimaryTaunter || this.isSecondaryTaunter));
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, (this.isPrimaryTaunter || this.isSecondaryTaunter), false);
    }
    let cn = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(!(primaryTaunter) || String(primaryTaunter).trim().length === 0) && cn.Equals(primaryTaunter, StringComparison.OrdinalIgnoreCase))) {
      (this.tauntOffsetSeconds = 0);
    } else {
      if ((!(!(secondaryTaunter) || String(secondaryTaunter).trim().length === 0) && cn.Equals(secondaryTaunter, StringComparison.OrdinalIgnoreCase))) {
        (this.tauntOffsetSeconds = 6);
      } else {
        (this.tauntOffsetSeconds = 0);
      }
    }
    this.C.Logger(`Taunter [${(((this.isPrimaryTaunter || this.isSecondaryTaunter) ? "Yes" : "No"))}] | Drago taunt offset: ${this.tauntOffsetSeconds}s (class: ${cn})`);
    if ((this.isPrimaryTaunter || this.isSecondaryTaunter)) {
      this.Ultra.GetScrollOfEnrage();
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "ultradrago";
    let boss = "King Drago";
    let leftSummon = "Executioner Dene";
    let rightSummon = "Bowmaster Algie";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraDragoWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraDragoWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    if (!Bot.Quests.IsUnlocked(8397)) {
      Bot.Quests.UpdateQuest(8395);
    }
    this.C.AddDrop("King Drago Insignia");
    Core.Join(map);
    this.C.EnsureAccept(8397);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_drago.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Drago Dethroned", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Quests.IsUnlocked(8397)) {
          this.C.EnsureComplete(8397);
        }
        Bot.Wait.ForPickup("King Drago Insignia");
        this.Ultra.JoinHouse();
        break;
      }
      this.Pots.ActivateEquippedPotion();
      if ((this.isPrimaryTaunter || this.isSecondaryTaunter)) {
        if (this.Ultra.MonsterAlive(leftSummon)) {
          if (((Bot.Player.Target?.Name) !== leftSummon)) {
            Bot.Combat.Attack(leftSummon);
          }
          if (Bot.Player.HasTarget) {
            let timeSinceFightStart = (DateTime.Now - this.fightStartTime);
            let currentTime = timeSinceFightStart.TotalSeconds;
            let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.TauntIntervalSeconds);
            let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
            let cooldownExpired = (((DateTime.Now - this.lastTauntTime)).TotalSeconds >= (this.TauntIntervalSeconds - 1));
            if ((inTauntWindow && cooldownExpired)) {
              (this.lastTauntTime = DateTime.Now);
              Bot.Combat.Attack(leftSummon);
              this.C.Logger(`Taunt window (${currentTime}s into fight, offset ${this.tauntOffsetSeconds}s) — taunting ${leftSummon}!`);
              for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
                if (!Bot.Player.Alive()) {
                  break;
                }
                if (!Bot.Player.HasTarget) {
                  Bot.Combat.Attack(leftSummon);
                }
                Core.Cast(5);
                Bot.Sleep(50);
              }
              this.C.Logger("Taunt done \u2014 60 presses complete.");
              Bot.Sleep(100);
            }
          }
        } else {
          if (this.Ultra.MonsterAlive(rightSummon)) {
            if (((Bot.Player.Target?.Name) !== rightSummon)) {
              Bot.Combat.Attack(rightSummon);
            }
          } else {
            if (((Bot.Player.Target?.Name) !== boss)) {
              Bot.Combat.Attack(boss);
            }
          }
        }
      } else {
        if (this.Ultra.MonsterAlive(rightSummon)) {
          if (((Bot.Player.Target?.Name) !== rightSummon)) {
            Bot.Combat.Attack(rightSummon);
          }
        } else {
          if (this.Ultra.MonsterAlive(leftSummon)) {
            if (((Bot.Player.Target?.Name) !== leftSummon)) {
              Bot.Combat.Attack(leftSummon);
            }
          } else {
            if (((Bot.Player.Target?.Name) !== boss)) {
              Bot.Combat.Attack(boss);
            }
          }
        }
      }
      Bot.Sleep(100);
    }
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDragov2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
