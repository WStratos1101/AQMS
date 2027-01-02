// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/AscensionoftheEclipse.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var AscendEclipseTest = globalThis.AscendEclipseTest = class AscendEclipseTest {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "AscendEclipse_Test";
    this.Options = [({}), ({}), ({}), ({}), ({}), this.sArmy.packetDelay, CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.player1Class = "Legion Revenant";
    this.player2Class = "StoneCrusher";
    this.player3Class = "ArchPaladin";
    this.player4Class = "Lord of Order";
    this.lrSkillList = [3, 4, 2, 1];
    this.scSkillList = [3, 2, 4, 1];
    this.apSkillList = [2, 3, 1, 4];
    this.looSkillList = [2, 3, 1, 4];
    this.AscendedSolstice = "Ascended Solstice";
    this.AscendedMidnight = "Ascended Midnight";
    this.TauntItem = "Scroll of Enrage";
    this.autoEnhance = false;
    this.autoGetEnrage = false;
    this.usePotions = false;
    this.oracleClassTauntReset = false;
    this.runCount = 0;
    this.syncFilesClearedOnStartup = false;
    this.TargetEclipticOfferingCount = 0;
    this.EclipticOffering = "Ecliptic Offering";
    this.SkipSetOptions = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Engine() { return __singleton("CoreEngine"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  ScriptMain(bot) {
    if (!this.SkipSetOptions) {
      Core.SetOptions(true);
    }
    if ((this.sArmy.Players().length < 4)) {
      Core.Logger("Add 4 account names in the script options before starting.");
      if (!this.SkipSetOptions) {
        Core.SetOptions(false);
      }
      return;
    }
    (Core.PrivateRooms = true);
    let configuredRoom = Bot.Config.Get("privateRoomNumber");
    if (((configuredRoom >= 1000) && (configuredRoom <= 99999))) {
      (Core.PrivateRoomNumber = configuredRoom);
    } else {
      Core.Logger(`Invalid private room number '${configuredRoom}'. Generating a fallback room number.`);
      (Core.PrivateRoomNumber = this.sArmy.getRoomNr());
    }
    Core.Logger(`Army mode enabled: ${this.sArmy.Players().length} accounts, private room #${Core.PrivateRoomNumber}.`);
    (this.autoEnhance = Bot.Config.Get("autoEnhance"));
    (this.autoGetEnrage = true);
    (this.oracleClassTauntReset = Bot.Config.Get("oracleClassTauntReset"));
    (this.usePotions = Bot.Config.Get("usePotions"));
    this.SetupPartyFromPlayer1();
    this.EquipArmyClasses();
    if (this.autoEnhance) {
      this.ApplyEnhancements();
    }
    if ((this.usePotions && !this.oracleClassTauntReset)) {
      this.UseClassPotions();
    } else {
      if ((this.usePotions && this.oracleClassTauntReset)) {
        Core.Logger("[Potions] Skipping tonic/elixir usage because Oracle Class Taunt Reset is ON.");
      }
    }
    this.PrepareTauntRole();
    this.TryAcceptDailyQuest(9305, "Frozen Cycle");
    try {
      if ((this.TargetEclipticOfferingCount > 0)) {
        Core.AddDrop(this.EclipticOffering);
      }
      while (!Bot.ShouldStop()) {
        if (((this.TargetEclipticOfferingCount > 0) && Core.CheckInventory(this.EclipticOffering, this.TargetEclipticOfferingCount))) {
          Core.Logger(`[AscendEclipse] Reached target of ${this.TargetEclipticOfferingCount} ${this.EclipticOffering}; stopping.`);
          break;
        }
        this.RunAscendEclipse();
      }
    } finally {
      if (!this.SkipSetOptions) {
        Core.SetOptions(false);
      }
    }
  }
  RunAscendEclipse() {
    let run = ++this.runCount;
    let runCheckpoint = `AscendEclipse_${run}`;
    this.ResetReusableSyncFiles();
    this.ResetDungeonInstance("ascendeclipse", runCheckpoint);
    this.ArmyKillStarWithDeerCleanse("ascendeclipse", "Enter", "Left", `${runCheckpoint}_01`);
    this.ArmyKillMonsterWithRotatingAuraTaunt("ascendeclipse", "r1", "Left", "Suffocated Light", "Gathering Light", `${runCheckpoint}_03`, "Imprisoned Fairy");
    this.ArmyKillRoom2SplitTaunt("ascendeclipse", "r2", "Left", `${runCheckpoint}_05`);
    this.ArmyKillDualBoss("ascendeclipse", "r3", "Left", `${runCheckpoint}_07`);
    this.TryCompleteDailyQuest(9305, "Ecliptic Offering");
  }
  GetConfiguredClassForCurrentAccount() {
    let username = Core.Username();
    if (username.Equals(Bot.Config.Get("player1"), StringComparison.OrdinalIgnoreCase)) {
      return this.player1Class;
    }
    if (username.Equals(Bot.Config.Get("player2"), StringComparison.OrdinalIgnoreCase)) {
      return this.player2Class;
    }
    if (username.Equals(Bot.Config.Get("player3"), StringComparison.OrdinalIgnoreCase)) {
      return this.player3Class;
    }
    if (username.Equals(Bot.Config.Get("player4"), StringComparison.OrdinalIgnoreCase)) {
      return this.player4Class;
    }
    return ((Bot.Player.CurrentClass?.Name) ?? "");
  }
  ResetClassStateWithOracle(originalClass) {
    let resetClass = "Oracle";
    Bot.Skills.Pause();
    try {
      if (Core.CheckInventory(resetClass)) {
        this.EquipClassByName(resetClass);
        Bot.Sleep(1000);
      } else {
        Core.Logger("[Taunt Check] Oracle is missing, so class-state reset is limited to re-equipping the original class.");
      }
      if (!(!(originalClass) || String(originalClass).trim().length === 0)) {
        this.EquipClassByName(originalClass);
        Bot.Sleep(1000);
      }
    } finally {
      Bot.Skills.Resume();
    }
  }
  OracleResetBeforeRoomFight(checkpoint) {
    let assignedClass = this.GetConfiguredClassForCurrentAccount();
    let logPrefix = `[Taunt Setup ${checkpoint}]`;
    this.SyncArmy(`${checkpoint}_oracle_reset_ready.sync`);
    if (this.oracleClassTauntReset) {
      Core.Logger(`[Oracle Reset] Resetting class state before ${checkpoint}: Oracle -> ${assignedClass}.`);
      this.ResetClassStateWithOracle(assignedClass);
      Core.Logger(`[Oracle Reset] Class state reset complete before ${checkpoint}.`);
    } else {
      Core.Logger(`[Oracle Reset] Skipped before ${checkpoint}; option is OFF.`);
    }
    this.EnsureTauntItemEquipped(logPrefix);
    this.SyncArmy(`${checkpoint}_oracle_reset_done.sync`);
    Core.Logger(`[Oracle Reset] Class state reset complete before ${checkpoint}.`);
  }
  EnsureTauntItemEquipped(logPrefix) {
    if (!Core.CheckInventory(this.TauntItem)) {
      Core.Logger(`${logPrefix} ${this.TauntItem} is missing; boss charges will NOT be redirected.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(this.TauntItem)) {
      Bot.Inventory.EquipUsableItem(this.TauntItem);
      Bot.Sleep(750);
    }
    if (Bot.Inventory.IsEquipped(this.TauntItem)) {
      Core.Logger(`${logPrefix} ${this.TauntItem} equipped.`);
    } else {
      Core.Logger(`${logPrefix} Tried to equip ${this.TauntItem}, but it is not showing as equipped.`);
    }
  }
  LogR3Debug(cell, lastStatusLogAt, lastAuraLogAt, lastTarget) {
    let now = Environment.TickCount64;
    if (((now - lastStatusLogAt) <= 3000)) {
      return;
    }
    let solstice = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedSolstice || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    let midnight = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedMidnight || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    let solsticeText = ((solstice == null) ? "dead/missing" : `${solstice.HP}/${solstice.MaxHP} (${this.GetHpPercent(solstice.HP, solstice.MaxHP)}%)`);
    let midnightText = ((midnight == null) ? "dead/missing" : `${midnight.HP}/${midnight.MaxHP} (${this.GetHpPercent(midnight.HP, midnight.MaxHP)}%)`);
    Core.Logger(((`[r3 Status] HP: Solstice=${solsticeText}, Midnight=${midnightText}; ` + `Me: HP=${Bot.Player.HP()}, Alive=${Bot.Player.Alive()}, Cell=${Bot.Player.Cell()}, `) + `HasTarget=${Bot.Player.HasTarget}`));
    (lastStatusLogAt = now);
  }
  GetHpPercent(hp, maxHp) {
    if ((maxHp <= 0)) {
      return 0;
    }
    return ((hp * 100) / maxHp);
  }
  ArmyKillStarWithDeerCleanse(map, cell, pad, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    let noTargetSince = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase())) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase())) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
        Bot.Player.SetSpawnPoint();
      }
      let isDeerFocusPlayer = this.IsConfiguredAccount((Bot.Config.Get("player4") ?? ""));
      let hasSolarFlare = Bot.Self.HasActiveAura("Solar Flare");
      let target = this.PickEnterRoomTarget(isDeerFocusPlayer, hasSolarFlare, cell);
      Bot.Combat.Attack(target);
      this.UseClassSkills();
      Bot.Sleep(400);
      let fallenStarAlive = this.MonsterAvailable("Fallen Star", cell);
      let blesslessDeerAlive = this.MonsterAvailable("Blessless Deer", cell);
      if ((!fallenStarAlive && !blesslessDeerAlive)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
      }
    }
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillRoom2SplitTaunt(map, cell, pad, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.OracleResetBeforeRoomFight(checkpoint);
    this.KillRoom2SplitTaunt(cell, pad);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  PickEnterRoomTarget(isDeerFocusPlayer, hasSolarFlare, cell) {
    let fallenStarAlive = this.MonsterAvailable("Fallen Star", cell);
    let blesslessDeerAlive = this.MonsterAvailable("Blessless Deer", cell);
    if ((!fallenStarAlive && !blesslessDeerAlive)) {
      return "";
    }
    if ((isDeerFocusPlayer && blesslessDeerAlive)) {
      return "Blessless Deer";
    }
    if ((hasSolarFlare && blesslessDeerAlive)) {
      return "Blessless Deer";
    }
    if (fallenStarAlive) {
      return "Fallen Star";
    }
    return "Blessless Deer";
  }
  ArmyKillMonster(map, cell, pad, monster, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.KillFocusedMonster(monster, cell, pad);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillMonsterWithRotatingAuraTaunt(map, cell, pad, monster, auraName, checkpoint, nextMonster = null) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.OracleResetBeforeRoomFight(checkpoint);
    this.KillFocusedMonsterWithLrApAuraTaunt(monster, auraName, cell, pad, nextMonster);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillWithDelayedTaunt(map, cell, pad, monster, checkpoint, sunSide, enrageMessage, tauntOffsetSeconds = 6) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    let isTaunter = (sunSide ? this.IsSunTaunter() : this.IsMoonTaunter());
    let startingTaunterConfig = (sunSide ? "player1" : "player3");
    this.BossFight(monster, cell, enrageMessage, isTaunter, tauntOffsetSeconds, startingTaunterConfig);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillDualBoss(map, cell, pad, checkpoint) {
    let resetCount = 0;
    while (!Bot.ShouldStop()) {
      let attemptCheckpoint = ((resetCount === 0) ? checkpoint : `${checkpoint}_retry_${resetCount}`);
      this.JoinAndFocus(map, cell, pad);
      this.SyncArmy(`${attemptCheckpoint}_ready.sync`);
      this.OracleResetBeforeRoomFight(attemptCheckpoint);
      if (this.DualBossFight(cell, pad, attemptCheckpoint)) {
        break;
      }
      resetCount++;
      Core.Logger(`[r3 Reset] Player death detected; resetting dual boss fight. Attempt #${resetCount}.`);
      this.ResetR3Fight(map, "r3a", "Left", cell, pad, `${attemptCheckpoint}_soft_reset`);
    }
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  DualBossFight(cell, pad, checkpoint) {
    const __self = this;
    let ts = null;
    let raw = null;
    let lastR3StatusLogAt = 0;
    let lastR3AuraLogAt = 0;
    let lastR3Target = "";
    let sunCycle = 0;
    let moonCycle = 0;
    let sunNeedsEnrage = false;
    let moonNeedsEnrage = false;
    let sunHandledThisCycle = true;
    let moonHandledThisCycle = true;
    let lastSunTriggerAt = 0;
    let lastMoonTriggerAt = 0;
    let lastSunWaitingLogCycle = 0;
    let lastMoonWaitingLogCycle = 0;
    let fightSpawnSet = false;
    let noTargetSince = 0;
    let solsticeFocusUntil = (Environment.TickCount64 + 0);
    let deathResetPath = this.SyncGroupPath(`${checkpoint}_death_reset.signal`);
    let splitPhaseAnnounced = false;
    Core.Logger("[r3 Focus] No all-Solstice opener; using split target with HP balance guard.");
    (Bot.Flash.FlashCall += Listener);
    try {
      while (!Bot.ShouldStop()) {
        if (DeathResetRequested()) {
          Core.Logger("[r3 Reset] Another player died; resetting dual boss fight.");
          return false;
        }
        if (!Bot.Player.Alive()) {
          RequestDeathReset();
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          return false;
        }
        ReturnToFightCell();
        let mySlot = this.GetMyPlayerSlot();
        this.LogR3Debug(cell, lastR3StatusLogAt, lastR3AuraLogAt, lastR3Target);
        let solsticeAliveNow = this.MonsterAvailable(this.AscendedSolstice, cell);
        let midnightAliveNow = this.MonsterAvailable(this.AscendedMidnight, cell);
        if ((!solsticeAliveNow && !midnightAliveNow)) {
          (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
          if (((Environment.TickCount64 - noTargetSince) > 500)) {
            return true;
          }
        } else {
          (noTargetSince = 0);
        }
        if (!solsticeAliveNow) {
          (sunNeedsEnrage = false);
          (sunHandledThisCycle = true);
        }
        if (!midnightAliveNow) {
          (moonNeedsEnrage = false);
          (moonHandledThisCycle = true);
        }
        if (!this.IsSunTaunter()) {
          (sunNeedsEnrage = false);
          (sunHandledThisCycle = true);
        }
        if (!this.IsMoonTaunter()) {
          (moonNeedsEnrage = false);
          (moonHandledThisCycle = true);
        }
        if (((this.IsSunTaunter() && sunNeedsEnrage) && !sunHandledThisCycle)) {
          let assignedSunSlot = (((sunCycle % 2) === 1) ? 2 : 3);
          if ((mySlot === assignedSunSlot)) {
            Core.Logger(`[Sun Taunt] Sun cycle #${sunCycle}; my slot player${mySlot} is assigned.`);
            let taunted = this.TryR3Taunt("[Sun Taunt]", this.AscendedSolstice, cell);
            if (taunted) {
              (sunNeedsEnrage = false);
              (sunHandledThisCycle = true);
            }
          } else {
            if ((lastSunWaitingLogCycle !== sunCycle)) {
              Core.Logger(`[Sun Taunt] Sun cycle #${sunCycle}; assigned to player${assignedSunSlot}, my slot is player${mySlot}. Continuing fight.`);
              (lastSunWaitingLogCycle = sunCycle);
            }
            (sunNeedsEnrage = false);
            (sunHandledThisCycle = true);
          }
        }
        if (((this.IsMoonTaunter() && moonNeedsEnrage) && !moonHandledThisCycle)) {
          let assignedMoonSlot = (((moonCycle % 2) === 1) ? 1 : 4);
          if ((mySlot === assignedMoonSlot)) {
            Core.Logger(`[Moon Taunt] Moon cycle #${moonCycle}; my slot player${mySlot} is assigned.`);
            let taunted = this.TryR3Taunt("[Moon Taunt]", this.AscendedMidnight, cell);
            if (taunted) {
              (moonNeedsEnrage = false);
              (moonHandledThisCycle = true);
            }
          } else {
            if ((lastMoonWaitingLogCycle !== moonCycle)) {
              Core.Logger(`[Moon Taunt] Moon cycle #${moonCycle}; assigned to player${assignedMoonSlot}, my slot is player${mySlot}. Continuing fight.`);
              (lastMoonWaitingLogCycle = moonCycle);
            }
            (moonNeedsEnrage = false);
            (moonHandledThisCycle = true);
          }
        }
        if ((!splitPhaseAnnounced && (Environment.TickCount64 >= solsticeFocusUntil))) {
          Core.Logger("[r3 Focus] Split target with HP balance guard active.");
          (splitPhaseAnnounced = true);
        }
        let target = (((Environment.TickCount64 < solsticeFocusUntil) && this.MonsterAvailable(this.AscendedSolstice, cell)) ? this.AscendedSolstice : this.GetR3FocusTarget(cell));
        if (!(!(target) || String(target).trim().length === 0)) {
          Bot.Combat.Attack(target);
          this.UseClassSkills();
        }
        Bot.Sleep(300);
        let solsticeAlive = this.MonsterAvailable(this.AscendedSolstice, cell);
        let midnightAlive = this.MonsterAvailable(this.AscendedMidnight, cell);
        if ((!solsticeAlive && !midnightAlive)) {
          (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
          if (((Environment.TickCount64 - noTargetSince) > 1800)) {
            return true;
          }
        } else {
          (noTargetSince = 0);
        }
      }
    } finally {
      (Bot.Flash.FlashCall -= Listener);
    }
    return false;
    function RequestDeathReset() {
      Core.Logger("[r3 Death Reset] I died; requesting r3 reset.");
      __self.WriteSyncLines(deathResetPath, Array.from((__self.ReadSyncLines(deathResetPath) || []).filter((l => !String(l || "").toLowerCase().startsWith(String(`${checkpoint}:` || "").toLowerCase()))).Append(`${checkpoint}:${String(Core.Username() || "").toLowerCase()}:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`) || []));
    }
    function DeathResetRequested() {
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      return ((__self.ReadSyncLines(deathResetPath) || []).map((l => String(l || "").split(":"))) || []).some((p => ((((p.length >= 3) && p[0].Equals(checkpoint, StringComparison.OrdinalIgnoreCase)) && long.TryParse(p[2], null)) && ((now - ts) <= 120))));
    }
    function ReturnToFightCell() {
      if ((String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase())) {
        if (!fightSpawnSet) {
          Bot.Player.SetSpawnPoint();
          (fightSpawnSet = true);
        }
        return;
      }
      Core.Logger(`[Recover] Returning to ${cell} after respawn/desync.`);
      Bot.Map.Jump(cell, pad, false);
      Bot.Wait.ForCellChange(cell);
      Bot.Player.SetSpawnPoint();
      (fightSpawnSet = true);
      Bot.Sleep(500);
    }
    function Listener(name, args) {
      try {
        if (((name !== "pext") && (name !== "packetFromServer"))) {
          return;
        }
        if ((((args.length === 0) || (!((raw = args[0]) != null))) || !(raw || []).includes("Converges"))) {
          return;
        }
        let data = null;
        if ((name === "pext")) {
          let packet = JsonConvert.DeserializeObject(raw);
          if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(__c["params"])))(packet)) === "json")) {
            (data = packet["params"]["dataObj"]);
          }
        } else {
          if ((name === "packetFromServer")) {
            let packet = JsonConvert.DeserializeObject(raw);
            (data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet)));
          }
        }
        if (((data == null) || (((__c => __c == null ? null : String(__c))(data["cmd"])) !== "ct"))) {
          return;
        }
        let sunTriggered = false;
        let moonTriggered = false;
        if ((data["anims"] != null)) {
          for (const a of __iter(data.anims)) {
            if (((a?.msg) == null)) {
              continue;
            }
            let msg = a.msg;
            if ((msg.IndexOf("The Sun Converges", StringComparison.OrdinalIgnoreCase) >= 0)) {
              (sunTriggered = true);
            }
            if ((msg.IndexOf("The Moon Converges", StringComparison.OrdinalIgnoreCase) >= 0)) {
              (moonTriggered = true);
            }
          }
        }
        if ((((!sunTriggered || !moonTriggered)) && (data["a"] != null))) {
          for (const a of __iter(data.a)) {
            if ((((a == null) || (((__c => __c == null ? null : String(__c))(a["cmd"])) !== "aura\u002B")) || (a["auras"] == null))) {
              continue;
            }
            for (const aura of __iter(a["auras"])) {
              if ((((aura?.msgOn) == null) || !aura.isNew)) {
                continue;
              }
              let msg = aura.msgOn;
              if ((msg.IndexOf("The Sun Converges", StringComparison.OrdinalIgnoreCase) >= 0)) {
                (sunTriggered = true);
              }
              if ((msg.IndexOf("The Moon Converges", StringComparison.OrdinalIgnoreCase) >= 0)) {
                (moonTriggered = true);
              }
            }
          }
        }
        let now = Environment.TickCount64;
        if ((sunTriggered && ((now - lastSunTriggerAt) > 1500))) {
          (lastSunTriggerAt = now);
          sunCycle++;
          (sunNeedsEnrage = true);
          (sunHandledThisCycle = false);
          let assignedSunSlot = (((sunCycle % 2) === 1) ? 2 : 3);
          Core.Logger(`[Sun Taunt] 'The Sun Converges' detected. Sun cycle #${sunCycle}; assigned to player${assignedSunSlot}.`);
        }
        if ((moonTriggered && ((now - lastMoonTriggerAt) > 1500))) {
          (lastMoonTriggerAt = now);
          moonCycle++;
          (moonNeedsEnrage = true);
          (moonHandledThisCycle = false);
          let assignedMoonSlot = (((moonCycle % 2) === 1) ? 1 : 4);
          Core.Logger(`[Moon Taunt] 'The Moon Converges' detected. Moon cycle #${moonCycle}; assigned to player${assignedMoonSlot}.`);
        }
      } catch (_err) {
      }
    }
  }
  TryR3Taunt(logPrefix, bossName, cell) {
    if (!this.MonsterAvailable(bossName, cell)) {
      Core.Logger(`${logPrefix} ${bossName} is not available; cannot taunt.`);
      return false;
    }
    Core.Logger(`${logPrefix} Targeting ${bossName} for Scroll of Enrage.`);
    Core.Logger(`${logPrefix} Force-using Scroll of Enrage on ${bossName}; skipping CanUseSkill(5) gate.`);
    Bot.Skills.Pause();
    try {
      for (let attempt = 1; ((attempt <= 10) && !Bot.ShouldStop()); attempt++) {
        if (!this.MonsterAvailable(bossName, cell)) {
          Core.Logger(`${logPrefix} ${bossName} died/disappeared during taunt attempts; treating taunt as handled.`);
          return true;
        }
        Core.Logger(`${logPrefix} Scroll attempt ${attempt}/10.`);
        Bot.Combat.Attack(bossName);
        Bot.Sleep(100);
        Bot.Combat.CancelAutoAttack();
        Core.UsePotion();
        let confirmEnd = (Environment.TickCount64 + 500);
        while ((!Bot.ShouldStop() && (Environment.TickCount64 < confirmEnd))) {
          Bot.Sleep(100);
          if (!this.MonsterAvailable(bossName, cell)) {
            Core.Logger(`${logPrefix} ${bossName} died/disappeared while confirming Enrage; treating taunt as handled.`);
            return true;
          }
          if (((Bot.Player.HasTarget && (Bot.Target != null)) && (Bot.Target.Auras || []).some((x => (((x.Name.Equals("Focus", StringComparison.OrdinalIgnoreCase) || x.Name.Equals("Reckless", StringComparison.OrdinalIgnoreCase))) && (x.RemainingTime > 4)))))) {
            Core.Logger(`${logPrefix} Enrage confirmed on ${bossName}.`);
            return true;
          }
        }
        Bot.Sleep(150);
      }
      Core.Logger(`${logPrefix} Scroll force-use attempts failed; Enrage was not confirmed on ${bossName}.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  ResetR3Fight(map, safeCell, safePad, bossCell, bossPad, checkpoint) {
    Bot.Skills.Pause();
    try {
      Core.Logger(`[r3 Death Reset] Stopping combat and moving to ${safeCell}.`);
      Bot.Combat.CancelAutoAttack();
      if (!Bot.Player.Alive()) {
        Core.Logger("[r3 Death Reset] I am dead; waiting to respawn before moving to safe cell.");
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 30);
        Bot.Sleep(1000);
      }
      if (!(String(Bot.Map.Name() || "").toLowerCase() === String(map || "").toLowerCase())) {
        this.JoinShrineDungeon(map, safeCell, safePad);
      }
      if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(safeCell || "").toLowerCase())) {
        Bot.Map.Jump(safeCell, safePad, false);
        Bot.Wait.ForCellChange(safeCell);
      }
      Bot.Player.SetSpawnPoint();
      Core.Logger(`[r3 Death Reset] Reached ${safeCell}; waiting for all accounts.`);
      this.SyncArmy(`${checkpoint}_all_in_safe_cell.sync`);
      if (!Bot.Player.Alive()) {
        Core.Logger("[r3 Death Reset] I died during retreat; waiting to respawn again.");
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 30);
        Bot.Sleep(1000);
        if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(safeCell || "").toLowerCase())) {
          Bot.Map.Jump(safeCell, safePad, false);
          Bot.Wait.ForCellChange(safeCell);
        }
        Bot.Player.SetSpawnPoint();
      }
      this.SyncArmy(`${checkpoint}_all_alive_safe.sync`);
      Core.Logger(`[r3 Death Reset] Everyone synced in ${safeCell}; returning to ${bossCell}.`);
      Bot.Map.Jump(bossCell, bossPad, false);
      Bot.Wait.ForCellChange(bossCell);
      Bot.Player.SetSpawnPoint();
      Bot.Sleep(1000);
      this.SyncArmy(`${checkpoint}_all_returned_to_r3.sync`);
      Core.Logger("[r3 Death Reset] r3 retry ready.");
    } finally {
      Bot.Skills.Resume();
    }
  }
  GetR3FocusTarget(cell) {
    let solstice = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedSolstice || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    let midnight = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedMidnight || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    if (((solstice == null) && (midnight == null))) {
      return "";
    }
    if ((solstice == null)) {
      return this.AscendedMidnight;
    }
    if ((midnight == null)) {
      return this.AscendedSolstice;
    }
    let solsticePct = this.GetHpPercent(solstice.HP, solstice.MaxHP);
    let midnightPct = this.GetHpPercent(midnight.HP, midnight.MaxHP);
    let gap = (midnightPct - solsticePct);
    let mySlot = this.GetMyPlayerSlot();
    if ((gap >= 7)) {
      return this.AscendedMidnight;
    }
    if ((gap >= 4)) {
      if ((mySlot === 2)) {
        return this.AscendedMidnight;
      }
      if ((mySlot === 3)) {
        return this.AscendedSolstice;
      }
      if (((mySlot === 1) || (mySlot === 4))) {
        return this.AscendedMidnight;
      }
    }
    if (((mySlot === 2) || (mySlot === 3))) {
      return this.AscendedSolstice;
    }
    if (((mySlot === 1) || (mySlot === 4))) {
      return this.AscendedMidnight;
    }
    return ((solsticePct >= midnightPct) ? this.AscendedSolstice : this.AscendedMidnight);
  }
  PickHigherHpBoss(cell) {
    let solstice = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedSolstice || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    let midnight = ((Bot.Monsters.MapMonsters || []).find((m => ((((m != null) && (String(m.Name || "").toLowerCase() === String(this.AscendedMidnight || "").toLowerCase())) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && m.Alive))) ?? null);
    if (((solstice == null) && (midnight == null))) {
      return "";
    }
    if ((solstice == null)) {
      return this.AscendedMidnight;
    }
    if ((midnight == null)) {
      return this.AscendedSolstice;
    }
    let solsticePct = ((solstice.MaxHP > 0) ? (solstice.HP / solstice.MaxHP) : 0);
    let midnightPct = ((midnight.MaxHP > 0) ? (midnight.HP / midnight.MaxHP) : 0);
    return ((solsticePct >= midnightPct) ? this.AscendedSolstice : this.AscendedMidnight);
  }
  BossFight(monster, cell, enrageMessage, isTaunter, tauntOffsetSeconds = 0, startingTaunterConfig = "player2") {
    const __self = this;
    let needsEnrage = false;
    let usedEnrage = false;
    let usedLastEnrage = (isTaunter && Bot.Player.Username().Equals((Bot.Config.Get(startingTaunterConfig) ?? ""), StringComparison.OrdinalIgnoreCase));
    let tauntTime = DateTimeOffset.MinValue;
    let noTargetSince = 0;
    let fightSpawnSet = false;
    (Bot.Flash.FlashCall += Listener);
    try {
      while (!Bot.ShouldStop()) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          ReturnToFightCell(cell);
          Bot.Sleep(500);
          continue;
        }
        ReturnToFightCell(cell);
        if (((isTaunter && needsEnrage) && !usedEnrage)) {
          if (((!usedLastEnrage && Bot.Player.HasTarget) && (((tauntOffsetSeconds <= 0) || (DateTimeOffset.Now > tauntTime))))) {
            Core.Logger(`[Taunt] '${enrageMessage}' — my turn, applying Scroll of Enrage...`);
            Bot.Skills.Pause();
            while ((((!Bot.ShouldStop() && Bot.Player.HasTarget) && needsEnrage) && !usedEnrage)) {
              Bot.Combat.CancelAutoAttack();
              Core.UsePotion();
              Bot.Sleep(200);
              if ((Bot.Player.HasTarget && (((Bot.Target.Auras || []).some((x => (x.Name.Equals("Focus", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))) || (Bot.Target.Auras || []).some((x => (x.Name.Equals("Reckless", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))))))) {
                (usedEnrage = true);
                (needsEnrage = false);
                (usedLastEnrage = true);
                Core.Logger("[Taunt] Enrage confirmed!");
              } else {
                Bot.Sleep(200);
              }
            }
            Bot.Skills.Resume();
          } else {
            if (usedLastEnrage) {
              Core.Logger(`[Taunt] '${enrageMessage}' — other taunter's turn.`);
              (usedEnrage = true);
              (needsEnrage = false);
              (usedLastEnrage = false);
            }
          }
        }
        if (((!needsEnrage || usedEnrage) || !Bot.Player.HasTarget)) {
          Bot.Combat.Attack(monster);
          this.UseClassSkills();
        }
        Bot.Sleep(300);
        if (Bot.Player.HasTarget) {
          (noTargetSince = 0);
        } else {
          if (!this.MonsterAvailable(monster, cell)) {
            (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
            if (((Environment.TickCount64 - noTargetSince) > 1800)) {
              break;
            }
          } else {
            (noTargetSince = 0);
          }
        }
      }
    } finally {
      (Bot.Flash.FlashCall -= Listener);
    }
    function ReturnToFightCell(targetCell) {
      if ((String(Bot.Player.Cell() || "").toLowerCase() === String(targetCell || "").toLowerCase())) {
        if (!fightSpawnSet) {
          Bot.Player.SetSpawnPoint();
          (fightSpawnSet = true);
        }
        return;
      }
      Core.Logger(`[Recover] Returning to ${targetCell} after respawn/desync.`);
      Bot.Map.Jump(targetCell, "Left", false);
      Bot.Wait.ForCellChange(targetCell);
      Bot.Player.SetSpawnPoint();
      (fightSpawnSet = true);
      Bot.Sleep(500);
    }
    function Listener(name, args) {
      try {
        let data = null;
        if ((name === "pext")) {
          let packet = JsonConvert.DeserializeObject(args[0]);
          if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(__c["params"])))(packet)) === "json")) {
            (data = packet["params"]["dataObj"]);
          }
        } else {
          if ((name === "packetFromServer")) {
            let packet = JsonConvert.DeserializeObject(args[0]);
            (data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet)));
          }
        }
        if (((data == null) || (((__c => __c == null ? null : String(__c))(data["cmd"])) !== "ct"))) {
          return;
        }
        let triggered = false;
        if ((data["anims"] != null)) {
          for (const a of __iter(data.anims)) {
            if ((((a?.msg) != null) && ((a.msg).IndexOf(enrageMessage, StringComparison.OrdinalIgnoreCase) >= 0))) {
              (triggered = true);
              break;
            }
          }
        }
        if ((!triggered && (data["a"] != null))) {
          for (const a of __iter(data.a)) {
            if ((((a != null) && (((__c => __c == null ? null : String(__c))(a["cmd"])) === "aura\u002B")) && (a["auras"] != null))) {
              for (const aura of __iter(a["auras"])) {
                if (((((aura?.msgOn) != null) && ((aura.msgOn).IndexOf(enrageMessage, StringComparison.OrdinalIgnoreCase) >= 0)) && aura.isNew)) {
                  (triggered = true);
                  break;
                }
              }
            }
          }
        }
        if (!triggered) {
          return;
        }
        (needsEnrage = true);
        (usedEnrage = false);
        if ((tauntOffsetSeconds > 0)) {
          (tauntTime = DateTimeOffset.Now.AddSeconds(tauntOffsetSeconds));
        }
        Core.Logger(`[Taunt] '${enrageMessage}' — ${(((tauntOffsetSeconds > 0) ? `enraging in ${tauntOffsetSeconds}s` : "enraging now"))}.`);
      } catch (_err) {
      }
    }
  }
  SetupPartyFromPlayer1() {
    let player1 = (Bot.Config.Get("player1") ?? "");
    let player2 = (Bot.Config.Get("player2") ?? "");
    let player3 = (Bot.Config.Get("player3") ?? "");
    let player4 = (Bot.Config.Get("player4") ?? "");
    if ((!(player1) || String(player1).trim().length === 0)) {
      Core.Logger("[Party] No player1 configured; skipping party setup.");
      return;
    }
    (Bot.Flash.FlashCall += this.PartyInviteListener);
    try {
      this.SyncArmy("party_setup_ready.sync");
      this.EnsurePartyInvites();
      if (this.IsConfiguredAccount(player1)) {
        Core.Logger("[Party] I am player1; inviting the other accounts.");
        this.PartyInvite(player2);
        Bot.Sleep(750);
        this.PartyInvite(player3);
        Bot.Sleep(750);
        this.PartyInvite(player4);
        Bot.Sleep(750);
      } else {
        Core.Logger("[Party] Waiting for player1 party invite.");
      }
      Bot.Sleep(5000);
      this.SyncArmy("party_setup_done.sync");
    } finally {
      (Bot.Flash.FlashCall -= this.PartyInviteListener);
    }
  }
  EnsurePartyInvites() {
    let partyEnabled = Bot.Flash.GetGameObject("uoPref.bParty");
    if (!partyEnabled) {
      Core.Logger("Party invites enabled");
      Bot.Send.Packet("%xt%zm%cmd%1%uopref%bParty%true%");
      Bot.Sleep(500);
      return true;
    }
    Core.Logger("Party invites already enabled");
    return true;
  }
  PartyInvite(name) {
    if ((!(name) || String(name).trim().length === 0)) {
      return;
    }
    if (name.Equals(Core.Username(), StringComparison.OrdinalIgnoreCase)) {
      return;
    }
    Core.Logger("[Party] Sending invite to configured account.");
    Bot.Send.Packet(`%xt%zm%gp%1%pi%${name}%`);
  }
  PartyAccept(partyID) {
    Bot.Send.Packet(`%xt%zm%gp%1%pa%${partyID}%`);
  }
  PartyOn() {
    Bot.Send.Packet("%xt%zm%cmd%1%partyon%");
  }
  PartyInviteListener(name, args) {
    try {
      if ((name !== "pext")) {
        return;
      }
      let packet = JsonConvert.DeserializeObject(args[0]);
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(__c["params"])))(packet)) !== "json")) {
        return;
      }
      let data = packet["params"]["dataObj"];
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["cmd"])))(data)) !== "pi")) {
        return;
      }
      let partyID = data.pid;
      this.PartyAccept(partyID);
      Core.Logger("[Party] Accepted player1\u0027s party invite.");
      Bot.Sleep(1000);
      Bot.Map.Jump(Bot.Player.Cell(), Bot.Player.Pad());
    } catch (_err) {
    }
  }
  SyncGroupPath(syncFile) {
    let group = this.GetSyncGroup(syncFile);
    return this.Ultra.ResolveSyncPath(`AscendEclipse_${Core.PrivateRoomNumber}_${group}.sync`);
  }
  GetSyncGroup(syncFile) {
    let name = String(syncFile || "").toLowerCase();
    if ((name || []).includes("party")) {
      return "setup";
    }
    if (((((name || []).includes("reset") || (name || []).includes("whitemap")) || (name || []).includes("rejoined")) || (name || []).includes("restock"))) {
      return "reset";
    }
    return "run";
  }
  ResetReusableSyncFiles() {
    if (this.syncFilesClearedOnStartup) {
      return;
    }
    Core.Logger("[Sync] Moving to /whitemap before clearing startup sync files.");
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    let isPlayer1 = this.IsConfiguredAccount((Bot.Config.Get("player1") ?? ""));
    if (!isPlayer1) {
      Core.Logger("[Sync] Waiting briefly while player1 clears startup sync files.");
      Bot.Sleep(1500);
      (this.syncFilesClearedOnStartup = true);
      Core.Logger("[Sync] Done waiting for player1 startup sync clear.");
      return;
    }
    Core.Logger("[Sync] Player1 is clearing startup sync files for AscendEclipse.");
    this.ResetSyncFile(this.SyncGroupPath("AscendEclipse_reset_ready.sync"));
    this.ResetSyncFile(this.SyncGroupPath("AscendEclipse_run_ready.sync"));
    (this.syncFilesClearedOnStartup = true);
    Core.Logger("[Sync] Startup sync files cleared.");
    Bot.Sleep(1500);
  }
  ResetSyncFile(path) {
    try {
      let dir = Path.GetDirectoryName(path);
      if (!(!(dir) || String(dir).trim().length === 0)) {
        Directory.CreateDirectory(dir);
      }
      File.WriteAllText(path, "");
    } catch (_err) {
      Bot.Sleep(100);
    }
  }
  SyncArmy(syncFile) {
    let ts = null;
    let partySize = this.sArmy.Players().length;
    if ((partySize <= 1)) {
      return;
    }
    let path = this.SyncGroupPath(syncFile);
    let username = String(Core.Username() || "").toLowerCase();
    let checkpoint = String(syncFile || "").replaceAll(":", "_");
    while (!Bot.ShouldStop()) {
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let lines = this.ReadSyncLines(path);
      (lines = Array.from(((lines || []).filter((l => !String(l || "").toLowerCase().startsWith(String(`${checkpoint}:${username}:` || "").toLowerCase()))) || []).filter((l => !this.IsStaleSyncLine(l, now))) || []));
      this.WriteSyncLines(path, Array.from(lines.Append(`${checkpoint}:${username}:ready:${now}`) || []));
      let ready = ((((this.ReadSyncLines(path) || []).map((l => String(l || "").split(":"))) || []).filter((p => ((((p.length >= 4) && p[0].Equals(checkpoint, StringComparison.OrdinalIgnoreCase)) && long.TryParse(p[3], null)) && ((now - ts) <= 120)))) || []).map((p => p[1])).Distinct(StringComparer.OrdinalIgnoreCase) || []).length;
      if ((ready >= partySize)) {
        return;
      }
      Bot.Sleep(250);
    }
  }
  ReadSyncLines(path) {
    try {
      return (File.Exists(path) ? Array.from((File.ReadAllLines(path) || []).filter((l => !(!(l) || String(l).trim().length === 0))) || []) : Array.Empty());
    } catch (_err) {
      Bot.Sleep(100);
      return Array.Empty();
    }
  }
  WriteSyncLines(path, lines) {
    try {
      let dir = Path.GetDirectoryName(path);
      if (!(!(dir) || String(dir).trim().length === 0)) {
        Directory.CreateDirectory(dir);
      }
      File.WriteAllLines(path, lines);
    } catch (_err) {
      Bot.Sleep(100);
    }
  }
  IsStaleSyncLine(line, now) {
    let ts = null;
    let maxAgeSeconds = 600;
    let lastColon = line.LastIndexOf(":");
    if (((lastColon < 0) || (lastColon === (line.length - 1)))) {
      return false;
    }
    if (!long.TryParse((line || []).slice(((lastColon + 1))), null)) {
      return false;
    }
    return ((now - ts) > maxAgeSeconds);
  }
  UseClassSkills() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.UseFirstAvailableSkill(this.lrSkillList);
        break;
      case "stonecrusher":
      case "infinity titan":
        this.UseFirstAvailableSkill(this.scSkillList);
        break;
      case "archpaladin":
        this.UseFirstAvailableSkill(this.apSkillList);
        break;
      case "lord of order":
        this.UseFirstAvailableSkill(this.looSkillList);
        break;
    }
  }
  UseFirstAvailableSkill(skillPriority) {
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      return;
    }
    for (const skill of __iter(skillPriority)) {
      if (Bot.Skills.CanUseSkill(skill)) {
        Bot.Skills.UseSkill(skill);
        return;
      }
    }
  }
  UseStrictSkillRotation(skillList, skillIndex) {
    if ((Bot.Player.HasTarget && ((Bot.Player.Target?.HP) > 0))) {
      let skill = skillList[skillIndex];
      if (Bot.Skills.CanUseSkill(skill)) {
        Bot.Skills.UseSkill(skill);
        (skillIndex = (((skillIndex + 1)) % skillList.length));
      }
    }
  }
  KillFocusedMonster(monster, cell, pad) {
    let noTargetSince = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if ((Bot.Player.Cell() !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
      }
      Bot.Combat.Attack(monster);
      this.UseClassSkills();
      Bot.Sleep(400);
      if (Bot.Player.HasTarget) {
        (noTargetSince = 0);
        continue;
      }
      if (!this.MonsterAvailable(monster, cell)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
        Bot.Sleep(300);
      }
    }
  }
  KillRoom2SplitTaunt(cell, pad) {
    let noTargetSince = 0;
    let lrMoonlightGazeArmed = false;
    let lrMoonlightGazeTaunted = false;
    let lrTauntAt = 0;
    let scSunsWarmthArmed = false;
    let scSunsWarmthTaunted = false;
    let scTauntAt = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if ((Bot.Player.Cell() !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
        Bot.Player.SetSpawnPoint();
      }
      let isStoneCrusher = ((String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("StoneCrusher" || "").toLowerCase()) || (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("Infinity Titan" || "").toLowerCase()));
      let isLegionRevenant = (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("Legion Revenant" || "").toLowerCase());
      let sunsetKnightAlive = this.MonsterAvailable("Sunset Knight", cell);
      let moonHazeAlive = this.MonsterAvailable("Moon Haze", cell);
      let target = "";
      if (isStoneCrusher) {
        (target = (sunsetKnightAlive ? "Sunset Knight" : "Moon Haze"));
      } else {
        (target = (moonHazeAlive ? "Moon Haze" : "Sunset Knight"));
      }
      if (!(!(target) || String(target).trim().length === 0)) {
        Bot.Combat.Attack(target);
      }
      if (((isLegionRevenant && (target === "Moon Haze")) && moonHazeAlive)) {
        let moonlightGazeActive = Bot.Self.HasActiveAura("Moonlight Gaze");
        if ((moonlightGazeActive && !lrMoonlightGazeArmed)) {
          (lrMoonlightGazeArmed = true);
          (lrMoonlightGazeTaunted = false);
          (lrTauntAt = (Environment.TickCount64 + 6000));
          Core.Logger("[r2 LR Taunt] Moonlight Gaze detected on Moon Haze. Taunting in 6 seconds.");
        }
        if (((lrMoonlightGazeArmed && !lrMoonlightGazeTaunted) && (Environment.TickCount64 >= lrTauntAt))) {
          (lrMoonlightGazeTaunted = this.TauntCurrentTarget("[r2 LR Taunt]", "Moon Haze"));
        } else {
          this.UseClassSkills();
          Bot.Sleep(400);
        }
        if ((!moonlightGazeActive && lrMoonlightGazeTaunted)) {
          (lrMoonlightGazeArmed = false);
          (lrMoonlightGazeTaunted = false);
          (lrTauntAt = 0);
        }
      } else {
        if (((isStoneCrusher && (target === "Sunset Knight")) && sunsetKnightAlive)) {
          let sunsWarmthActive = Bot.Self.HasActiveAura("Sun\u0027s Warmth");
          if ((sunsWarmthActive && !scSunsWarmthArmed)) {
            (scSunsWarmthArmed = true);
            (scSunsWarmthTaunted = false);
            (scTauntAt = (Environment.TickCount64 + 6000));
            Core.Logger("[r2 SC Taunt] Sun\u0027s Warmth detected on Sunset Knight. Taunting in 6 seconds.");
          }
          if (((scSunsWarmthArmed && !scSunsWarmthTaunted) && (Environment.TickCount64 >= scTauntAt))) {
            (scSunsWarmthTaunted = this.TauntCurrentTarget("[r2 SC Taunt]", "Sunset Knight"));
          } else {
            this.UseClassSkills();
            Bot.Sleep(400);
          }
          if ((!sunsWarmthActive && scSunsWarmthTaunted)) {
            (scSunsWarmthArmed = false);
            (scSunsWarmthTaunted = false);
            (scTauntAt = 0);
          }
        } else {
          this.UseClassSkills();
          Bot.Sleep(400);
        }
      }
      if ((!sunsetKnightAlive && !moonHazeAlive)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
      }
    }
  }
  TauntCurrentTarget(logPrefix, expectedTarget, maxAttempts = 10) {
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      Bot.Sleep(300);
      return false;
    }
    Core.Logger(`${logPrefix} Targeting ${expectedTarget} for Scroll of Enrage.`);
    Core.Logger(`${logPrefix} Force-using Scroll of Enrage on ${expectedTarget}; skipping CanUseSkill(5) gate.`);
    Bot.Skills.Pause();
    try {
      Bot.Combat.CancelAutoAttack();
      for (let attempt = 1; ((attempt <= maxAttempts) && !Bot.ShouldStop()); attempt++) {
        Core.Logger(`${logPrefix} Scroll attempt ${attempt}/${maxAttempts}.`);
        Core.UsePotion();
        let confirmEnd = (Environment.TickCount64 + 500);
        while ((!Bot.ShouldStop() && (Environment.TickCount64 < confirmEnd))) {
          Bot.Sleep(100);
          if (((Bot.Player.HasTarget && (Bot.Target != null)) && (Bot.Target.Auras || []).some((x => (((x.Name.Equals("Focus", StringComparison.OrdinalIgnoreCase) || x.Name.Equals("Reckless", StringComparison.OrdinalIgnoreCase))) && (x.RemainingTime > 4)))))) {
            Core.Logger(`${logPrefix} Enrage confirmed on ${expectedTarget}.`);
            return true;
          }
        }
        Bot.Sleep(150);
      }
      Core.Logger(`${logPrefix} Scroll force-use attempts failed; Enrage was not confirmed on ${expectedTarget}.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  KillFocusedMonsterWithLrApAuraTaunt(monster, auraName, cell, pad, nextMonster = null) {
    let noTargetSince = 0;
    let auraWasActive = false;
    let auraCycle = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if ((Bot.Player.Cell() !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
        Bot.Player.SetSpawnPoint();
      }
      let mainAlive = this.MonsterAvailable(monster, cell);
      let nextAlive = (!(!(nextMonster) || String(nextMonster).trim().length === 0) && this.MonsterAvailable(nextMonster, cell));
      if ((!mainAlive && !nextAlive)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
        Bot.Sleep(300);
        continue;
      }
      (noTargetSince = 0);
      let target = (mainAlive ? monster : nextMonster);
      Bot.Combat.Attack(target);
      let fightingMainMonster = target.Equals(monster, StringComparison.OrdinalIgnoreCase);
      let auraActive = (((fightingMainMonster && Bot.Player.HasTarget) && (Bot.Target != null)) && (Bot.Target.Auras || []).some((a => a.Name.Equals(auraName, StringComparison.OrdinalIgnoreCase))));
      if (((fightingMainMonster && auraActive) && !auraWasActive)) {
        (auraWasActive = true);
        auraCycle++;
        let lrTurn = ((auraCycle % 2) === 1);
        let apTurn = ((auraCycle % 2) === 0);
        let isLegionRevenant = (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("Legion Revenant" || "").toLowerCase());
        let isArchPaladin = (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("ArchPaladin" || "").toLowerCase());
        if ((((lrTurn && isLegionRevenant)) || ((apTurn && isArchPaladin)))) {
          let role = (isLegionRevenant ? "LR" : "AP");
          Core.Logger(`[r1 Taunt] ${auraName} detected on ${monster}. Cycle #${auraCycle}; ${role}'s turn to taunt.`);
          void (this.TauntCurrentTarget("[r1 Taunt]", monster));
        } else {
          if ((isLegionRevenant || isArchPaladin)) {
            let waitingFor = (lrTurn ? "LR" : "AP");
            Core.Logger(`[r1 Taunt] ${auraName} detected on ${monster}. Cycle #${auraCycle}; waiting for ${waitingFor}.`);
          }
          this.UseClassSkills();
          Bot.Sleep(400);
        }
      } else {
        this.UseClassSkills();
        Bot.Sleep(400);
      }
      if (!auraActive) {
        (auraWasActive = false);
      }
    }
  }
  GetMyPlayerSlot() {
    let username = Core.Username();
    if (username.Equals(Bot.Config.Get("player1"), StringComparison.OrdinalIgnoreCase)) {
      return 1;
    }
    if (username.Equals(Bot.Config.Get("player2"), StringComparison.OrdinalIgnoreCase)) {
      return 2;
    }
    if (username.Equals(Bot.Config.Get("player3"), StringComparison.OrdinalIgnoreCase)) {
      return 3;
    }
    if (username.Equals(Bot.Config.Get("player4"), StringComparison.OrdinalIgnoreCase)) {
      return 4;
    }
    return 0;
  }
  MonsterAvailable(monster, cell) {
    try {
      return (Bot.Monsters.MapMonsters || []).some((m => ((((m != null) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && (((monster === "*") || (String(m.Name || "").toLowerCase() === String(monster || "").toLowerCase())))) && m.Alive)));
    } catch (_err) {
      return true;
    }
  }
  ResetDungeonInstance(nextMap, checkpoint) {
    this.SyncArmy(`${checkpoint}_reset_ready.sync`);
    Core.Logger("Resetting dungeon...");
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    this.SyncArmy(`${checkpoint}_all_in_whitemap.sync`);
    this.SellHallowedRemainsIfMax();
    this.RefreshPotionsIfAurasMissing();
    this.RestockEnrageIfLow(`Before ${checkpoint}`, 80);
    this.EnsureTauntItemEquipped("[Restock]");
    this.SyncArmy(`${checkpoint}_restock_done.sync`);
    this.JoinShrineDungeon(nextMap, "Enter", "Left", true);
    Bot.Sleep(1000);
    this.SyncArmy(`${checkpoint}_all_rejoined_dungeon.sync`);
  }
  GetInventoryQuantity(itemName) {
    return ((((Bot.Inventory.Items || []).find((item => item.Name.Equals(itemName, StringComparison.OrdinalIgnoreCase))) ?? null)?.Quantity) ?? 0);
  }
  SellHallowedRemainsIfMax() {
    let itemName = "Hallowed Remains";
    let maxStack = 500;
    let quantity = Bot.Inventory.GetQuantity(itemName);
    if ((quantity < maxStack)) {
      return;
    }
    Core.Logger(`[Inventory] ${itemName} is at max stack (${quantity}/${maxStack}). Selling all.`);
    Core.SellItem(itemName, true);
    Bot.Sleep(1000);
  }
  RestockEnrageIfLow(context, minimumCount = 80) {
    if (!this.autoGetEnrage) {
      return;
    }
    let count = this.GetInventoryQuantity(this.TauntItem);
    Core.Logger(`[Taunt] ${context}: ${count} ${this.TauntItem} remaining.`);
    if ((count >= minimumCount)) {
      return;
    }
    Core.Logger(`[Taunt] ${this.TauntItem} is below ${minimumCount}. Restocking before continuing.`);
    this.Ultra.GetScrollOfEnrage();
    let newCount = this.GetInventoryQuantity(this.TauntItem);
    Core.Logger(`[Taunt] Restock complete: ${newCount} ${this.TauntItem} remaining.`);
    this.EnsureTauntItemEquipped("[Taunt Restock]");
  }
  JoinAndFocus(map, cell, pad) {
    this.JoinShrineDungeon(map, cell, pad);
    if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase())) {
      Bot.Map.Jump(cell, pad, false);
      Bot.Wait.ForCellChange(cell);
    }
    Bot.Player.SetSpawnPoint();
    (Bot.Options.AggroMonsters = false);
    (Bot.Options.AggroAllMonsters = false);
  }
  JoinShrineDungeon(map, cell, pad, force = false) {
    let target = `${map}-${Core.PrivateRoomNumber}`;
    for (let attempt = 1; (((attempt <= 5) && !Bot.ShouldStop()) && ((force || (Bot.Map.Name() !== map)))); attempt++) {
      (force = false);
      Core.Logger(`Joining /${target} (${attempt}/5)...`);
      Bot.Send.Packet(`%xt%zm%dungeonQueue%${Bot.Map.RoomID}%${target}%`);
      this.WaitForMapName(map, 8000);
      if ((Bot.Map.Name() === map)) {
        break;
      }
      Bot.Send.Packet(`%xt%zm%cmd%${Bot.Map.RoomID}%tfer%${Bot.Player.Username()}%${target}%${cell}%${pad}%`);
      this.WaitForMapName(map, 8000);
      Bot.Sleep(500);
    }
    if ((Bot.Map.Name() !== map)) {
      Core.Logger(`Could not join /${target}. Retrying next loop.`);
      return;
    }
    Bot.Wait.ForTrue((() => Bot.Player.IsLoggedIn()), 10);
  }
  WaitForMapName(map, timeoutMs) {
    let end = (Environment.TickCount64 + timeoutMs);
    while (((!Bot.ShouldStop() && (Bot.Map.Name() !== map)) && (Environment.TickCount64 < end))) {
      Bot.Sleep(250);
    }
  }
  IsSunTaunter() {
    return (this.IsConfiguredAccount((Bot.Config.Get("player2") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player3") ?? "")));
  }
  IsMoonTaunter() {
    return (this.IsConfiguredAccount((Bot.Config.Get("player1") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player4") ?? "")));
  }
  IsConfiguredAccount(account) {
    return (!(!(account) || String(account).trim().length === 0) && (String(Core.Username() || "").toLowerCase() === String(account || "").toLowerCase()));
  }
  TryAcceptDailyQuest(questId, questName) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(questId)));
    if ((quest == null)) {
      Core.Logger(`[Daily] Failed to load ${questName} [${questId}]. Skipping.`);
      return;
    }
    if (Bot.Quests.IsDailyComplete(questId)) {
      Core.Logger(`[Daily] ${quest.Name} [${quest.ID}] is not available right now.`);
      return;
    }
    Core.Logger(`[Daily] Accepting ${quest.Name} [${quest.ID}].`);
    Core.EnsureAccept(questId);
    Core.AddDrop(Array.from((quest.Rewards || []).map((x => x.Name)) || []));
    Core.AddDrop(Array.from((quest.Requirements || []).map((x => x.Name)) || []));
  }
  TryCompleteDailyQuest(questId, rewardName) {
    if (!Bot.Quests.IsInProgress(questId)) {
      return;
    }
    Core.Logger(`[Daily] Attempting to complete daily quest ${questId}.`);
    Core.EnsureComplete(questId);
    Bot.Wait.ForPickup(rewardName);
    Core.Logger(`[Daily] Completed daily quest ${questId}.`);
  }
  EquipArmyClasses() {
    let username = Core.Username();
    let p1 = Bot.Config.Get("player1");
    let p2 = Bot.Config.Get("player2");
    let p3 = Bot.Config.Get("player3");
    let p4 = Bot.Config.Get("player4");
    if (username.Equals(p1, StringComparison.OrdinalIgnoreCase)) {
      this.EquipClassByName(this.player1Class);
    } else {
      if (username.Equals(p2, StringComparison.OrdinalIgnoreCase)) {
        this.EquipClassByName(this.player2Class);
      } else {
        if (username.Equals(p3, StringComparison.OrdinalIgnoreCase)) {
          this.EquipClassByName(this.player3Class);
        } else {
          if (username.Equals(p4, StringComparison.OrdinalIgnoreCase)) {
            this.EquipClassByName(this.player4Class);
          } else {
            Core.Logger("This account was not matched to a player slot \u2014 keeping current class.");
          }
        }
      }
    }
  }
  EquipClassByName(className) {
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    let classToEquip = className;
    if (!Core.CheckInventory(classToEquip)) {
      if ((className.Equals("StoneCrusher", StringComparison.OrdinalIgnoreCase) && Core.CheckInventory("Infinity Titan"))) {
        Core.Logger("This account is assigned to use StoneCrusher, but StoneCrusher is missing. Using Infinity Titan instead.");
        (classToEquip = "Infinity Titan");
      } else {
        Core.Logger(`Missing required class: ${className}.`, true);
        return;
      }
    }
    if (!this.IsClassEquipped(classToEquip)) {
      Core.Equip(classToEquip);
      Bot.Wait.ForItemEquip(classToEquip);
      Bot.Sleep(1000);
    }
    Core.Logger(`Equipped ${classToEquip}; using custom skill rotation.`);
  }
  IsClassEquipped(className) {
    return (!(!(className) || String(className).trim().length === 0) && (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(className || "").toLowerCase()));
  }
  ApplyEnhancements() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    Core.Logger(`Applying enhancements for ${className}...`);
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.None, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Valiance), CapeSpecial.Penitence);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "stonecrusher":
      case "infinity titan":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      default:
        Core.Logger(`[Enhance] No profile for '${className}' — skipping.`);
        break;
    }
  }
  UseClassPotions() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    Core.Logger(`Using potions for ${className}...`);
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.UsePotionSet("Sage Tonic", "Potent Malevolence Elixir");
        break;
      case "stonecrusher":
      case "infinity titan":
        this.UsePotionSet("Might Tonic", "Potent Battle Elixir");
        break;
      case "archpaladin":
        this.UsePotionSet("Fate Tonic", "Potent Battle Elixir");
        break;
      case "lord of order":
        this.UsePotionSet("Fate Tonic", "Potent Destruction Elixir");
        break;
      default:
        Core.Logger(`[Potions] No potion profile for '${className}' — skipping.`);
        break;
    }
  }
  UsePotionSet(tonic, elixir) {
    this.UsePotionItem(tonic);
    this.UsePotionItem(elixir);
  }
  UsePotionItem(itemName) {
    if (!Core.CheckInventory(itemName)) {
      this.BuyAlchemyPotion(itemName);
    }
    if (!Core.CheckInventory(itemName)) {
      Core.Logger(`[Potions] Failed to get ${itemName}; skipping.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(itemName)) {
      Bot.Inventory.EquipUsableItem(itemName);
      Bot.Sleep(500);
    }
    Core.UsePotion();
    Bot.Sleep(1000);
  }
  BuyAlchemyPotion(itemName) {
    const __self = this;
    if (((!(itemName) || String(itemName).trim().length === 0) || Core.CheckInventory(itemName))) {
      if (!(!(itemName) || String(itemName).trim().length === 0)) {
        Core.Logger(`[Potions] Have: ${itemName}`);
      }
      return;
    }
    let shopId = 2036;
    let map = "alchemyacademy";
    let voucher = "Gold Voucher 500k";
    function NeedVoucher(wanted) {
      let missing = Math.Max(0, (wanted - Bot.Inventory.GetQuantity(voucher)));
      if ((missing > 0)) {
        Core.Logger(`[Potions] Buying ${missing}x ${voucher}.`);
        __self.Engine.BuyItem(voucher, shopId, map, missing);
        Bot.Sleep(500);
      }
    }
    function BuyPotion(count) {
      Core.Logger(`[Potions] Buying ${count}x ${itemName}.`);
      __self.Engine.BuyItem(itemName, shopId, map, count, false);
      Bot.Sleep(500);
    }
    switch (itemName) {
      case "Might Tonic":
      case "Sage Tonic":
      case "Fate Tonic":
        if (!this.Engine.Faction("Alchemy", 8)) {
          Core.Logger("[Potions] Alchemy rank 8 required for tonic.");
          return;
        }
        NeedVoucher(2);
        BuyPotion(10);
        break;
      case "Potent Malevolence Elixir":
      case "Potent Battle Elixir":
      case "Potent Destruction Elixir":
        NeedVoucher(4);
        BuyPotion(8);
        break;
      default:
        Core.Logger(`[Potions] Unknown potion: ${itemName}`);
        return;
    }
  }
  RefreshPotionsIfAurasMissing() {
    if (!this.usePotions) {
      return;
    }
    if (this.oracleClassTauntReset) {
      Core.Logger("[Potions] Skipping potion refresh because Oracle Class Taunt Reset is ON.");
      return;
    }
    let hasTonic = ((Bot.Self.HasActiveAura("Sage") || Bot.Self.HasActiveAura("Might")) || Bot.Self.HasActiveAura("Fate"));
    let hasElixir = ((Bot.Self.HasActiveAura("Potent Malevolence Elixir") || Bot.Self.HasActiveAura("Potent Battle Elixir")) || Bot.Self.HasActiveAura("Potent Destruction Elixir"));
    if ((hasTonic && hasElixir)) {
      Core.Logger("[Potions] Potion auras still active. Skipping potion refresh.");
      return;
    }
    Core.Logger("[Potions] Missing potion aura. Refreshing class potions.");
    this.UseClassPotions();
  }
  PrepareTauntRole() {
    if (this.autoGetEnrage) {
      Core.Logger(`Auto-crafting ${this.TauntItem}...`);
      this.Ultra.GetScrollOfEnrage();
    }
    if (!Core.CheckInventory(this.TauntItem)) {
      Core.Logger(`No ${this.TauntItem} found — boss charges will NOT be redirected.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(this.TauntItem)) {
      Bot.Inventory.EquipUsableItem(this.TauntItem);
    }
    Core.Logger(`${this.TauntItem} is equipped.`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AscendEclipseTest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
