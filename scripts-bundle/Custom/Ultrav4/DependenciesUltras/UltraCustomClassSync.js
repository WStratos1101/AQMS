// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/DependenciesUltras/UltraCustomClassSync.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");

var UltraCustomClassSync = globalThis.UltraCustomClassSync = class UltraCustomClassSync {
  constructor() {
  }
  __ov_CustomClassSync_0(ultra, bot, classSlots, armySize, syncFilePath = "class_assign.sync", allowDuplicates = false, preferredUsernameAssignments = null) {
    const __self = this;
    let ts = null;
    let userClasses = null;
    let myClass = null;
    if ((((classSlots == null) || (classSlots.length === 0)) || (armySize < 1))) {
      return "";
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
    let username = bot.Player.Username;
    let payload = `READY|${(myClasses || []).join(",")}`;
    ultra.UpdateEntry(syncFile, username, payload);
    bot.Log(("[CustomClassSync] Account owns: " + (((myClasses.length > 0) ? (myClasses || []).join(",") : "NONE of the needed classes"))));
    let staleThreshold = 600;
    let registrationTimeoutSec = 300;
    let waitStart = DateTime.UtcNow;
    let lastCount = -1;
    while (!bot.ShouldExit) {
      if ((((DateTime.UtcNow - waitStart)).TotalSeconds > registrationTimeoutSec)) {
        bot.Log(`[CustomClassSync] Timed out after ${registrationTimeoutSec}s waiting for ${armySize} clients (got ${lastCount}). Aborting.`);
        bot.StopSync();
        return "";
      }
      let lines = ultra.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let validCount = 0;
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
          validCount++;
        }
      }
      if ((validCount !== lastCount)) {
        (lastCount = validCount);
        bot.Log(`[CustomClassSync] Registered: ${validCount}/${armySize}`);
      }
      if ((validCount >= armySize)) {
        break;
      }
      ultra.UpdateEntry(syncFile, username, payload);
      bot.Sleep(500);
    }
    if (bot.ShouldExit) {
      return "";
    }
    bot.Sleep(500);
    let _rawLines = ultra.ReadLines(syncFile);
    let _sortedAccounts = Array.from(((_rawLines || []).map((l => String(l || "").split(":")[0])) || []).filter((n => !(!(n) || String(n).trim().length === 0))).Distinct(StringComparer.OrdinalIgnoreCase).OrderBy((u => u), StringComparer.OrdinalIgnoreCase) || []);
    function AccountLabel(user) {
      let idx = _sortedAccounts.FindIndex((a => (String(a || "").toLowerCase() === String(user || "").toLowerCase())));
      return ((idx >= 0) ? `Account-${(idx + 1)}` : user);
    }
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
    bot.Log(`[CustomClassSync] ${playerClasses.length} player(s) registered. Assigning classes...`);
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
    if (((preferredUsernameAssignments != null) && (preferredUsernameAssignments.length > 0))) {
      for (const kvp of __iter(preferredUsernameAssignments)) {
        let preferredUser = String(kvp.Key || "").trim();
        let preferredClass = String(kvp.Value || "").trim();
        if (((!(preferredUser) || String(preferredUser).trim().length === 0) || (!(preferredClass) || String(preferredClass).trim().length === 0))) {
          continue;
        }
        if (!playerClasses.TryGetValue(preferredUser, null)) {
          bot.Log(`[CustomClassSync] Preferred assignment requested for '${preferredUser}' but that user is not registered.`);
          continue;
        }
        if (!(userClasses || []).some((c => c.Equals(preferredClass, StringComparison.OrdinalIgnoreCase)))) {
          bot.Log(`[CustomClassSync] Preferred assignment for '${preferredUser}' cannot be honored because they do not own '${preferredClass}'.`);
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
          bot.Log(`[CustomClassSync] Preferred slot ${s} > ${AccountLabel(preferredUser)} (${preferredClass})`);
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
        bot.Log(`[CustomClassSync] Slot ${s} > ${AccountLabel(best)} (${acceptedClass})`);
        (filled = true);
        break;
      }
      if (!filled) {
        bot.Log(`[CustomClassSync] WARNING: No candidate for slot ${s} (${(classSlots[s] || []).join("/")})!`);
      }
    }
    if ((!assignments.TryGetValue(username, null) || (!(myClass) || String(myClass).trim().length === 0))) {
      CoreBots.Instance.Logger(`[CustomClassSync] ${AccountLabel(username)} was not assigned any class! Check that all of your accounts own the required classes.`, "CustomClassSync", true, true);
      bot.StopSync();
      return "";
    }
    bot.Log(`[CustomClassSync] - Equipping: ${myClass}`);
    CoreBots.Instance.Equip(myClass);
    bot.Sleep(1000);
    try {
      File.WriteAllText(syncFile, "");
    } catch (_err) {
    }
    return myClass;
  }
  __ov_CustomClassSync_1(ultra, bot, classes, armySize, syncFilePath = "class_assign.sync", allowDuplicates = false) {
    let wrapped = [];
    for (let i = 0; (i < classes.length); i++) {
      (wrapped[i] = [classes[i]]);
    }
    return this.CustomClassSync(ultra, bot, wrapped, armySize, syncFilePath, allowDuplicates);
  }
  CustomClassSync(...__a) {
    const __n = __a.length;
    if (__n >= 4 && __n <= 6) return this.__ov_CustomClassSync_1(...__a);
    if (__n >= 4 && __n <= 7) return this.__ov_CustomClassSync_0(...__a);
    return this.__ov_CustomClassSync_0(...__a);
  }
};
UltraCustomClassSync.CustomClassSync = (...__a) => __singleton("UltraCustomClassSync").CustomClassSync(...__a);

