// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraQueue.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");

var UltraQueue = globalThis.UltraQueue = class UltraQueue {
  constructor() {
  }
  GetSharedBossQueue(ultra, bot, C, bosses, bossSyncFile, participantSyncFile, isBossComplete) {
    let ts = null;
    let rawValue = null;
    let complete = null;
    if ((bot == null)) {
      return bosses;
    }
    let armySize = 4;
    let syncPath = ultra.ResolveSyncPath(bossSyncFile);
    let user = ((bot.Player?.Username) ?? String(Guid.NewGuid()));
    let payload = ((bosses || []).map((b => `${b}=${((isBossComplete(b) ? "true" : "false"))}`)) || []).join(",");
    ultra.UpdateEntry(syncPath, user, payload);
    let participantPath = ultra.ResolveSyncPath(participantSyncFile);
    if (this.ShouldClearParticipantSync(participantPath)) {
      ultra.ClearSyncFile(participantPath);
    } else {
      this.CleanupStaleParticipants(ultra, C, participantPath);
    }
    ultra.UpdateEntry(participantPath, user, "1");
    let lastCount = -1;
    let staleThreshold = 600;
    let waitStarted = DateTime.UtcNow;
    let timeoutMs = 60000;
    while (!bot.ShouldExit) {
      let count = 0;
      for (const line of __iter(ultra.ReadLines(participantPath))) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - (1))], null)) {
          continue;
        }
        if (((DateTimeOffset.UtcNow.ToUnixTimeSeconds() - ts) > staleThreshold)) {
          continue;
        }
        count++;
      }
      if ((count !== lastCount)) {
        (lastCount = count);
        C.Logger(`[AllUltras-v3] Registered participants: ${count}/${armySize}`, "Info");
      }
      if ((count >= armySize)) {
        break;
      }
      if (((((DateTime.UtcNow - waitStarted)).TotalMilliseconds >= timeoutMs) && (count > 0))) {
        C.Logger(`[AllUltras-v3] Wait timeout reached — proceeding with ${count}/${armySize} registered clients.`, "Warning");
        break;
      }
      ultra.UpdateEntry(syncPath, user, payload);
      ultra.UpdateEntry(participantPath, user, "1");
      bot.Sleep(250);
    }
    if (bot.ShouldExit) {
      return bosses;
    }
    ultra.UpdateEntry(syncPath, user, payload);
    bot.Sleep(3000);
    let allBossComplete = bosses.ToDictionary((b => b), (b => true), StringComparer.OrdinalIgnoreCase);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    for (const line of __iter(ultra.ReadLines(syncPath))) {
      let parts = String(line || "").split(":");
      if ((parts.length < 3)) {
        continue;
      }
      if (!long.TryParse(parts[(parts.length - (1))], null)) {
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
  CleanupStaleParticipants(ultra, C, path) {
    let ts = null;
    try {
      let lines = ultra.ReadLines(path);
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
        ultra.ClearSyncFile(path);
        return;
      }
      if ((freshLines.length !== lines.length)) {
        System.IO.File.WriteAllText(path, (freshLines || []).join("\n"));
        C.Logger(`[AllUltras-v3] Cleaned stale participant entries; ${freshLines.length} remain.`, "Info");
      }
    } catch (ex) {
      C.Logger(`[AllUltras-v3] Failed to cleanup participant sync: ${ex.Message}`, "Warning");
    }
  }
};
UltraQueue.GetSharedBossQueue = (...__a) => __singleton("UltraQueue").GetSharedBossQueue(...__a);
UltraQueue.ShouldClearParticipantSync = (...__a) => __singleton("UltraQueue").ShouldClearParticipantSync(...__a);
UltraQueue.CleanupStaleParticipants = (...__a) => __singleton("UltraQueue").CleanupStaleParticipants(...__a);

