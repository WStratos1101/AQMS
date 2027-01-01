// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/4UltraAvatarTyndariusv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraAvatarTyndariusv3 = globalThis.UltraAvatarTyndariusv3 = class UltraAvatarTyndariusv3 {
  constructor() {
    this.Taunter1Class = "ArchPaladin";
    this.Taunter2Class = "Lord of Order";
    this.AoeDpsClass = "Legion Revenant";
    this.BurstDpsClass = "King\u0027s Echo";
    this.Ball1MapId = 1;
    this.BossMapId = 2;
    this.Ball2MapId = 3;
    this.UltraClassesByRole = [[this.Taunter1Class], [this.Taunter2Class], [this.AoeDpsClass], [this.BurstDpsClass]];
    this.MaxDeathRetries = 10;
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this.Bot = Bot;
    this.C = Core;
  }
  get _tauntCts() { return __singleton("CancellationTokenSource"); }
  set _tauntCts(_v) {}
  get _wipeCts() { return __singleton("CancellationTokenSource"); }
  set _wipeCts(_v) {}
  get _retreatComplete() { return __singleton("ManualResetEvent"); }
  set _retreatComplete(_v) {}
  get _deathRetries() { return __singleton("RetryCounter"); }
  set _deathRetries(_v) {}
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  RunBoss() {
    this.C.SetOptions(true);
    try {
      this.Engine.Boot();
      while ((this._deathRetries.Value < this.MaxDeathRetries)) {
        ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
        (this._tauntCts = []);
        (this._wipeCts = []);
        this._retreatComplete.Reset();
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        (Bot.Events.ScriptStopping += this.StopTauntEvent);
        UltraDeath.StartWipeMonitor(this.C, 4, this._wipeCts, this._retreatComplete, (() => { this._tauntCts.Cancel(); UltraDeath.PerformRetreat(this.C, 4, this.MaxDeathRetries, this._deathRetries, "UltraAvatarTyndariusRetreat.sync");  }));
        this.Prep();
        this.Fight();
      }
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      this._wipeCts.Cancel();
      this.Engine.DisableSkills();
      this.C.SetOptions(false);
    }
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraAvatarTyndarius-Custom] Equipping role-based classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_tyndarius_class-v3.sync", allowDuplicates);
  }
  IsTaunter() {
    return ((this._role === "Taunter1") || (this._role === "Taunter2"));
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1Class)) {
      (this._role = "Taunter1");
    } else {
      if ((className === this.Taunter2Class)) {
        (this._role = "Taunter2");
      } else {
        if ((className === this.AoeDpsClass)) {
          (this._role = "AoeDps");
        } else {
          (this._role = "BurstDps");
        }
      }
    }
    if ((className === this.Taunter1Class)) {
      this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Lacerate, CapeSpecial.Penitence);
    } else {
      if ((className === this.Taunter2Class)) {
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, CapeSpecial.Penitence);
      } else {
        if ((className === this.AoeDpsClass)) {
          this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        } else {
          this.Enh.ApplyTyndarius();
        }
      }
    }
    this.C.Logger(`[UltraAvatarTyndarius-Custom] Role: ${this._role} (${className})`);
  }
  IsMonsterAlive(mapId) {
    return (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === mapId)) && (x.HP > 0))));
  }
  Fight() {
    let map = "ultratyndarius";
    let boss = "Ultra Avatar Tyndarius";
    let bossDefeatedTemp = "Ultra Avatar Tyndarius Defeated";
    let waitSyncFile = "ultra_tyndarius.sync";
    let fightTimeSyncFile = "UltraAvatarTyndariusFightTime.sync";
    let completionSyncFile = "UltraAvatarTyndariusCompletion.sync";
    let armySize = 4;
    let questId = 8245;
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
      let enrageQty = Bot.Inventory.GetQuantity("Scroll of Enrage");
      if ((enrageQty <= 0)) {
        this.C.Logger("[UltraAvatarTyndarius-Custom] WARNING: Scroll of Enrage quantity is 0! Taunts will NOT fire!", "Warning");
      } else {
        this.C.Logger(`[UltraAvatarTyndarius-Custom] Equipping Scroll of Enrage (qty=${enrageQty}).`);
      }
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(2000);
    let username = Bot.Player.Username();
    let className = (Bot.Player.CurrentClass?.Name);
    if ((!(!(username) || String(username).trim().length === 0) && !(!(className) || String(className).trim().length === 0))) {
      let myKey = String(`${username}|${className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), myKey, "0");
    }
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath(fightTimeSyncFile);
    let initTarget = (this.IsMonsterAlive(this.Ball2MapId) ? this.Ball2MapId : ((this.IsMonsterAlive(this.Ball1MapId) ? this.Ball1MapId : this.BossMapId)));
    Bot.Combat.Attack(initTarget);
    Bot.Sleep(200);
    if ((this._role === "Taunter1")) {
      this.C.Logger("[UltraAvatarTyndarius-Custom] Taunter1 (ArchPaladin) \u2014 setting fight start time (pulse 0/2).");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, 2, this._tauntCts.Token);
    } else {
      if ((this._role === "Taunter2")) {
        this.C.Logger("[UltraAvatarTyndarius-Custom] Taunter2 (Lord of Order) \u2014 reading fight start time (pulse 1/2).");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, 2, this._tauntCts.Token);
      }
    }
    while ((!Bot.ShouldStop() && !this._wipeCts.IsCancellationRequested)) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => (Bot.TempInv.Contains(bossDefeatedTemp, 1) || Bot.Quests.CanComplete(questId))), completionSyncFile)) {
        this.C.Logger("[UltraAvatarTyndarius-Custom] Ultra Avatar Tyndarius defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        (this._deathRetries.Value = this.MaxDeathRetries);
        break;
      }
      if (this.IsMonsterAlive(this.Ball2MapId)) {
        if (((Bot.Player.Target?.MapID) !== this.Ball2MapId)) {
          Bot.Combat.Attack(this.Ball2MapId);
        }
      } else {
        if (this.IsMonsterAlive(this.Ball1MapId)) {
          if (((Bot.Player.Target?.MapID) !== this.Ball1MapId)) {
            Bot.Combat.Attack(this.Ball1MapId);
          }
        } else {
          if (((Bot.Player.Target?.MapID) !== this.BossMapId)) {
            Bot.Combat.Attack(this.BossMapId);
          }
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(400);
    }
    if (this._wipeCts.IsCancellationRequested) {
      this._retreatComplete.WaitOne(TimeSpan.FromSeconds(120));
    }
  }
};
UltraAvatarTyndariusv3.IsMonsterAlive = (...__a) => __singleton("UltraAvatarTyndariusv3").IsMonsterAlive(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraAvatarTyndariusv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
