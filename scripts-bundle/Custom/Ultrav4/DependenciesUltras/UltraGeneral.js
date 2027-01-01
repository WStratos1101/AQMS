// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/DependenciesUltras/UltraGeneral.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");

var UltraGeneral = globalThis.UltraGeneral = class UltraGeneral {
  constructor() {
  }
  EquipPresetClasses(ultra, bot, syncFilePath) {
    this.EquipUltraDailyPresetClasses(ultra, bot, syncFilePath);
  }
  EquipUltraDailyPresetClasses(ultra, bot, syncFilePath, armySize = 0) {
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    (armySize = ((armySize > 0) ? armySize : Math.Max(1, bot.Config.Get("ArmySize"))));
    let presetEntries = Array.from((((([bot.Config.Get("Class1"), bot.Config.Get("Class2"), bot.Config.Get("Class3"), bot.Config.Get("Class4"), bot.Config.Get("Class5"), bot.Config.Get("Class6"), bot.Config.Get("Class7")] || []).map((cl => ((__c => __c == null ? null : String(__c || "").trim())(cl)))) || []).filter((cl => !(!(cl) || String(cl).trim().length === 0))) || []).map(this.ParseClassOption.bind(this)) || []).filter((entry => !(!(entry.ClassName) || String(entry.ClassName).trim().length === 0))) || []);
    if ((presetEntries.length === 0)) {
      return;
    }
    let presetClasses = Array.from((presetEntries || []).map((entry => entry.ClassName)) || []);
    let preferredAssignments = ({});
    for (const entry of __iter(presetEntries)) {
      if ((!(!(entry.Username) || String(entry.Username).trim().length === 0) && !preferredAssignments.ContainsKey(entry.Username))) {
        (preferredAssignments[entry.Username] = entry.ClassName);
      }
    }
    let allowDuplicates = ((presetClasses.length < armySize) || ((presetClasses.Distinct(StringComparer.OrdinalIgnoreCase) || []).length < presetClasses.length));
    let classSlots = [];
    if ((presetEntries.length >= armySize)) {
      (classSlots = Array.from((presetEntries.Take(armySize) || []).map((entry => [entry.ClassName])) || []));
    } else {
      (classSlots = Array.from((Enumerable.Range(0, armySize) || []).map((_ => presetClasses)) || []));
    }
    ultra.EquipClassSync(classSlots, armySize, syncFilePath, allowDuplicates, ((preferredAssignments.length > 0) ? preferredAssignments : null));
  }
  EquipUltraDailyPresetClassesSafe(ultra, bot, syncFilePath, armySize = 0, timeoutMs = 90000) {
    let ts = null;
    let userClasses = null;
    let myClass = null;
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    (armySize = ((armySize > 0) ? armySize : Math.Max(1, bot.Config.Get("ArmySize"))));
    let presetEntries = Array.from((((([bot.Config.Get("Class1"), bot.Config.Get("Class2"), bot.Config.Get("Class3"), bot.Config.Get("Class4"), bot.Config.Get("Class5"), bot.Config.Get("Class6"), bot.Config.Get("Class7")] || []).map((cl => ((__c => __c == null ? null : String(__c || "").trim())(cl)))) || []).filter((cl => !(!(cl) || String(cl).trim().length === 0))) || []).map(this.ParseClassOption.bind(this)) || []).filter((entry => !(!(entry.ClassName) || String(entry.ClassName).trim().length === 0))) || []);
    if ((presetEntries.length === 0)) {
      return;
    }
    let presetClasses = Array.from((presetEntries || []).map((entry => entry.ClassName)) || []);
    let preferredAssignments = ({});
    for (const entry of __iter(presetEntries)) {
      if ((!(!(entry.Username) || String(entry.Username).trim().length === 0) && !preferredAssignments.ContainsKey(entry.Username))) {
        (preferredAssignments[entry.Username] = entry.ClassName);
      }
    }
    let allowDuplicates = ((presetClasses.length < armySize) || ((presetClasses.Distinct(StringComparer.OrdinalIgnoreCase) || []).length < presetClasses.length));
    let classSlots = [];
    if ((presetEntries.length >= armySize)) {
      (classSlots = Array.from((presetEntries.Take(armySize) || []).map((entry => [entry.ClassName])) || []));
    } else {
      (classSlots = Array.from((Enumerable.Range(0, armySize) || []).map((_ => presetClasses)) || []));
    }
    let syncFile = ultra.ResolveSyncPath(syncFilePath);
    try {
      if ((File.Exists(syncFile) && (((DateTime.UtcNow - File.GetLastWriteTimeUtc(syncFile))).TotalMinutes > 15))) {
        File.WriteAllText(syncFile, "");
      }
    } catch (_err) {
    }
    let allNeeded = [];
    for (const slot of __iter(classSlots)) {
      for (const cls of __iter(slot)) {
        (allNeeded.push(cls));
      }
    }
    let myClasses = [];
    for (const cls of __iter(allNeeded)) {
      if (CoreBots.Instance.CheckInventory(cls, true)) {
        (myClasses.push(cls));
      }
    }
    let username = ((bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = (myClasses || []).join(",");
    bot.Log(`[EquipClassSync] ${username} owns: ${(((myClasses.length > 0) ? payload : "NONE of the needed classes"))}`);
    ultra.UpdateEntry(syncFile, username, payload);
    let staleThreshold = 600;
    let lastCount = -1;
    let waitStartMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
    while (!bot.ShouldExit) {
      let lines = ultra.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let validCount = 0;
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - (1))], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          validCount++;
        }
      }
      if ((validCount !== lastCount)) {
        (lastCount = validCount);
        bot.Log(`[EquipClassSync] Registered: ${validCount}/${armySize}`);
      }
      if ((validCount >= armySize)) {
        break;
      }
      if (((DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - waitStartMs) >= timeoutMs)) {
        bot.Log(`[EquipClassSync] Timeout waiting for class registration after ${(timeoutMs / 1000)}s; continuing with ${validCount}/${armySize}.`);
        break;
      }
      ultra.UpdateEntry(syncFile, username, payload);
      bot.Sleep(500);
    }
    if (bot.ShouldExit) {
      return;
    }
    let readyPayload = `READY|${(myClasses || []).join(",")}`;
    ultra.UpdateEntry(syncFile, username, readyPayload);
    bot.Log(`[EquipClassSync] ${username} marked READY, waiting for all...`);
    (waitStartMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
    while (!bot.ShouldExit) {
      let lines = ultra.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let readyCount = 0;
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!String(parts[1] || "").toLowerCase().startsWith(String("READY|" || "").toLowerCase())) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - (1))], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          readyCount++;
        }
      }
      if ((readyCount >= armySize)) {
        bot.Log(`[EquipClassSync] All ${readyCount} clients READY. Reading final state...`);
        break;
      }
      if (((DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - waitStartMs) >= timeoutMs)) {
        bot.Log(`[EquipClassSync] Timeout waiting for READY state after ${(timeoutMs / 1000)}s; continuing with ${readyCount}/${armySize}.`);
        break;
      }
      bot.Sleep(300);
    }
    if (bot.ShouldExit) {
      return;
    }
    bot.Sleep(500);
    let playerClasses = ({});
    {
      let lines = ultra.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        let playerName = parts[0];
        let payloadPart = parts[1];
        if (!long.TryParse(parts[(parts.length - (1))], null)) {
          continue;
        }
        if (((now - ts) > staleThreshold)) {
          continue;
        }
        let classListStr = payloadPart;
        if (String(payloadPart || "").toLowerCase().startsWith(String("READY|" || "").toLowerCase())) {
          (classListStr = payloadPart.Substring(6));
        }
        (playerClasses[playerName] = Array.from(String(classListStr || "").split([","]) || []));
      }
    }
    bot.Log(`[EquipClassSync] ${playerClasses.length} player(s) registered. Assigning classes...`);
    let classMaxCount = ({});
    if (allowDuplicates) {
      for (const slot of __iter(classSlots)) {
        for (const cls of __iter(slot)) {
          if (!classMaxCount.ContainsKey(cls)) {
            (classMaxCount[cls] = 0);
          }
          classMaxCount[cls]++;
        }
      }
    }
    let assignments = ({});
    let assignedPlayers = [];
    let classUsedCount = ({});
    let filledSlots = [];
    if (((preferredAssignments != null) && (preferredAssignments.length > 0))) {
      for (const kvp of __iter(preferredAssignments)) {
        let preferredUser = String(kvp.Key || "").trim();
        let preferredClass = String(kvp.Value || "").trim();
        if (((!(preferredUser) || String(preferredUser).trim().length === 0) || (!(preferredClass) || String(preferredClass).trim().length === 0))) {
          continue;
        }
        if (!playerClasses.TryGetValue(preferredUser, null)) {
          bot.Log(`[EquipClassSync] Preferred assignment requested for '${preferredUser}' but that user is not registered.`);
          continue;
        }
        if (!(userClasses || []).some((c => c.Equals(preferredClass, StringComparison.OrdinalIgnoreCase)))) {
          bot.Log(`[EquipClassSync] Preferred assignment for '${preferredUser}' cannot be honored because they do not own '${preferredClass}'.`);
          continue;
        }
        for (let s = 0; (s < classSlots.length); s++) {
          if ((filledSlots || []).includes(s)) {
            continue;
          }
          if (!(classSlots[s] || []).some((c => c.Equals(preferredClass, StringComparison.OrdinalIgnoreCase)))) {
            continue;
          }
          let used = classUsedCount.GetValueOrDefault(preferredClass, 0);
          if ((!allowDuplicates && (used >= 1))) {
            continue;
          }
          if (allowDuplicates) {
            let max = classMaxCount.GetValueOrDefault(preferredClass, 0);
            if ((used >= max)) {
              continue;
            }
          }
          (assignments[preferredUser] = preferredClass);
          (assignedPlayers.push(preferredUser));
          (classUsedCount[preferredClass] = (used + 1));
          (filledSlots.push(s));
          bot.Log(`[EquipClassSync] Preferred slot ${s} > ${preferredUser} (${preferredClass})`);
          break;
        }
      }
    }
    let sortedPlayers = Array.from(playerClasses.Keys.OrderBy((p => p), StringComparer.OrdinalIgnoreCase) || []);
    for (let s = 0; (s < classSlots.length); s++) {
      if ((filledSlots || []).includes(s)) {
        continue;
      }
      let filled = false;
      for (const acceptedClass of __iter(classSlots[s])) {
        let used = classUsedCount.GetValueOrDefault(acceptedClass, 0);
        if (allowDuplicates) {
          let max = classMaxCount.GetValueOrDefault(acceptedClass, 0);
          if ((used >= max)) {
            continue;
          }
        } else {
          if ((used >= 1)) {
            continue;
          }
        }
        let candidates = Array.from((sortedPlayers || []).filter((p => (!(assignedPlayers || []).includes(p) && (playerClasses[p] || []).some((c => c.Equals(acceptedClass, StringComparison.OrdinalIgnoreCase)))))) || []);
        if ((candidates.length === 0)) {
          continue;
        }
        let best = ((candidates.OrderBy((p => { let canFill = 0; for (let s2 = 0; (s2 < classSlots.length); s2++) {   if ((filledSlots || []).includes(s2)) {     continue;   }   if ((classSlots[s2] || []).some((c => (playerClasses[p] || []).some((pc => pc.Equals(c, StringComparison.OrdinalIgnoreCase)))))) {     canFill++;   } } return canFill;  })).ThenBy((p => p), StringComparer.OrdinalIgnoreCase) || [])[0] ?? null);
        (assignments[best] = acceptedClass);
        (assignedPlayers.push(best));
        (classUsedCount[acceptedClass] = (used + 1));
        (filledSlots.push(s));
        bot.Log(`[EquipClassSync] Slot ${s} > ${best} (${acceptedClass})`);
        (filled = true);
        break;
      }
      if (!filled) {
        bot.Log(`[EquipClassSync] WARNING: No candidate for slot ${s} (${(classSlots[s] || []).join("/")})!`);
      }
    }
    if ((!assignments.TryGetValue(username, null) || (!(myClass) || String(myClass).trim().length === 0))) {
      CoreBots.Instance.Logger(`[EquipClassSync] ${username} was not assigned any class! Check that all of your accounts own the required classes.`, "EquipClassSync", true, true);
      return;
    }
    bot.Log(`[EquipClassSync] - Equipping: ${myClass}`);
    CoreBots.Instance.Equip(myClass);
    bot.Sleep(1000);
    try {
      File.WriteAllText(syncFile, "");
    } catch (_err) {
    }
  }
  PublishUltraDailyBossNeeds(ultra, bot, syncFilePath, neededBosses) {
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    let path = ultra.ResolveSyncPath(syncFilePath);
    let username = ((bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = (((neededBosses || []).map((b => ((__c => __c == null ? null : String(__c || "").trim())(b)))) || []).filter((b => !(!(b) || String(b).trim().length === 0))) || []).join(",");
    ultra.UpdateEntry(path, username, payload);
  }
  PublishUltraDailyBossStatuses(ultra, bot, syncFilePath, bossStatuses) {
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    let path = ultra.ResolveSyncPath(syncFilePath);
    let username = ((bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = ((bossStatuses || []).map((kvp => `${kvp.Key}=${((kvp.Value ? "true" : "false"))}`)) || []).join(",");
    ultra.UpdateEntry(path, username, payload);
  }
  GetUltraDailyBossParticipantCount(ultra, bot, syncFilePath, defaultCount) {
    let ts = null;
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return Math.Max(1, defaultCount);
    }
    let path = ultra.ResolveSyncPath(syncFilePath);
    let lines = ultra.ReadLines(path);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let count = 0;
    for (const line of __iter(lines)) {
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
      count++;
    }
    return ((count > 0) ? Math.Max(1, count) : Math.Max(1, defaultCount));
  }
  EnsureCompleteDailyQuestSafe(bot, questId) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    let quest = bot.Quests.EnsureLoad(questId);
    if ((quest == null)) {
      return false;
    }
    if (bot.Quests.IsDailyComplete(questId)) {
      return true;
    }
    if ((quest.Once && bot.Quests.HasBeenCompleted(questId))) {
      return true;
    }
    if ((!bot.Quests.IsInProgress(questId) && !bot.Quests.CanComplete(questId))) {
      if (!CoreBots.Instance.EnsureAccept(questId)) {
        return false;
      }
    }
    return CoreBots.Instance.EnsureComplete(questId);
  }
  EnsureAcceptOnce(bot, questId) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    let quest = bot.Quests.EnsureLoad(questId);
    if ((quest == null)) {
      return false;
    }
    if (bot.Quests.IsDailyComplete(questId)) {
      return true;
    }
    if ((quest.Once && bot.Quests.HasBeenCompleted(questId))) {
      return true;
    }
    if (bot.Quests.IsInProgress(questId)) {
      return true;
    }
    let maxAttempts = 5;
    for (let attempt = 1; (attempt <= maxAttempts); attempt++) {
      if (CoreBots.Instance.EnsureAccept(questId)) {
        return true;
      }
      if ((attempt < maxAttempts)) {
        bot.Sleep(1000);
      }
    }
    return false;
  }
  EnsureCompleteOnce(bot, questId, itemId = -1) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    let quest = bot.Quests.EnsureLoad(questId);
    if ((quest == null)) {
      return false;
    }
    if (bot.Quests.IsDailyComplete(questId)) {
      return true;
    }
    if ((quest.Once && bot.Quests.HasBeenCompleted(questId))) {
      return true;
    }
    if ((!bot.Quests.IsInProgress(questId) && !bot.Quests.CanComplete(questId))) {
      if (!this.EnsureAcceptOnce(bot, questId)) {
        return false;
      }
    }
    let maxAttempts = 5;
    for (let attempt = 1; (attempt <= maxAttempts); attempt++) {
      if (CoreBots.Instance.EnsureComplete(questId, itemId)) {
        return true;
      }
      if ((attempt < maxAttempts)) {
        bot.Sleep(1000);
      }
    }
    return false;
  }
  IsWholeArmyDead(ultra, bot, syncFilePath) {
    return this.UpdateAndCheckWholeArmyState(ultra, bot, syncFilePath, !bot.Player.Alive, "1");
  }
  IsWholeArmyAlive(ultra, bot, syncFilePath) {
    return this.UpdateAndCheckWholeArmyState(ultra, bot, syncFilePath, bot.Player.Alive, "1");
  }
  UpdateAndCheckWholeArmyState(ultra, bot, syncFilePath, localState, expectedValue) {
    let ts = null;
    if ((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return false;
    }
    let username = (bot.Player?.Username);
    if ((!(username) || String(username).trim().length === 0)) {
      return false;
    }
    let key = String(username || "").replaceAll(":", "-");
    let syncFile = ultra.ResolveSyncPath(syncFilePath);
    ultra.UpdateEntry(syncFile, key, (localState ? "1" : "0"));
    let lines = ultra.ReadLines(syncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let activeMembers = 0;
    let matchingMembers = 0;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 3)) {
        continue;
      }
      if (!long.TryParse(parts[2], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      activeMembers++;
      if ((parts[1] === expectedValue)) {
        matchingMembers++;
      }
    }
    return ((activeMembers > 0) && (activeMembers === matchingMembers));
  }
  ParseClassOption(raw) {
    if ((!(raw) || String(raw).trim().length === 0)) {
      return ["", null];
    }
    let parts = Array.from(((String(raw || "").split([","]) || []).map((part => String(part || "").trim())) || []).filter((part => !(!(part) || String(part).trim().length === 0))) || []);
    if ((parts.length === 0)) {
      return ["", null];
    }
    return ((parts.length === 1) ? [parts[0], null] : [parts[0], parts[1]]);
  }
  IsQuestGreen(bot, questId) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    let quest = bot.Quests.EnsureLoad(questId);
    if ((quest == null)) {
      return false;
    }
    if (bot.Quests.IsDailyComplete(questId)) {
      return false;
    }
    if ((quest.Once && bot.Quests.HasBeenCompleted(questId))) {
      return false;
    }
    if (!bot.Quests.IsInProgress(questId)) {
      return false;
    }
    return bot.Quests.CanComplete(questId);
  }
  IsQuestComplete(bot, questId) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    if (bot.Quests.IsDailyComplete(questId)) {
      return true;
    }
    let quest = bot.Quests.EnsureLoad(questId);
    if ((quest == null)) {
      return false;
    }
    if (quest.Active) {
      if (bot.Quests.CanComplete(questId)) {
        return true;
      }
      if (((quest.Slot > 0) && (quest.Value > 0))) {
        let currentValue = bot.Flash.CallGameFunction("world.getQuestValue", quest.Slot);
        return (currentValue >= quest.Value);
      }
      return false;
    }
    return (quest.Once && bot.Quests.HasBeenCompleted(questId));
  }
  ArmyWipeHelperWithTaunters(ultra, bot, wipeDeadSyncFile, wipeAliveSyncFile, armyWipeDetected, fightStartTime, lastTauntTime) {
    if (((((ultra == null) || (bot == null)) || (!(wipeDeadSyncFile) || String(wipeDeadSyncFile).trim().length === 0)) || (!(wipeAliveSyncFile) || String(wipeAliveSyncFile).trim().length === 0))) {
      return false;
    }
    let allDead = this.IsWholeArmyDead(ultra, bot, wipeDeadSyncFile);
    if (allDead) {
      if (!armyWipeDetected) {
        CoreBots.Instance.Logger("Army wipe detected \u2014 all clients dead.");
      }
      (armyWipeDetected = true);
    }
    if (!armyWipeDetected) {
      return false;
    }
    let allAlive = this.IsWholeArmyAlive(ultra, bot, wipeAliveSyncFile);
    if (allAlive) {
      CoreBots.Instance.Logger("Army wipe recovered \u2014 all clients alive again.");
      ultra.ClearSyncFile(wipeDeadSyncFile);
      ultra.ClearSyncFile(wipeAliveSyncFile);
      bot.Combat.CancelTarget();
      (armyWipeDetected = false);
      (fightStartTime = DateTime.UtcNow);
      (lastTauntTime = DateTime.MinValue);
      return true;
    }
    bot.Combat.CancelTarget();
    CoreBots.Instance.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
    bot.Sleep(250);
    return true;
  }
  ArmyWipeHelperWithNoTaunters(ultra, bot, wipeDeadSyncFile, wipeAliveSyncFile, armyWipeDetected) {
    if (((((ultra == null) || (bot == null)) || (!(wipeDeadSyncFile) || String(wipeDeadSyncFile).trim().length === 0)) || (!(wipeAliveSyncFile) || String(wipeAliveSyncFile).trim().length === 0))) {
      return false;
    }
    let allDead = this.IsWholeArmyDead(ultra, bot, wipeDeadSyncFile);
    if (allDead) {
      if (!armyWipeDetected) {
        CoreBots.Instance.Logger("Army wipe detected \u2014 all clients dead.");
      }
      (armyWipeDetected = true);
    }
    if (!armyWipeDetected) {
      return false;
    }
    let allAlive = this.IsWholeArmyAlive(ultra, bot, wipeAliveSyncFile);
    if (allAlive) {
      CoreBots.Instance.Logger("Army wipe recovered \u2014 all clients alive again.");
      ultra.ClearSyncFile(wipeDeadSyncFile);
      ultra.ClearSyncFile(wipeAliveSyncFile);
      bot.Combat.CancelTarget();
      (armyWipeDetected = false);
      return true;
    }
    bot.Combat.CancelTarget();
    CoreBots.Instance.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
    bot.Sleep(250);
    return true;
  }
  IsQuestTurnable(bot, questId) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    return bot.Quests.CanComplete(questId);
  }
  CompleteQuest(bot, questId, itemId = -1) {
    if (((bot == null) || (questId <= 0))) {
      return false;
    }
    let maxAttempts = 5;
    for (let attempt = 1; (attempt <= maxAttempts); attempt++) {
      if (bot.Quests.EnsureComplete(questId, itemId)) {
        return true;
      }
      if ((attempt < maxAttempts)) {
        bot.Sleep(1000);
      }
    }
    return false;
  }
  EquipWarriorClass() {
    CoreBots.Instance.Equip("Warrior");
  }
};
UltraGeneral.EquipPresetClasses = (...__a) => __singleton("UltraGeneral").EquipPresetClasses(...__a);
UltraGeneral.EquipUltraDailyPresetClasses = (...__a) => __singleton("UltraGeneral").EquipUltraDailyPresetClasses(...__a);
UltraGeneral.EquipUltraDailyPresetClassesSafe = (...__a) => __singleton("UltraGeneral").EquipUltraDailyPresetClassesSafe(...__a);
UltraGeneral.PublishUltraDailyBossNeeds = (...__a) => __singleton("UltraGeneral").PublishUltraDailyBossNeeds(...__a);
UltraGeneral.PublishUltraDailyBossStatuses = (...__a) => __singleton("UltraGeneral").PublishUltraDailyBossStatuses(...__a);
UltraGeneral.GetUltraDailyBossParticipantCount = (...__a) => __singleton("UltraGeneral").GetUltraDailyBossParticipantCount(...__a);
UltraGeneral.EnsureCompleteDailyQuestSafe = (...__a) => __singleton("UltraGeneral").EnsureCompleteDailyQuestSafe(...__a);
UltraGeneral.EnsureAcceptOnce = (...__a) => __singleton("UltraGeneral").EnsureAcceptOnce(...__a);
UltraGeneral.EnsureCompleteOnce = (...__a) => __singleton("UltraGeneral").EnsureCompleteOnce(...__a);
UltraGeneral.IsWholeArmyDead = (...__a) => __singleton("UltraGeneral").IsWholeArmyDead(...__a);
UltraGeneral.IsWholeArmyAlive = (...__a) => __singleton("UltraGeneral").IsWholeArmyAlive(...__a);
UltraGeneral.UpdateAndCheckWholeArmyState = (...__a) => __singleton("UltraGeneral").UpdateAndCheckWholeArmyState(...__a);
UltraGeneral.ParseClassOption = (...__a) => __singleton("UltraGeneral").ParseClassOption(...__a);
UltraGeneral.IsQuestGreen = (...__a) => __singleton("UltraGeneral").IsQuestGreen(...__a);
UltraGeneral.IsQuestComplete = (...__a) => __singleton("UltraGeneral").IsQuestComplete(...__a);
UltraGeneral.ArmyWipeHelperWithTaunters = (...__a) => __singleton("UltraGeneral").ArmyWipeHelperWithTaunters(...__a);
UltraGeneral.ArmyWipeHelperWithNoTaunters = (...__a) => __singleton("UltraGeneral").ArmyWipeHelperWithNoTaunters(...__a);
UltraGeneral.IsQuestTurnable = (...__a) => __singleton("UltraGeneral").IsQuestTurnable(...__a);
UltraGeneral.CompleteQuest = (...__a) => __singleton("UltraGeneral").CompleteQuest(...__a);
UltraGeneral.EquipWarriorClass = (...__a) => __singleton("UltraGeneral").EquipWarriorClass(...__a);

