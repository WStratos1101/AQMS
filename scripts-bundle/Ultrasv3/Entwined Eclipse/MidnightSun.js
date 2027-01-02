// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/MidnightSun.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var MidnightSunTest = globalThis.MidnightSunTest = class MidnightSunTest {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "MidnightSunTest";
    this.Options = [({}), ({}), ({}), ({}), ({}), this.sArmy.packetDelay, CoreBots.Instance.SkipOptions, ({}), ({})];
    this.player1Class = "Legion Revenant";
    this.player2Class = "StoneCrusher";
    this.player3Class = "ArchPaladin";
    this.player4Class = "Lord of Order";
    this.lrSkillList = [3, 4, 2, 1];
    this.scSkillList = [3, 2, 4, 1];
    this.apSkillList = [2, 3, 1, 4];
    this.looSkillList = [2, 3, 1, 4];
    this.SliverSunlight = "Sliver of Sunlight";
    this.autoEnhance = false;
    this.autoGetEnrage = false;
    this.usePotions = false;
    this.runCount = 0;
    this.syncFilesClearedOnStartup = false;
    this.TargetSliverCount = 0;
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
      Core.SetOptions(false);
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
    (this.usePotions = Bot.Config.Get("usePotions"));
    this.EquipArmyClasses();
    if (this.autoEnhance) {
      this.ApplyEnhancements();
    }
    if (this.usePotions) {
      this.UseClassPotions();
    }
    this.PrepareTauntRole();
    this.TryAcceptDailyQuest(9304, "Dawn Breaks");
    Core.AddDrop(this.SliverSunlight);
    try {
      while (!Bot.ShouldStop()) {
        if (((this.TargetSliverCount > 0) && Core.CheckInventory(this.SliverSunlight, this.TargetSliverCount))) {
          Core.Logger(`[MidnightSun] Reached target of ${this.TargetSliverCount} ${this.SliverSunlight}; stopping.`);
          break;
        }
        this.RunMidnightSun();
      }
    } finally {
      if (!this.SkipSetOptions) {
        Core.SetOptions(false);
      }
    }
  }
  RunMidnightSun() {
    let run = ++this.runCount;
    let runCheckpoint = `MidnightSun_${run}`;
    this.ResetReusableSyncFiles();
    this.ResetDungeonInstance("midnightsun", runCheckpoint);
    this.ArmyKillMonsterWithRotatingAuraTaunt("midnightsun", "Enter", "Left", "Dying Light", "Gathering Light", `${runCheckpoint}_01`, "Shining Star");
    this.ArmyKillMonsterWithSelfAuraDelayedTaunt("midnightsun", "r1", "Left", "Dawn Knight", "Sun\u0027s Warmth", `${runCheckpoint}_03`, "Shining Star");
    this.ArmyKillRoom2SplitFocusTaunt("midnightsun", "r2", "Left", `${runCheckpoint}_05`);
    this.ArmyKillShrineBoss("midnightsun", "r3", "Left", "Hollow Solstice", `${runCheckpoint}_06`);
    this.TryCompleteDailyQuest(9304, "Sliver of Sunlight");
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
    this.KillFocusedMonsterWithLrApAuraTaunt(monster, auraName, cell, pad, nextMonster);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillMonsterWithSelfAuraDelayedTaunt(map, cell, pad, monster, auraName, checkpoint, nextMonster = null, tauntDelayMs = 6000) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.KillFocusedMonsterWithSunSelfAuraDelayedTaunt(monster, auraName, cell, pad, nextMonster, tauntDelayMs);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillRoom2SplitFocusTaunt(map, cell, pad, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.KillRoom2SplitFocusTaunt(cell, pad);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillWithDelayedTaunt(map, cell, pad, monster, checkpoint, enrageMessage, tauntOffsetSeconds = 6) {
    this.JoinAndFocus(map, cell, pad);
    let isTaunter = this.IsSunTaunter();
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.BossFight(monster, cell, enrageMessage, isTaunter, tauntOffsetSeconds, "player1");
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillShrineBoss(map, cell, pad, monster, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    let isTaunter = this.IsSunTaunter();
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.BossFight(monster, cell, "The Sun Converges", isTaunter, 0, "player2");
    Core.Logger(`[r3] ${monster} fight complete. Waiting for army done sync.`);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  SyncGroupPath(syncFile) {
    let group = this.GetSyncGroup(syncFile);
    return this.Ultra.ResolveSyncPath(`MidnightSun_${Core.PrivateRoomNumber}_${group}.sync`);
  }
  GetSyncGroup(syncFile) {
    let name = String(syncFile || "").toLowerCase();
    if ((name || []).includes("party")) {
      return "setup";
    }
    if ((((name || []).includes("reset") || (name || []).includes("whitemap")) || (name || []).includes("rejoined"))) {
      return "reset";
    }
    return "run";
  }
  ResetReusableSyncFiles() {
    Core.Logger("[Sync] Moving to /whitemap before clearing reusable sync files.");
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    let isPlayer1 = this.IsConfiguredAccount((Bot.Config.Get("player1") ?? ""));
    if (!isPlayer1) {
      if (!this.syncFilesClearedOnStartup) {
        Core.Logger("[Sync] Waiting briefly while player1 clears startup sync files.");
      } else {
        Core.Logger("[Sync] Waiting briefly while player1 resets reusable reset sync file.");
      }
      Bot.Sleep(1500);
      if (!this.syncFilesClearedOnStartup) {
        (this.syncFilesClearedOnStartup = true);
        Core.Logger("[Sync] Done waiting for player1 startup sync clear.");
      } else {
        Core.Logger("[Sync] Done waiting for player1 sync reset.");
      }
      return;
    }
    if (!this.syncFilesClearedOnStartup) {
      Core.Logger("[Sync] Player1 is clearing startup sync files for MidnightSun.");
      this.ResetSyncFile(this.SyncGroupPath("MidnightSun_reset_ready.sync"));
      this.ResetSyncFile(this.SyncGroupPath("MidnightSun_run_ready.sync"));
      (this.syncFilesClearedOnStartup = true);
      Core.Logger("[Sync] Startup sync files cleared.");
      Bot.Sleep(1500);
      return;
    }
    Core.Logger("[Sync] Player1 is resetting reusable reset sync file for the new MidnightSun run.");
    this.ResetSyncFile(this.SyncGroupPath("MidnightSun_reset_ready.sync"));
    Core.Logger("[Sync] Reusable reset sync file reset complete.");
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
      let lines = this.ReadSyncLines(path);
      (lines = Array.from((lines || []).filter((l => !String(l || "").toLowerCase().startsWith(String(`${checkpoint}:${username}:` || "").toLowerCase()))) || []));
      this.WriteSyncLines(path, Array.from(lines.Append(`${checkpoint}:${username}:ready:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`) || []));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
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
          Core.Logger(`[Dying Light Taunt] ${auraName} detected on ${monster}. Cycle #${auraCycle}; ${role}'s turn to taunt.`);
          void (this.TauntCurrentTarget("[Dying Light Taunt]", monster));
        } else {
          if ((isLegionRevenant || isArchPaladin)) {
            let waitingFor = (lrTurn ? "LR" : "AP");
            Core.Logger(`[Dying Light Taunt] ${auraName} detected on ${monster}. Cycle #${auraCycle}; waiting for ${waitingFor}.`);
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
  KillFocusedMonsterWithSunSelfAuraDelayedTaunt(monster, auraName, cell, pad, nextMonster = null, tauntDelayMs = 6000) {
    let noTargetSince = 0;
    let auraWasActive = false;
    let auraCycle = 0;
    let tauntArmed = false;
    let tauntAttempted = false;
    let tauntAt = 0;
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
      let auraActive = (fightingMainMonster && Bot.Self.HasActiveAura(auraName));
      if ((auraActive && !auraWasActive)) {
        (auraWasActive = true);
        auraCycle++;
        let assignedConfig = (((auraCycle % 2) === 1) ? "player2" : "player1");
        let assignedLabel = (((auraCycle % 2) === 1) ? "SC" : "LR");
        let isAssignedTaunter = this.IsConfiguredAccount((Bot.Config.Get(assignedConfig) ?? ""));
        if (isAssignedTaunter) {
          (tauntArmed = true);
          (tauntAttempted = false);
          (tauntAt = (Environment.TickCount64 + tauntDelayMs));
          Core.Logger(`[Dawn Knight Taunt] ${auraName} detected. Cycle #${auraCycle}; ${assignedLabel}'s turn. Taunting in ${(tauntDelayMs / 1000)} seconds.`);
        } else {
          if (this.IsSunTaunter()) {
            Core.Logger(`[Dawn Knight Taunt] ${auraName} detected. Cycle #${auraCycle}; waiting for ${assignedLabel}.`);
          }
        }
      }
      if (((tauntArmed && !tauntAttempted) && (Environment.TickCount64 >= tauntAt))) {
        (tauntAttempted = this.TauntCurrentTarget("[Dawn Knight Taunt]", monster));
      } else {
        this.UseClassSkills();
        Bot.Sleep(400);
      }
      if (!auraActive) {
        (auraWasActive = false);
        if (tauntAttempted) {
          (tauntArmed = false);
          (tauntAttempted = false);
          (tauntAt = 0);
        }
      }
    }
  }
  KillRoom2SplitFocusTaunt(cell, pad) {
    let dyingLight = "Dying Light";
    let dawnKnight = "Dawn Knight";
    let dyingAura = "Gathering Light";
    let dawnAura = "Sun\u0027s Warmth";
    let dawnTauntDelayMs = 6000;
    let noTargetSince = 0;
    let dyingAuraWasActive = false;
    let dyingAuraCycle = 0;
    let dawnAuraWasActive = false;
    let dawnTauntArmed = false;
    let dawnTauntAttempted = false;
    let dawnTauntAt = 0;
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
      let isArchPaladin = (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("ArchPaladin" || "").toLowerCase());
      let dawnKnightAlive = this.MonsterAvailable(dawnKnight, cell);
      let dyingLightAlive = this.MonsterAvailable(dyingLight, cell);
      let target = "";
      if (isStoneCrusher) {
        (target = (dawnKnightAlive ? dawnKnight : (dyingLightAlive ? dyingLight : "")));
      } else {
        (target = (dyingLightAlive ? dyingLight : (dawnKnightAlive ? dawnKnight : "")));
      }
      if (!(!(target) || String(target).trim().length === 0)) {
        Bot.Combat.Attack(target);
      }
      let handledTauntWindow = false;
      if (((target === dyingLight) && dyingLightAlive)) {
        let auraActive = ((Bot.Player.HasTarget && (Bot.Target != null)) && (Bot.Target.Auras || []).some((a => a.Name.Equals(dyingAura, StringComparison.OrdinalIgnoreCase))));
        if ((auraActive && !dyingAuraWasActive)) {
          (dyingAuraWasActive = true);
          dyingAuraCycle++;
          let lrTurn = ((dyingAuraCycle % 2) === 1);
          let apTurn = ((dyingAuraCycle % 2) === 0);
          if ((((lrTurn && isLegionRevenant)) || ((apTurn && isArchPaladin)))) {
            let role = (isLegionRevenant ? "LR" : "AP");
            Core.Logger(`[r2 Dying Light Taunt] ${dyingAura} detected. Cycle #${dyingAuraCycle}; ${role}'s turn to taunt.`);
            void (this.TauntCurrentTarget("[r2 Dying Light Taunt]", dyingLight));
            (handledTauntWindow = true);
          } else {
            if ((isLegionRevenant || isArchPaladin)) {
              let waitingFor = (lrTurn ? "LR" : "AP");
              Core.Logger(`[r2 Dying Light Taunt] ${dyingAura} detected. Cycle #${dyingAuraCycle}; waiting for ${waitingFor}.`);
            }
          }
        }
        if (!auraActive) {
          (dyingAuraWasActive = false);
        }
      } else {
        (dyingAuraWasActive = false);
      }
      if (((isStoneCrusher && (target === dawnKnight)) && dawnKnightAlive)) {
        let auraActive = Bot.Self.HasActiveAura(dawnAura);
        if ((auraActive && !dawnAuraWasActive)) {
          (dawnAuraWasActive = true);
          (dawnTauntArmed = true);
          (dawnTauntAttempted = false);
          (dawnTauntAt = (Environment.TickCount64 + dawnTauntDelayMs));
          Core.Logger(`[r2 SC Dawn Taunt] ${dawnAura} detected. Taunting in ${(dawnTauntDelayMs / 1000)} seconds.`);
        }
        if (((dawnTauntArmed && !dawnTauntAttempted) && (Environment.TickCount64 >= dawnTauntAt))) {
          (dawnTauntAttempted = this.TauntCurrentTarget("[r2 SC Dawn Taunt]", dawnKnight));
          (handledTauntWindow = true);
        }
        if (!auraActive) {
          (dawnAuraWasActive = false);
          (dawnTauntArmed = false);
          (dawnTauntAttempted = false);
          (dawnTauntAt = 0);
        }
      } else {
        (dawnAuraWasActive = false);
        (dawnTauntArmed = false);
        (dawnTauntAttempted = false);
        (dawnTauntAt = 0);
      }
      if (!handledTauntWindow) {
        this.UseClassSkills();
        Bot.Sleep(400);
      }
      if ((!dawnKnightAlive && !dyingLightAlive)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
      }
    }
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
            if (this.TauntCurrentTarget(enrageMessage, 10)) {
              (usedEnrage = true);
              (needsEnrage = false);
              (usedLastEnrage = true);
            }
          } else {
            if (usedLastEnrage) {
              Core.Logger(`[Taunt] '${enrageMessage}' — other taunter's turn.`);
              let waitUntil = (Environment.TickCount64 + 2500);
              while ((((!Bot.ShouldStop() && Bot.Player.HasTarget) && !this.TargetHasEnrageAura()) && (Environment.TickCount64 < waitUntil))) {
                Bot.Sleep(100);
              }
              if (this.TargetHasEnrageAura()) {
                Core.Logger("[Taunt] Other taunter\u0027s Enrage confirmed.");
              } else {
                Core.Logger("[Taunt] Other taunter turn complete; rotating.");
              }
              (usedEnrage = true);
              (needsEnrage = false);
              (usedLastEnrage = false);
            }
          }
        }
        if (((!needsEnrage || usedEnrage) || !Bot.Player.HasTarget)) {
          Bot.Combat.Attack(monster);
        }
        this.UseClassSkills();
        Bot.Sleep(300);
        if ((((Bot.Player.HasTarget && (Bot.Player.Target != null)) && (String(Bot.Player.Target.Name || "").toLowerCase() === String(monster || "").toLowerCase())) && (Bot.Player.Target.HP <= 0))) {
          (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
          if (((Environment.TickCount64 - noTargetSince) > 1800)) {
            break;
          }
        } else {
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
      }
    } finally {
      (Bot.Flash.FlashCall -= Listener);
    }
    function ReturnToFightCell(targetCell) {
      if ((!(targetCell) || String(targetCell).trim().length === 0)) {
        return;
      }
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
        if (((data == null) || (((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["cmd"])))(data)) !== "ct"))) {
          return;
        }
        let triggered = false;
        if (((data?.["anims"]) != null)) {
          for (const a of __iter(data.anims)) {
            if ((((a?.msg) != null) && ((a.msg).IndexOf(enrageMessage, StringComparison.OrdinalIgnoreCase) >= 0))) {
              (triggered = true);
              break;
            }
          }
        }
        if ((!triggered && ((data?.["a"]) != null))) {
          for (const a of __iter(data.a)) {
            if ((((a != null) && (((__c => __c == null ? null : String(__c))(a["cmd"])) === "aura\u002B")) && ((a?.["auras"]) != null))) {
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
  TargetHasEnrageAura() {
    return (Bot.Player.HasTarget && (((Bot.Target.Auras || []).some((x => (x.Name.Equals("Focus", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))) || (Bot.Target.Auras || []).some((x => (x.Name.Equals("Reckless", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))))));
  }
  EnsureEnrageEquipped(context) {
    if (!Core.CheckInventory("Scroll of Enrage")) {
      Core.Logger(`[Taunt] ${context}: missing Scroll of Enrage.`);
      return false;
    }
    if (!Bot.Inventory.IsEquipped("Scroll of Enrage")) {
      Core.Logger(`[Taunt] ${context}: Scroll of Enrage was not equipped; re-equipping usable slot.`);
      Bot.Inventory.EquipUsableItem("Scroll of Enrage");
      Bot.Sleep(600);
    }
    return Bot.Inventory.IsEquipped("Scroll of Enrage");
  }
  __ov_TauntCurrentTarget_0(logPrefix, expectedTarget, maxAttempts = 10) {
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
        if (!Bot.Player.HasTarget) {
          return false;
        }
        this.EnsureEnrageEquipped(expectedTarget);
        Core.Logger(`${logPrefix} Scroll attempt ${attempt}/${maxAttempts}.`);
        Core.UsePotion();
        let confirmEnd = (Environment.TickCount64 + 1000);
        while ((!Bot.ShouldStop() && (Environment.TickCount64 < confirmEnd))) {
          Bot.Sleep(100);
          if (this.TargetHasEnrageAura()) {
            Core.Logger(`${logPrefix} Enrage confirmed on ${expectedTarget}.`);
            return true;
          }
        }
        Bot.Sleep(500);
      }
      Core.Logger(`${logPrefix} Scroll force-use attempts failed; Enrage was not confirmed on ${expectedTarget}.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  __ov_TauntCurrentTarget_1(enrageMessage, maxAttempts = 10) {
    Bot.Skills.Pause();
    try {
      for (let attempt = 1; ((attempt <= maxAttempts) && !Bot.ShouldStop()); attempt++) {
        if (!Bot.Player.HasTarget) {
          return false;
        }
        if (this.TargetHasEnrageAura()) {
          return true;
        }
        this.EnsureEnrageEquipped(enrageMessage);
        if (!Bot.Skills.CanUseSkill(5)) {
          Bot.Wait.ForTrue((() => Bot.Skills.CanUseSkill(5)), 3);
        }
        Core.Logger(`[Taunt] '${enrageMessage}' — Scroll of Enrage attempt ${attempt}/${maxAttempts}.`);
        Bot.Combat.CancelAutoAttack();
        Core.UsePotion();
        Bot.Sleep(350);
        if (this.TargetHasEnrageAura()) {
          Core.Logger("[Taunt] Enrage confirmed!");
          return true;
        }
      }
      Core.Logger(`[Taunt] WARNING: '${enrageMessage}' was not confirmed after ${maxAttempts} attempts.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  TauntCurrentTarget(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 2 && typeof __a[0] === "string") return this.__ov_TauntCurrentTarget_1(...__a);
    if (__n >= 2 && __n <= 3 && typeof __a[0] === "string") return this.__ov_TauntCurrentTarget_0(...__a);
    if (__n >= 1 && __n <= 2) return this.__ov_TauntCurrentTarget_1(...__a);
    if (__n >= 2 && __n <= 3) return this.__ov_TauntCurrentTarget_0(...__a);
    return this.__ov_TauntCurrentTarget_0(...__a);
  }
  MonsterAvailable(monster, cell) {
    try {
      return (Bot.Monsters.MapMonsters || []).some((m => ((((m != null) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && (((monster === "*") || (String(m.Name || "").toLowerCase() === String(monster || "").toLowerCase())))) && m.Alive)));
    } catch (_err) {
      return true;
    }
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
  ResetDungeonInstance(nextMap, checkpoint) {
    this.SyncArmy(`${checkpoint}_reset_ready.sync`);
    Core.Logger(`Resetting dungeon...`);
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    this.SyncArmy(`${checkpoint}_all_in_whitemap.sync`);
    this.SellHallowedRemainsIfMax();
    this.RefreshPotionsIfAurasMissing();
    this.RestockEnrageIfLow(`Before ${checkpoint}`, 80);
    this.EnsureEnrageEquipped("Restock");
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
  RefreshPotionsIfAurasMissing() {
    if (!this.usePotions) {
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
  RestockEnrageIfLow(context, minimumCount = 80) {
    let needsEnrage = (((this.IsConfiguredAccount((Bot.Config.Get("player1") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player2") ?? ""))) || this.IsConfiguredAccount((Bot.Config.Get("player3") ?? ""))) || this.IsConfiguredAccount((Bot.Config.Get("player4") ?? "")));
    if (!needsEnrage) {
      return;
    }
    let count = this.GetInventoryQuantity("Scroll of Enrage");
    Core.Logger(`[Taunt] ${context}: ${count} Scroll of Enrage remaining.`);
    if ((count >= minimumCount)) {
      return;
    }
    Core.Logger(`[Taunt] Scroll of Enrage is below ${minimumCount}. Restocking before continuing.`);
    this.Ultra.GetScrollOfEnrage();
    let newCount = this.GetInventoryQuantity("Scroll of Enrage");
    Core.Logger(`[Taunt] Restock complete: ${newCount} Scroll of Enrage remaining.`);
    this.EnsureEnrageEquipped("restock");
  }
  JoinAndFocus(map, cell, pad) {
    this.JoinShrineDungeon(map, cell, pad);
    if (((Bot.Map.PlayerNames != null) && ((Bot.Map.PlayerNames || []).length < this.sArmy.Players().length))) {
      Core.Logger(`Only ${(Bot.Map.PlayerNames || []).length}/${this.sArmy.Players().length} players in /${map}-${Core.PrivateRoomNumber}; retrying.`);
      this.JoinShrineDungeon(map, cell, pad, true);
      Bot.Sleep(1000);
    }
    if ((Bot.Player.Cell() !== cell)) {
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
    return (this.IsConfiguredAccount((Bot.Config.Get("player1") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player2") ?? "")));
  }
  IsConfiguredAccount(account) {
    return (!(!(account) || String(account).trim().length === 0) && (String(Core.Username() || "").toLowerCase() === String(account || "").toLowerCase()));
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
  ApplyEnhancements() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    Core.Logger(`Applying enhancements for ${className}...`);
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.None, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Valiance), CapeSpecial.Penitence);
        break;
      case "stonecrusher":
      case "infinity titan":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      default:
        Core.Logger(`[Enhance] No profile for '${className}' — skipping.`);
        break;
    }
  }
  PrepareTauntRole() {
    if (this.autoGetEnrage) {
      Core.Logger("Auto-crafting Scroll of Enrage...");
      this.Ultra.GetScrollOfEnrage();
    }
    if (!this.EnsureEnrageEquipped("setup")) {
      Core.Logger("No Scroll of Enrage found \u2014 boss charges will NOT be redirected.");
      return;
    }
    Core.Logger("Scroll of Enrage is equipped.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MidnightSunTest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
