// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraDailies.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraDailies = globalThis.UltraDailies = class UltraDailies {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDailies";
    this.WardenTauntInterval = 10;
    this.WardenTauntWindow = 5;
    this.wardenFightStartTime = DateTime.MinValue;
    this.wardenTauntOffsetSeconds = 0;
    this.wardenLastTauntTime = DateTime.MinValue;
    this.isBall1Taunter = false;
    this.isBall2Killer = false;
    this.isTynTaunter = false;
    this.tynFightStartTime = DateTime.MinValue;
    this.tynTauntOffset = 0;
    this.TynTauntInterval = 10;
    this.TynTauntWindow = 5;
    this.tynLastTaunt = DateTime.MinValue;
    this.enhancementsApplied = false;
    this.BossParticipantSyncFile = "ultra_dailies_participants.sync";
    this.BossSyncFile = "ultra_dailies_bosses.sync";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
  ScriptMain(bot) {
    let boss = "UltraDailies";
    this.C.SetOptions();
    Core.Boot();
    try {
      switch (this.NormalizeString(boss)) {
        case "ultradailies":
        case "all":
          this.RunBossQueue(["UltraEzrajal", "UltraWarden", "UltraEngineer", "UltraAvatarTyndarius"]);
          break;
        case "ultraezrajal":
        case "ultra ezrajal":
          this.PrepEzrajal();
          this.FightEzrajal();
          break;
        case "ultrawarden":
        case "ultra warden":
          this.PrepWarden();
          this.FightWarden();
          break;
        case "ultraengineer":
        case "ultra engineer":
          this.PrepEngineer();
          this.FightEngineer();
          break;
        case "ultraavatartyndarius":
        case "ultra avatar tyndarius":
          this.PrepAvatarTyndarius();
          this.FightAvatarTyndarius();
          break;
        default:
          this.C.Logger(`Unknown boss selected: ${boss}`, "Error", true, true);
          break;
      }
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  RunBossQueue(bosses) {
    this.PublishBossCompletionStatuses(bosses);
    let sharedBosses = this.GetSharedBossQueue(bosses);
    for (const boss of __iter(sharedBosses)) {
      switch (boss) {
        case "UltraEzrajal":
          this.PrepEzrajal();
          this.FightEzrajal();
          break;
        case "UltraWarden":
          this.PrepWarden();
          this.FightWarden();
          break;
        case "UltraEngineer":
          this.PrepEngineer();
          this.FightEngineer();
          break;
        case "UltraAvatarTyndarius":
          this.PrepAvatarTyndarius();
          this.FightAvatarTyndarius();
          break;
        default:
          this.C.Logger(`Unknown boss in queue: ${boss}`, "Error", true, true);
          break;
      }
    }
  }
  GetSharedBossQueue(bosses) {
    let ts = null;
    let rawValue = null;
    let complete = null;
    if ((Bot == null)) {
      return bosses;
    }
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let syncPath = this.Ultra.ResolveSyncPath(this.BossSyncFile);
    let user = ((Bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = ((bosses || []).map((b => `${b}=${((this.IsBossComplete(b) ? "true" : "false"))}`)) || []).join(",");
    this.Ultra.UpdateEntry(syncPath, user, payload);
    let participantPath = this.Ultra.ResolveSyncPath(this.BossParticipantSyncFile);
    if (this.ShouldClearParticipantSync(participantPath)) {
      this.Ultra.ClearSyncFile(participantPath);
    } else {
      this.CleanupStaleParticipants(participantPath);
    }
    this.Ultra.UpdateEntry(participantPath, user, "1");
    let lastCount = -1;
    let staleThreshold = 600;
    let waitStarted = DateTime.UtcNow;
    let timeoutMs = 60000;
    while (!Bot.ShouldStop()) {
      let count = 0;
      for (const line of __iter(this.Ultra.ReadLines(participantPath))) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - 1)], null)) {
          continue;
        }
        if (((DateTimeOffset.UtcNow.ToUnixTimeSeconds() - ts) > staleThreshold)) {
          continue;
        }
        count++;
      }
      if ((count !== lastCount)) {
        (lastCount = count);
        this.C.Logger(`[BossSync] Registered participants: ${count}/${armySize}`, "Info");
      }
      if ((count >= armySize)) {
        break;
      }
      if (((((DateTime.UtcNow - waitStarted)).TotalMilliseconds >= timeoutMs) && (count > 0))) {
        this.C.Logger(`[BossSync] Wait timeout reached — proceeding with ${count}/${armySize} registered clients.`, "Warning");
        break;
      }
      this.Ultra.UpdateEntry(syncPath, user, payload);
      this.Ultra.UpdateEntry(participantPath, user, "1");
      Bot.Sleep(250);
    }
    if (Bot.ShouldStop()) {
      return bosses;
    }
    let allBossComplete = bosses.ToDictionary((b => b), (b => true), StringComparer.OrdinalIgnoreCase);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    for (const line of __iter(this.Ultra.ReadLines(syncPath))) {
      let parts = String(line || "").split(":");
      if ((parts.length < 3)) {
        continue;
      }
      if (!long.TryParse(parts[(parts.length - 1)], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      let payloadLine = parts[1];
      let statuses = ((String(payloadLine || "").split([","]) || []).map((p => String(p || "").split(["="]))) || []).filter((pair => (pair.length === 2))).ToDictionary((pair => String(pair[0] || "").trim()), (pair => String(pair[1] || "").trim()), StringComparer.OrdinalIgnoreCase);
      for (const boss of __iter(bosses)) {
        if (((!statuses.TryGetValue(boss, null) || !bool.TryParse(rawValue, null)) || !complete)) {
          (allBossComplete[boss] = false);
        }
      }
    }
    return Array.from((bosses || []).filter((b => !allBossComplete[b])) || []);
  }
  IsBossComplete(boss) {
    let id = null;
    let name = null;
    void (((boss === "UltraEzrajal") ? [8152, "Ultra Ezrajal"] : ((boss === "UltraWarden") ? [8153, "Ultra Warden"] : ((boss === "UltraEngineer") ? [8154, "Ultra Engineer"] : ((boss === "UltraAvatarTyndarius") ? [8245, "Ultra Avatar Tyndarius"] : [0, ""])))));
    if ((id <= 0)) {
      return false;
    }
    let complete = UltraGeneral.IsQuestComplete(Bot, id);
    this.LogBossQuestStatus(name, id, complete);
    return complete;
  }
  LogBossQuestStatus(name, questId, complete) {
    let quest = Bot.Quests.EnsureLoad(questId);
    let slot = ((quest?.Slot) ?? 0);
    let value = ((quest?.Value) ?? 0);
    let active = ((quest?.Active) ?? false);
    let questValue = ((slot > 0) ? Bot.Flash.CallGameFunction("world.getQuestValue", slot) : 0);
    this.C.Logger((((((`${name} [${questId}] complete=${complete} ` + `daily=${Bot.Quests.IsDailyComplete(questId)} `) + `progress=${Bot.Quests.IsInProgress(questId)} `) + `active=${active} `) + `everCompleted=${Bot.Quests.HasBeenCompleted(questId)} `) + `slot=${slot} value=${value} questValue=${questValue}`), "Info");
  }
  GetBossOption() {
    let boss = String(((Bot.Config.Get("Boss") ?? "")) || "").trim();
    return ((!(boss) || String(boss).trim().length === 0) ? "UltraDailies" : boss);
  }
  ShouldClearParticipantSync(path) {
    try {
      if (!System.IO.File.Exists(path)) {
        return true;
      }
      return (((DateTime.UtcNow - System.IO.File.GetLastWriteTimeUtc(path))).TotalMinutes > 10);
    } catch (_err) {
      return false;
    }
  }
  CleanupStaleParticipants(path) {
    let ts = null;
    try {
      let lines = this.Ultra.ReadLines(path);
      if ((lines.length === 0)) {
        return;
      }
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let staleThreshold = 600;
      let freshLines = [];
      for (const line of __iter(lines)) {
        if ((!(line) || String(line).trim().length === 0)) {
          continue;
        }
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - (1))], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          (freshLines.push(line));
        }
      }
      if ((freshLines.length === 0)) {
        this.Ultra.ClearSyncFile(path);
        return;
      }
      if ((freshLines.length !== lines.length)) {
        System.IO.File.WriteAllText(path, (freshLines || []).join("\n"));
        this.C.Logger(`[BossSync] Cleaned stale participant entries; ${freshLines.length} remain.`, "Info");
      }
    } catch (ex) {
      this.C.Logger(`[BossSync] Failed to cleanup participant sync: ${ex.Message}`, "Warning");
    }
  }
  NormalizeString(input) {
    return String(String(((input ?? "")) || "").trim() || "").toLowerCase();
  }
  HasAssignedClass(assignedClass) {
    return (this.NormalizeString((Bot.Player.CurrentClass?.Name)) === this.NormalizeString(assignedClass));
  }
  EquipPresetClasses(syncFile, armySize) {
    return UltraGeneral.EquipUltraDailyPresetClassesSafe(this.Ultra, Bot, syncFile, armySize);
  }
  PublishBossCompletionStatuses(bosses) {
    if ((Bot == null)) {
      return;
    }
    let syncPath = this.Ultra.ResolveSyncPath(this.BossSyncFile);
    let user = ((Bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = ((bosses || []).map((b => `${b}=${((this.IsBossComplete(b) ? "true" : "false"))}`)) || []).join(",");
    this.Ultra.UpdateEntry(syncPath, user, payload);
  }
  GetBossParticipantCount(boss) {
    return UltraGeneral.GetUltraDailyBossParticipantCount(this.Ultra, Bot, this.BossParticipantSyncFile, Math.Max(1, Bot.Config.Get("ArmySize")));
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
  __ov_AttackTarget_0(mapID) {
    if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || (Bot.Player.Target.MapID !== mapID))) {
      Bot.Combat.Attack(mapID);
    }
  }
  __ov_AttackTarget_1(name) {
    if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || !Bot.Player.Target.Name.Equals(name, StringComparison.OrdinalIgnoreCase))) {
      Bot.Combat.Attack(name);
    }
  }
  AttackTarget(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "number") return this.__ov_AttackTarget_0(...__a);
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "string") return this.__ov_AttackTarget_1(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_AttackTarget_0(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_AttackTarget_1(...__a);
    return this.__ov_AttackTarget_0(...__a);
  }
  PrepCommon(skipThird = false, syncFile = "", armySize = 0) {
    if (!(!(syncFile) || String(syncFile).trim().length === 0)) {
      this.EquipPresetClasses(syncFile, armySize);
    }
    if ((Bot.Config.Get("DoEnh") && !this.enhancementsApplied)) {
      this.DoEnhs();
      (this.enhancementsApplied = true);
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, skipThird);
    }
    if (!(!(syncFile) || String(syncFile).trim().length === 0)) {
      this.EquipPresetClasses(syncFile, armySize);
    }
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, skipThird, false);
    }
    this.EnsureFinalRecommendedPotionEquipped(skipThird);
  }
  EnsureFinalRecommendedPotionEquipped(skipThird) {
    let recommended = this.Pots.GetRecommendedPotions();
    if ((recommended.length === 0)) {
      return;
    }
    if ((skipThird && (recommended.length >= 3))) {
      (recommended = (recommended || []).slice(0, 2));
    }
    let lastPotion = recommended[(recommended.length - (1))];
    this.C.Logger(`Ensuring final recommended potion is equipped: ${lastPotion}`);
    Core.EquipConsumable(lastPotion);
  }
  PrepEzrajal() {
    this.PrepCommon("ezrajal_class-v2.sync", this.GetBossParticipantCount("UltraEzrajal"));
  }
  FightEzrajal() {
    let map = "ultraezrajal";
    let boss = "Ultra Ezrajal";
    let syncPath = this.Ultra.ResolveSyncPath("ultra_ezrajal_done.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraEzrajalWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraEzrajalWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    if (!UltraGeneral.IsQuestComplete(Bot, 8152)) {
      UltraGeneral.EnsureAcceptOnce(Bot, 8152);
    }
    this.C.AddDrop("Ezrajal Insignia");
    Core.Join(map);
    let armySize = this.GetBossParticipantCount("UltraEzrajal");
    this.Ultra.WaitForArmy((armySize - 1), "ultra_ezrajal.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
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
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Ezrajal Defeated", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        UltraGeneral.EnsureCompleteOnce(Bot, 8152);
        Bot.UltraBossHelper.DisableCounterAttack();
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Player.HasTarget && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a != null) && ((a?.Name) === "Counter Attack")))))(__c.Auras)))(Bot.Target)) === true))) {
        Bot.Combat.CancelAutoAttack();
        Bot.Sleep(6300);
        continue;
      }
      Bot.Combat.Attack(boss);
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
  PrepWarden() {
    let a = String(((Bot.Config.Get("WardenTaunter1") ?? "")) || "").trim();
    let b = String(((Bot.Config.Get("WardenTaunter2") ?? "")) || "").trim();
    this.PrepCommon(this.IsWardenTaunter(a, b), "warden_class-v2.sync", this.GetBossParticipantCount("UltraWarden"));
    if (this.IsWardenTaunter(a, b)) {
      this.Ultra.GetScrollOfEnrage();
    }
    let cn = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(!(a) || String(a).trim().length === 0) && this.HasAssignedClass(a))) {
      (this.wardenTauntOffsetSeconds = 0);
    } else {
      if ((!(!(b) || String(b).trim().length === 0) && this.HasAssignedClass(b))) {
        (this.wardenTauntOffsetSeconds = 5);
      } else {
        (this.wardenTauntOffsetSeconds = 0);
      }
    }
    this.C.Logger(`Warden taunt offset: ${this.wardenTauntOffsetSeconds}s (class: ${cn})`);
  }
  IsWardenTaunter(a, b) {
    return (this.HasAssignedClass(a) || this.HasAssignedClass(b));
  }
  FightWarden() {
    let map = "ultrawarden";
    let boss = "Ultra Warden";
    let a = String(((Bot.Config.Get("WardenTaunter1") ?? "")) || "").trim();
    let b = String(((Bot.Config.Get("WardenTaunter2") ?? "")) || "").trim();
    let isTaunter = this.IsWardenTaunter(a, b);
    let syncPath = this.Ultra.ResolveSyncPath("ultra_warden_done.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraWardenWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraWardenWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    if (!UltraGeneral.IsQuestComplete(Bot, 8153)) {
      UltraGeneral.EnsureAcceptOnce(Bot, 8153);
    }
    this.C.AddDrop("Warden Insignia");
    Core.Join(map);
    let armySize = this.GetBossParticipantCount("UltraWarden");
    this.Ultra.WaitForArmy((armySize - 1), "ultra_warden.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    (this.wardenFightStartTime = DateTime.Now);
    this.C.Logger(`Fight start time synced: ${this.wardenFightStartTime}`);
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
          (this.wardenFightStartTime = DateTime.Now);
          (this.wardenLastTauntTime = DateTime.MinValue);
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
        (this.wardenLastTauntTime = DateTime.MinValue);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Warden Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        UltraGeneral.EnsureCompleteOnce(Bot, 8153);
        this.Ultra.JoinHouse();
        break;
      }
      Bot.Combat.Attack(boss);
      if ((isTaunter && Bot.Player.HasTarget)) {
        let elapsed = (DateTime.Now - this.wardenFightStartTime);
        let currentTime = elapsed.TotalSeconds;
        let timeInCycle = (((currentTime - this.wardenTauntOffsetSeconds)) % this.WardenTauntInterval);
        let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.WardenTauntWindow));
        let cooldownExpired = (((DateTime.Now - this.wardenLastTauntTime)).TotalSeconds >= (this.WardenTauntInterval - 1));
        if ((inTauntWindow && cooldownExpired)) {
          (this.wardenLastTauntTime = DateTime.Now);
          Bot.Combat.Attack(boss);
          this.C.Logger(`Taunt window (${currentTime}s into fight, offset ${this.wardenTauntOffsetSeconds}s) — executing taunt!`);
          for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            if (!Bot.Player.HasTarget) {
              Bot.Combat.Attack(boss);
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          this.C.Logger("Taunt done \u2014 60 presses complete.");
          Bot.Sleep(100);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
  PrepEngineer() {
    this.PrepCommon("engineer_class-v2.sync", this.GetBossParticipantCount("UltraEngineer"));
  }
  FightEngineer() {
    let map = "ultraengineer";
    let boss = "Ultra Engineer";
    let priority1 = "Defense Drone";
    let priority2 = "Attack Drone";
    let syncPath = this.Ultra.ResolveSyncPath("ultra_engineer_done.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraEngineerWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraEngineerWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    if (!UltraGeneral.IsQuestComplete(Bot, 8154)) {
      UltraGeneral.EnsureAcceptOnce(Bot, 8154);
    }
    this.C.AddDrop("Engineer Insignia");
    Core.Join(map);
    let armySize = this.GetBossParticipantCount("UltraEngineer");
    this.Ultra.WaitForArmy((armySize - 1), "ultra_engineer.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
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
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Engineer Defeated", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        UltraGeneral.EnsureCompleteOnce(Bot, 8154);
        this.Ultra.JoinHouse();
        break;
      }
      this.Ultra.KillWithPriority(boss, 3, priority1, 2, priority2, 1);
      this.Pots.ActivateEquippedPotion();
    }
  }
  PrepAvatarTyndarius() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "tyndarius_class-v2.sync");
    let ball1 = String(((Bot.Config.Get("Ball1Taunter") ?? "")) || "").trim();
    let ball2 = String(((Bot.Config.Get("Ball2Killer") ?? "")) || "").trim();
    let tyn1 = String(((Bot.Config.Get("TynTaunter1") ?? "")) || "").trim();
    let tyn2 = String(((Bot.Config.Get("TynTaunter2") ?? "")) || "").trim();
    (this.isBall1Taunter = this.HasAssignedClass(ball1));
    (this.isBall2Killer = this.HasAssignedClass(ball2));
    (this.isTynTaunter = (this.HasAssignedClass(tyn1) || this.HasAssignedClass(tyn2)));
    let cn = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (cn.Equals(tyn1, StringComparison.OrdinalIgnoreCase)) {
      (this.tynTauntOffset = 0);
    } else {
      if (cn.Equals(tyn2, StringComparison.OrdinalIgnoreCase)) {
        (this.tynTauntOffset = 5);
      } else {
        (this.tynTauntOffset = 0);
      }
    }
    this.C.Logger(`Tyndarius — Ball1: ${this.isBall1Taunter} | Ball2Kill: ${this.isBall2Killer} | TynTaunt: ${this.isTynTaunter} (offset ${this.tynTauntOffset}s)`);
    this.PrepCommon((this.isBall1Taunter || this.isTynTaunter), "tyndarius_class-v2.sync", this.GetBossParticipantCount("UltraAvatarTyndarius"));
    if ((this.isBall1Taunter || this.isTynTaunter)) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  FightAvatarTyndarius() {
    let map = "ultratyndarius";
    let boss = "Ultra Avatar Tyndarius";
    let tyn1 = String(((Bot.Config.Get("TynTaunter1") ?? "")) || "").trim();
    let tyn2 = String(((Bot.Config.Get("TynTaunter2") ?? "")) || "").trim();
    let cn = ((Bot.Player.CurrentClass?.Name) ?? "");
    let isTynTaunter = this.isTynTaunter;
    let syncPath = this.Ultra.ResolveSyncPath("ultra_tyndarius_done.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraAvatarTyndariusWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraAvatarTyndariusWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Avatar Tyndarius Insignia");
    if (!UltraGeneral.IsQuestComplete(Bot, 8245)) {
      UltraGeneral.EnsureAcceptOnce(Bot, 8245);
    }
    Core.Join(map);
    let armySize = this.GetBossParticipantCount("UltraAvatarTyndarius");
    this.Ultra.WaitForArmy((armySize - 1), "ultra_tyndarius.sync");
    void (Core.ChooseBestCell(boss));
    Core.EnableSkills();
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
          (this.tynFightStartTime = DateTime.MinValue);
          (this.tynLastTaunt = DateTime.MinValue);
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resetting Tyndarius timer and resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Avatar Tyndarius Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        UltraGeneral.EnsureCompleteOnce(Bot, 8245);
        Core.DisableSkills();
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map);
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Bot.Map.Jump("Boss", "Left", false);
        Bot.Wait.ForCellChange("Boss");
      }
      let ball1Alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 1))));
      let ball2Alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 3))));
      let bothDead = (!ball1Alive && !ball2Alive);
      if (this.isBall1Taunter) {
        if (ball1Alive) {
          this.AttackTarget(1);
          for (let i = 0; ((i < 20) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            this.AttackTarget(1);
            Core.Cast(5);
            Bot.Sleep(25);
          }
        } else {
          if (ball2Alive) {
            this.AttackTarget(3);
            Bot.Sleep(250);
          } else {
            this.AttackTarget(2);
            Bot.Sleep(250);
          }
        }
      } else {
        if (this.isBall2Killer) {
          if (ball2Alive) {
            this.AttackTarget(3);
          } else {
            if (ball1Alive) {
              this.AttackTarget(1);
            } else {
              this.AttackTarget(2);
              Bot.Sleep(250);
            }
          }
        }
      }
      if ((bothDead || ((!this.isBall1Taunter && !this.isBall2Killer)))) {
        if ((this.tynFightStartTime === DateTime.MinValue)) {
          (this.tynFightStartTime = DateTime.Now);
          this.C.Logger("Balls down \u2014 Tyndarius timer started.");
        }
        this.AttackTarget(2);
        if (isTynTaunter) {
          let elapsed = (DateTime.Now - this.tynFightStartTime);
          let currentTime = elapsed.TotalSeconds;
          let timeInCycle = (((currentTime - this.tynTauntOffset)) % this.TynTauntInterval);
          let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TynTauntWindow));
          let cooldownExpired = (((DateTime.Now - this.tynLastTaunt)).TotalSeconds >= (this.TynTauntInterval - 1));
          if ((inTauntWindow && cooldownExpired)) {
            (this.tynLastTaunt = DateTime.Now);
            this.C.Logger(`Tyndarius taunt (${currentTime}s, offset ${this.tynTauntOffset}s)`);
            for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
              if (!Bot.Player.Alive()) {
                break;
              }
              this.AttackTarget(2);
              Core.Cast(5);
              Bot.Sleep(50);
            }
            this.C.Logger("Tyndarius taunt done.");
            Bot.Sleep(100);
          } else {
            this.AttackTarget(2);
            Bot.Sleep(250);
          }
        } else {
          Bot.Sleep(250);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDailies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
