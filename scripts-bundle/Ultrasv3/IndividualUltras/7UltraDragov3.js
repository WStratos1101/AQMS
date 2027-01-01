// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/IndividualUltras/7UltraDragov3.cs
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

var UltraDragov3 = globalThis.UltraDragov3 = class UltraDragov3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Taunter1AttackRightSummon1 = "Lord of Order";
    this.Taunter2AttackRightSummon2 = "Verus DoomKnight";
    this.DPSAttackRightSummon1 = "StoneCrusher";
    this.DPSAttackRightSummon2 = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.Taunter1AttackRightSummon1], [this.Taunter2AttackRightSummon2], [this.DPSAttackRightSummon1], [this.DPSAttackRightSummon2]];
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
    let className = (Bot.Player.CurrentClass?.Name);
    return ((className === this.Taunter1AttackRightSummon1) || (className === this.Taunter2AttackRightSummon2));
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraDrago-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_drago_class-v3.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1AttackRightSummon1)) {
      (this._role = "Taunter1AttackRightSummon1");
    } else {
      if ((className === this.Taunter2AttackRightSummon2)) {
        (this._role = "Taunter2AttackRightSummon2");
      } else {
        if ((className === this.DPSAttackRightSummon1)) {
          (this._role = "DPSAttackRightSummon1");
        } else {
          (this._role = "DPSAttackRightSummon2");
        }
      }
    }
    this.Enh.Apply();
    this.C.Logger(`[UltraDrago-v3] Role: ${this._role} (${className})`);
  }
  Fight() {
    let map = "ultradrago";
    let boss = "King Drago";
    let bossDefeatedTemp = "Drago Dethroned";
    let leftSummon = "Executioner Dene";
    let rightSummon = "Bowmaster Algie";
    let waitSyncFile = "ultra_drago.sync";
    let fightTimeSyncFile = "UltraDragoFightTime.sync";
    let completionSyncFile = "UltraDragoCompletion.sync";
    let armySize = 4;
    let questId = 8397;
    if (!Bot.Quests.IsUnlocked(questId)) {
      Bot.Quests.UpdateQuest(8395);
    }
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
      this.C.Logger("[UltraDrago-v3] Taunter detected, equipping Scroll of Enrage.");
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
    if ((this._role === "Taunter1AttackRightSummon1")) {
      this.C.Logger("[UltraDrago-v3] Taunter1AttackRightSummon1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, this._tauntCts.Token);
    } else {
      if ((this._role === "Taunter2AttackRightSummon2")) {
        this.C.Logger("[UltraDrago-v3] Taunter2AttackRightSummon2 \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, this._tauntCts.Token);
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
        this.C.Logger("King Drago defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      if (this.IsTaunter()) {
        let elapsed = ((DateTime.UtcNow - this.fightStartTime)).TotalSeconds;
        let timeInCycle = (elapsed % 10);
        let targetLeftSummon = false;
        if ((this._role === "Taunter1AttackRightSummon1")) {
          (targetLeftSummon = ((timeInCycle >= 9) || (timeInCycle <= 3)));
        } else {
          (targetLeftSummon = ((timeInCycle >= 4) && (timeInCycle <= 8)));
        }
        if (targetLeftSummon) {
          if (this.Ultra.MonsterAlive(leftSummon)) {
            if (((Bot.Player.Target?.Name) !== leftSummon)) {
              Bot.Combat.Attack(leftSummon);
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
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDragov3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
