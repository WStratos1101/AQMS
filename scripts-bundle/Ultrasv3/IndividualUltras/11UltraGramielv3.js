// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/IndividualUltras/11UltraGramielv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraGramielv3 = globalThis.UltraGramielv3 = class UltraGramielv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.LeftCrystalT1 = "StoneCrusher";
    this.RightCrystalT1 = "ArchPaladin";
    this.LeftCrystalT2 = "Lord of Order";
    this.RightCrystalT2 = "ArchFiend";
    this.UltraClassesByRole = [[this.LeftCrystalT1], [this.RightCrystalT1], [this.LeftCrystalT2], [this.RightCrystalT2]];
    this.MaxDeathRetries = 10;
    this.fightStartTime = DateTime.MinValue;
    this._gramielFightStart = DateTime.MinValue;
    this._gramielTaunterIndex = 0;
    this._gramielTauntLaunched = false;
    this.crystalMapId = 2;
    this.isT1Taunter = true;
    this.tauntCounter = 0;
    this.lastCycleTime = DateTime.MinValue;
    this._attackCrystal = false;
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
  get Death() { return __singleton("UltraDeath"); }
  set Death(_v) {}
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
    try {
      while ((this._deathRetries.Value < this.MaxDeathRetries)) {
        this.Engine.Boot();
        ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
        (this._tauntCts = []);
        (this._wipeCts = []);
        this._retreatComplete.Reset();
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        (Bot.Events.ScriptStopping += this.StopTauntEvent);
        UltraDeath.StartWipeMonitor(this.C, 4, this._wipeCts, this._retreatComplete, (() => UltraDeath.PerformRetreat(this.C, 4, this.MaxDeathRetries, this._deathRetries, "UltraGramielRetreat.sync")));
        (Bot.Events.ExtensionPacketReceived += this.GramielMessageListener);
        try {
          this.Prep();
          this.Fight();
        } finally {
          (Bot.Events.ExtensionPacketReceived -= this.GramielMessageListener);
        }
      }
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      this._wipeCts.Cancel();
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
    return ((((className === this.LeftCrystalT1) || (className === this.RightCrystalT1)) || (className === this.LeftCrystalT2)) || (className === this.RightCrystalT2));
  }
  ApplyTaunterClasses() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (className.Equals(this.LeftCrystalT1, StringComparison.OrdinalIgnoreCase)) {
      (this.crystalMapId = 2);
      (this.isT1Taunter = true);
      (this._gramielTaunterIndex = 0);
      this.C.Logger(`[UltraGramiel-v3] Assigned to taunt LEFT crystal (mapId=2) - T1 (Gramiel taunter index 0)`);
    } else {
      if (className.Equals(this.LeftCrystalT2, StringComparison.OrdinalIgnoreCase)) {
        (this.crystalMapId = 2);
        (this.isT1Taunter = false);
        (this._gramielTaunterIndex = 1);
        this.C.Logger(`[UltraGramiel-v3] Assigned to taunt LEFT crystal (mapId=2) - T2 (Gramiel taunter index 1)`);
      } else {
        if (className.Equals(this.RightCrystalT1, StringComparison.OrdinalIgnoreCase)) {
          (this.crystalMapId = 3);
          (this.isT1Taunter = true);
          (this._gramielTaunterIndex = 2);
          this.C.Logger(`[UltraGramiel-v3] Assigned to taunt RIGHT crystal (mapId=3) - T1 (Gramiel taunter index 2)`);
        } else {
          if (className.Equals(this.RightCrystalT2, StringComparison.OrdinalIgnoreCase)) {
            (this.crystalMapId = 3);
            (this.isT1Taunter = false);
            (this._gramielTaunterIndex = 3);
            this.C.Logger(`[UltraGramiel-v3] Assigned to taunt RIGHT crystal (mapId=3) - T2 (Gramiel taunter index 3)`);
          } else {
            (this.crystalMapId = 2);
            (this.isT1Taunter = true);
            (this._gramielTaunterIndex = 0);
            this.C.Logger(`[UltraGramiel-v3] Class '${className}' not a taunter, defaulting to LEFT crystal DPS.`);
          }
        }
      }
    }
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraGramiel-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_gramiel_class-v3.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    this.ApplyTaunterClasses();
    (this.tauntCounter = 0);
    (this.lastCycleTime = DateTime.MinValue);
    (this.fightStartTime = DateTime.MinValue);
    (this._gramielFightStart = DateTime.MinValue);
    (this._gramielTauntLaunched = false);
    this.Enh.ApplyGramiel();
    this.C.Logger(`[UltraGramiel-v3] Class: ${((Bot.Player.CurrentClass?.Name) ?? "None")} | IsTaunter: ${this.IsTaunter()}`);
  }
  Fight() {
    let map = "ultragramiel";
    let boss = "Gramiel the Graceful";
    let bossDefeatedTemp = "Gramiel the Graceful Vanquished";
    let waitSyncFile = "ultra_gramiel.sync";
    let gramielFightTimeSyncFile = "UltraGramielFightTime.sync";
    let completionSyncFile = "UltraGramielCompletion.sync";
    let armySize = 4;
    let questId = 10301;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(gramielFightTimeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(skipThird, "Gramiel");
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(skipThird, false, "Gramiel");
    if (skipThird) {
      this.C.Logger("[UltraGramiel-v3] Taunter detected, equipping Scroll of Enrage.");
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
    (this.fightStartTime = DateTime.UtcNow);
    while ((!Bot.ShouldStop() && !this._wipeCts.IsCancellationRequested)) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        Bot.Sleep(500);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Gramiel the Graceful defeated. Finishing quest.");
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
      this.Pots.ActivateEquippedPotion();
      let anyCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (((x.MapID === 2) || (x.MapID === 3))))));
      if (anyCrystalAlive) {
        let targetCrystalMapId = this.GetAliveCrystalTarget(this.crystalMapId);
        if ((targetCrystalMapId === 0)) {
          Bot.Combat.Attack(1);
          Bot.Sleep(500);
          continue;
        }
        let otherCrystalMapId = ((this.crystalMapId === 2) ? 3 : 2);
        let myHP = ((((Bot.Monsters.CurrentAvailableMonsters || []).filter((x => (((x != null) && x.Alive) && (x.MapID === this.crystalMapId)))) || []).map((x => x.HP)) || [])[0] ?? null);
        let otherHP = ((((Bot.Monsters.CurrentAvailableMonsters || []).filter((x => (((x != null) && x.Alive) && (x.MapID === otherCrystalMapId)))) || []).map((x => x.HP)) || [])[0] ?? null);
        let lowHP = ((((myHP > 0) && (myHP < 50))) || (((otherHP > 0) && (otherHP < 50))));
        if (((myHP > 0) && (otherHP > 0))) {
          if ((lowHP && (otherHP > myHP))) {
            (targetCrystalMapId = otherCrystalMapId);
          } else {
            if ((!lowHP && (otherHP > (myHP + 30)))) {
              (targetCrystalMapId = otherCrystalMapId);
            }
          }
        }
        if (this._attackCrystal) {
          Bot.Combat.Attack(targetCrystalMapId);
          Bot.Sleep(500);
          continue;
        }
        Bot.Combat.Attack(targetCrystalMapId);
        Bot.Sleep(500);
        continue;
      }
      Bot.Combat.Attack(boss);
      if (!this._gramielTauntLaunched) {
        (this._gramielTauntLaunched = true);
        this.C.Logger("[UltraGramiel-v3] All crystals dead. Launching Gramiel pulse taunt rotation.");
        let gramielFightTimeSyncPath = this.Ultra.ResolveSyncPath(gramielFightTimeSyncFile);
        if ((this._gramielTaunterIndex === 0)) {
          this.C.Logger("[UltraGramiel-v3] Gramiel Taunter (Primary) \u2014 setting fight start time.");
          (this._gramielFightStart = UltraAsync.SetFightTime(this.C, gramielFightTimeSyncPath));
          UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this._gramielFightStart, 0, 4, this._tauntCts.Token);
        } else {
          this.C.Logger(`[UltraGramiel-v3] Gramiel Taunter (Index ${this._gramielTaunterIndex}) — reading fight start time.`);
          (this._gramielFightStart = UltraAsync.GetFightTime(this.Ultra, this.C, gramielFightTimeSyncPath));
          UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this._gramielFightStart, this._gramielTaunterIndex, 4, this._tauntCts.Token);
        }
        this.C.Logger(`[UltraGramiel-v3] Gramiel fight started — ${(Bot.Player.CurrentClass?.Name)} taunting on pulse ${this._gramielTaunterIndex} of 4.`);
      }
      Bot.Combat.Attack(1);
      Bot.Sleep(500);
    }
    if (this._wipeCts.IsCancellationRequested) {
      this._retreatComplete.WaitOne(TimeSpan.FromSeconds(120));
    }
  }
  GetAliveCrystalTarget(preferredCrystalMapId) {
    let otherCrystalMapId = ((preferredCrystalMapId === 2) ? 3 : 2);
    let preferredAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === preferredCrystalMapId))));
    if (preferredAlive) {
      return preferredCrystalMapId;
    }
    let otherAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === otherCrystalMapId))));
    return (otherAlive ? otherCrystalMapId : 0);
  }
  CrystalTauntAsync(targetMapId) {
    this.C.Logger(`[UltraGramiel-v3] CrystalTauntAsync started — 1s buffer, then 40 presses on mapId ${targetMapId}.`);
    Task.Delay(1000);
    for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
      if (!Bot.Player.Alive()) {
        break;
      }
      if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || (Bot.Player.Target.MapID !== targetMapId))) {
        Bot.Combat.Attack(targetMapId);
      }
      this.Engine.Cast(5);
      Task.Delay(25);
    }
  }
  AttackCrystalAsync(targetMapId) {
    this.C.Logger(`[UltraGramiel-v3] AttackCrystalAsync started — keeping target on mapId ${targetMapId} for 7s.`);
    Task.Delay(7000);
    (this._attackCrystal = false);
    this.C.Logger("[UltraGramiel-v3] AttackCrystalAsync done \u2014 returning to normal targeting.");
  }
  GramielMessageListener(packet) {
    try {
      let type = packet["params"].type;
      if ((!(type === "json"))) {
        return;
      }
      if (!Bot.Player.Alive()) {
        return;
      }
      let data = packet["params"].dataObj;
      let cmd = String(data.cmd);
      if ((cmd !== "ct")) {
        return;
      }
      if ((data.anims == null)) {
        return;
      }
      for (const anim of __iter(data.anims)) {
        if (((anim == null) || (anim.msg == null))) {
          continue;
        }
        let message = anim.msg;
        if (!(message || []).includes("The Grace Crystal prepares a defense shattering attack!")) {
          continue;
        }
        let sinceLastCycle = (DateTime.UtcNow - this.lastCycleTime);
        if ((sinceLastCycle.TotalSeconds < 10)) {
          continue;
        }
        (this.lastCycleTime = DateTime.UtcNow);
        this.tauntCounter++;
        let currentlyT1Turn = ((this.tauntCounter % 2) === 1);
        let shouldTauntNow = (((this.isT1Taunter && currentlyT1Turn)) || ((!this.isT1Taunter && !currentlyT1Turn)));
        this.C.Logger(`[UltraGramiel-v3] Crystal warning #${this.tauntCounter}, turn=${((currentlyT1Turn ? "T1" : "T2"))}, shouldTauntNow=${shouldTauntNow}`);
        if (shouldTauntNow) {
          let targetCrystal = this.GetAliveCrystalTarget(this.crystalMapId);
          if ((targetCrystal !== 0)) {
            (this._attackCrystal = true);
            this.C.Logger(`[UltraGramiel-v3] Firing CrystalTauntAsync + AttackCrystalAsync on mapId ${targetCrystal}.`);
            void (this.CrystalTauntAsync(targetCrystal));
            void (this.AttackCrystalAsync(targetCrystal));
          }
        }
      }
    } catch (_err) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraGramielv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
