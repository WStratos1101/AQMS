// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/UltraDarkonv4.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraDarkonv4 = globalThis.UltraDarkonv4 = class UltraDarkonv4 {
  constructor() {
    this.ArmySize = 4;
    this.PrimaryTaunter = "Lord of Order";
    this.SecondaryTaunter = "Verus DoomKnight";
    this.Dps1 = "StoneCrusher";
    this.Dps2 = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.SecondaryTaunter], [this.Dps1], [this.PrimaryTaunter], [this.Dps2]];
    this.ClassSyncFile = "ultra_darkon_v4_class.sync";
    this.WaitSyncFile = "ultra_darkon_v4_wait.sync";
    this.CompletionSyncFile = "ultra_darkon_v4_done.sync";
    this.WipeDeadSyncFile = "ultra_darkon_v4_wipedead.sync";
    this.WipeAliveSyncFile = "ultra_darkon_v4_wipealive.sync";
    this.PotionQuantity = 10;
    this.TauntIntervalSeconds = 10;
    this.TauntWindowSeconds = 5;
    this._isPrimaryTaunter = false;
    this._isSecondaryTaunter = false;
    this._fightStartTime = DateTime.MinValue;
    this._tauntOffsetSeconds = 0;
    this._lastTauntTime = DateTime.MinValue;
    this.Bot = Bot;
    this.C = Core;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  IsTaunter() {
    return (this._isPrimaryTaunter || this._isSecondaryTaunter);
  }
  NormalizeString(input) {
    return String(String(((input ?? "")) || "").trim() || "").toLowerCase();
  }
  HasAssignedClass(assignedClass) {
    return (this.NormalizeString((Bot.Player.CurrentClass?.Name)) === this.NormalizeString(assignedClass));
  }
  HasBossTarget(boss) {
    return (Bot.Player.HasTarget && (String((Bot.Player.Target?.Name) || "").toLowerCase() === String(boss || "").toLowerCase()));
  }
  ScriptMain(bot) {
    this.C.Logger("[UltraDarkon-v4] Loaded (V2 strategy, zero-config).");
    this.C.SetOptions();
    Core.Boot();
    try {
      this.Prep();
      if (!Bot.ShouldStop()) {
        this.Fight();
      }
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  EquipPresetClasses() {
    this.C.Logger(`[UltraDarkon-v4] Auto-assigning classes for army size ${this.ArmySize}.`);
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, this.UltraClassesByRole, this.ArmySize, this.ClassSyncFile, false);
  }
  ApplyEnhancementsV2WithV3Fallback() {
    try {
      this.C.Logger("[UltraDarkon-v4] Applying V2 enhancements (ApplyNoVainglory)...");
      this.Enh.ApplyNoVainglory();
    } catch (ex) {
      this.C.Logger(`[UltraDarkon-v4] V2 ApplyNoVainglory failed (${ex.Message}); falling back to V3 ApplyDarkon.`);
      try {
        this.Enh.ApplyDarkon();
      } catch (ex2) {
        this.C.Logger(`[UltraDarkon-v4] V3 ApplyDarkon fallback also failed: ${ex2.Message}`);
      }
    }
  }
  Prep() {
    this.EquipPresetClasses();
    (this._isPrimaryTaunter = this.HasAssignedClass(this.PrimaryTaunter));
    (this._isSecondaryTaunter = this.HasAssignedClass(this.SecondaryTaunter));
    this.ApplyEnhancementsV2WithV3Fallback();
    this.Pots.EnsureRecommendedPotions(this.PotionQuantity, this.IsTaunter());
    this.EquipPresetClasses();
    this.Pots.UseRecommendedPotions(this.PotionQuantity, this.IsTaunter(), false);
    (this._isPrimaryTaunter = this.HasAssignedClass(this.PrimaryTaunter));
    (this._isSecondaryTaunter = this.HasAssignedClass(this.SecondaryTaunter));
    if (this._isPrimaryTaunter) {
      (this._tauntOffsetSeconds = 0);
    } else {
      if (this._isSecondaryTaunter) {
        (this._tauntOffsetSeconds = 5);
      } else {
        (this._tauntOffsetSeconds = 0);
      }
    }
    let cn = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    this.C.Logger(`[UltraDarkon-v4] Taunter [${((this.IsTaunter() ? "Yes" : "No"))}] | Offset: ${this._tauntOffsetSeconds}s | Class: ${cn}`);
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "ultradarkon";
    let boss = "Darkon the Conductor";
    let bossDefeatedTemp = "Darkon the Conductor Defeated";
    let questId = 8746;
    if (!this.C.isCompletedBefore(8733)) {
      this.C.Logger("[UltraDarkon-v4] Quest 8733 (\u0022The World\u0022) not completed \u2014 updating.");
      Bot.Quests.UpdateQuest(8733);
    }
    let syncPath = this.Ultra.ResolveSyncPath(this.CompletionSyncFile);
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath(this.WipeDeadSyncFile);
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath(this.WipeAliveSyncFile);
    if (this._isPrimaryTaunter) {
      this.SafeClear(this.CompletionSyncFile);
      this.SafeClear(this.WipeDeadSyncFile);
      this.SafeClear(this.WipeAliveSyncFile);
      this.SafeClearWaitFile(this.WaitSyncFile);
    }
    Bot.Sleep(2000);
    this.C.EnsureAccept(questId);
    this.C.AddDrop("Darkon Insignia");
    Core.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((this.ArmySize - 1), this.WaitSyncFile, false);
    Core.ChooseBestCell(boss);
    Core.EnableSkills();
    (this._fightStartTime = DateTime.Now);
    (this._lastTauntTime = DateTime.MinValue);
    this.C.Logger(`[UltraDarkon-v4] Fight start time synced: ${this._fightStartTime}`);
    let armyWipeDetected = false;
    while (!Bot.ShouldStop()) {
      let allDead = UltraGeneral.IsWholeArmyDead(this.Ultra, Bot, wipeDeadSyncPath);
      if (allDead) {
        if (!armyWipeDetected) {
          this.C.Logger("[UltraDarkon-v4] Army wipe detected \u2014 all clients dead.");
        }
        (armyWipeDetected = true);
      }
      if (armyWipeDetected) {
        let allAlive = UltraGeneral.IsWholeArmyAlive(this.Ultra, Bot, wipeAliveSyncPath);
        if (allAlive) {
          this.C.Logger("[UltraDarkon-v4] Army wipe recovered \u2014 all clients alive again.");
          if (this._isPrimaryTaunter) {
            this.SafeClear(this.WipeDeadSyncFile);
            this.SafeClear(this.WipeAliveSyncFile);
          }
          Bot.Combat.CancelTarget();
          (this._fightStartTime = DateTime.Now);
          (this._lastTauntTime = DateTime.MinValue);
          (armyWipeDetected = false);
          this.C.Logger("[UltraDarkon-v4] Resetting taunt timing and resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        (this._lastTauntTime = DateTime.MinValue);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("[UltraDarkon-v4] All players finished! Completing quest.");
        this.C.EnsureComplete(questId);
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
        if ((this._fightStartTime === DateTime.MinValue)) {
          (this._fightStartTime = DateTime.Now);
        }
        let currentTime = ((DateTime.Now - this._fightStartTime)).TotalSeconds;
        let timeInCycle = (((currentTime - this._tauntOffsetSeconds)) % this.TauntIntervalSeconds);
        if ((timeInCycle < 0)) {
          (timeInCycle += this.TauntIntervalSeconds);
        }
        let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
        let cooldownExpired = (((DateTime.Now - this._lastTauntTime)).TotalSeconds >= (this.TauntIntervalSeconds - 1));
        if ((inTauntWindow && cooldownExpired)) {
          (this._lastTauntTime = DateTime.Now);
          Bot.Combat.Attack(boss);
          this.C.Logger(`[UltraDarkon-v4] Taunt window (${currentTime}s, offset ${this._tauntOffsetSeconds}s) — taunting!`);
          for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          this.C.Logger("[UltraDarkon-v4] Taunt done \u2014 60 presses complete.");
          Bot.Sleep(100);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
  SafeClear(fileName) {
    try {
      this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(fileName));
    } catch (_err) {
    }
  }
  SafeClearWaitFile(fileName) {
    try {
      let baseDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua");
      let path = Path.Combine(baseDir, Path.GetFileName(fileName));
      if (File.Exists(path)) {
        File.WriteAllText(path, "");
      }
    } catch (_err) {
    }
  }
};
UltraDarkonv4.NormalizeString = (...__a) => __singleton("UltraDarkonv4").NormalizeString(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDarkonv4();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
