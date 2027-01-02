// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/IndividualUltras/6UltraNulgathv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraNulgathv3 = globalThis.UltraNulgathv3 = class UltraNulgathv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Taunter1 = "Lord of Order";
    this.Taunter2 = "StoneCrusher";
    this.Taunter3AttackBlade = "Verus DoomKnight";
    this.DPSAttackBlade = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.Taunter1], [this.Taunter2], [this.Taunter3AttackBlade], [this.DPSAttackBlade]];
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this.Bot = Bot;
    this.C = Core;
  }
  get _tauntCts() { return __singleton("CancellationTokenSource"); }
  set _tauntCts(_v) {}
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Scrolls() { return __singleton("GetScrolls"); }
  set Scrolls(_v) {}
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  RunBoss() {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    this.Engine.Boot();
    (this._tauntCts = []);
    (Bot.Events.ScriptStopping -= this.StopTauntEvent);
    (Bot.Events.ScriptStopping += this.StopTauntEvent);
    try {
      this.Prep();
      this.Fight();
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      this.Engine.DisableSkills();
      this.C.SetOptions(false);
    }
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    return (this._role !== "DPSAttackBlade");
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = true;
    this.C.Logger(`[UltraNulgath-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_nulgath_class-v3.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1)) {
      (this._role = "Taunter1");
    } else {
      if ((className === this.Taunter2)) {
        (this._role = "Taunter2");
      } else {
        if ((className === this.Taunter3AttackBlade)) {
          (this._role = "Taunter3AttackBlade");
        } else {
          (this._role = "DPSAttackBlade");
        }
      }
    }
    this.Enh.ApplyNulgath();
    this.C.Logger(`[UltraNulgath-v3] Role: ${this._role} (${className})`);
  }
  Fight() {
    let map = "ultranulgath";
    let boss = "Nulgath the Archfiend";
    let bossDefeatedTemp = "Nulgath the Archfiend Defeated?";
    let waitSyncFile = "ultra_nulgath.sync";
    let fightTimeSyncFile = "UltraNulgathFightTime.sync";
    let completionSyncFile = "UltraNulgathCompletion.sync";
    let armySize = 4;
    let questId = 8692;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(fightTimeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(skipThird);
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(skipThird, false);
    if (skipThird) {
      this.C.Logger("[UltraNulgath-v3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(2000);
    let _username = Bot.Player.Username();
    let _className = (Bot.Player.CurrentClass?.Name);
    if ((!(!(_username) || String(_username).trim().length === 0) && !(!(_className) || String(_className).trim().length === 0))) {
      let _myKey = String(`${_username}|${_className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), _myKey, "0");
    }
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath(fightTimeSyncFile);
    let shouldSkipTaunt = (() => this.Engine.HasAura("Contract of Despair", true));
    if ((this._role === "Taunter1")) {
      this.C.Logger("[UltraNulgath-v3] Taunter1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, 3, shouldSkipTaunt, this._tauntCts.Token);
    } else {
      if ((this._role === "Taunter2")) {
        this.C.Logger("[UltraNulgath-v3] Taunter2 \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, 3, shouldSkipTaunt, this._tauntCts.Token);
      } else {
        if ((this._role === "Taunter3AttackBlade")) {
          this.C.Logger("[UltraNulgath-v3] Taunter3AttackBlade \u2014 reading fight start time.");
          (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
          UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 2, 3, shouldSkipTaunt, this._tauntCts.Token);
        }
      }
    }
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Nulgath the Archfiend defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      if (((this._role === "Taunter3AttackBlade") && !shouldSkipTaunt())) {
        let elapsed = ((DateTime.UtcNow - this.fightStartTime)).TotalSeconds;
        let timeInCycle = (elapsed % 15);
        let targetNulgath = ((timeInCycle >= 9) && (timeInCycle <= 13));
        if (targetNulgath) {
          if (((Bot.Player.Target?.MapID) !== 2)) {
            Bot.Combat.Attack(2);
          }
        } else {
          if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
            if (((Bot.Player.Target?.MapID) !== 1)) {
              Bot.Combat.Attack(1);
            }
          } else {
            if (((Bot.Player.Target?.MapID) !== 2)) {
              Bot.Combat.Attack(2);
            }
          }
        }
      } else {
        if ((this._role === "DPSAttackBlade")) {
          if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
            if (((Bot.Player.Target?.MapID) !== 1)) {
              Bot.Combat.Attack(1);
            }
          } else {
            if (((Bot.Player.Target?.MapID) !== 2)) {
              Bot.Combat.Attack(2);
            }
          }
        } else {
          if (((Bot.Player.Target?.Name) !== boss)) {
            Bot.Combat.Attack(boss);
          }
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraNulgathv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
