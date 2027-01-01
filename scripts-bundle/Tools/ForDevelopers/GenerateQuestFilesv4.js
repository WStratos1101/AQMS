// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/GenerateQuestFilesv4.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var QuestFileUpdaterV4 = globalThis.QuestFileUpdaterV4 = class QuestFileUpdaterV4 {
  constructor() {
    this.OptionsStorage = "QuestFileUpdaterV3";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.CooldownEvery = 20;
    this.CooldownMs = 5000;
    this.LogEveryBatches = 10;
    this.requestDelay = 1500;
    this.requestCount = 0;
    this.aborted = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get service() { return __singleton("IQuestDataLoaderService"); }
  set service(_v) {}
  ScriptMain(bot) {
    let knownBad = null;
    let ss = null;
    let se = null;
    let ps = null;
    let pe = null;
    Core.SetOptions();
    try {
      let clientPath = Path.Combine(ClientFileSources.SkuaDIR, "QuestData.json");
      let scriptsPath = Path.Combine(ClientFileSources.SkuaScriptsDIR, "QuestData.json");
      (this.service = this.service ?? Ioc.Default.GetRequiredService());
      let targetMaxId = Bot.Config.Get("TargetQuestID");
      let range = (Bot.Config.Get("QuestRange") ?? "");
      let batchSize = Bot.Config.Get("BatchSize");
      let skipRaw = (Bot.Config.Get("SkipRange") ?? "");
      let maxEmpty = Bot.Config.Get("MaxEmptyBatches");
      (this.requestDelay = Bot.Config.Get("RequestDelay"));
      let probePast = Bot.Config.Get("ProbePastCap");
      let ceilingPath = Path.Combine(ClientFileSources.SkuaDIR, "QuestCeiling.txt");
      if ((File.Exists(ceilingPath) && int.TryParse(String(File.ReadAllText(ceilingPath) || "").trim(), null))) {
        (targetMaxId = (knownBad - 1));
        Core.Logger(`Known ceiling: ${targetMaxId} (ID ${knownBad} disconnects).`);
        if ((Bot.Config.Get("TargetQuestID") !== targetMaxId)) {
          Bot.Config.Set("TargetQuestID", targetMaxId);
        }
      }
      (batchSize = Math.Clamp(batchSize, 1, 500));
      (maxEmpty = Math.Max(maxEmpty, 1));
      (this.requestDelay = Math.Max(this.requestDelay, 250));
      let skipStart = 0;
      let skipEnd = 0;
      if (!(!(skipRaw) || String(skipRaw).trim().length === 0)) {
        let parts = String(skipRaw || "").split(",");
        if ((((parts.length >= 2) && int.TryParse(parts[0], null)) && int.TryParse(parts[1], null))) {
          (skipStart = ss);
          (skipEnd = se);
          Core.Logger(`Skipping quest range ${skipStart} to ${skipEnd}.`);
        }
      }
      Directory.CreateDirectory(Path.GetDirectoryName(clientPath));
      Directory.CreateDirectory(Path.GetDirectoryName(scriptsPath));
      let existingData = (File.Exists(clientPath) ? this.service.GetFromFileAsync(clientPath).GetAwaiter().GetResult() : []);
      let map = ({});
      for (const q of __iter(existingData)) {
        (map[q.ID] = q);
      }
      let fetchStart = 0;
      let fetchEnd = 0;
      if (!(!(range) || String(range).trim().length === 0)) {
        let parts = String(range || "").split(",");
        (fetchStart = (((parts.length > 0) && int.TryParse(parts[0], null)) ? ps : 1));
        (fetchEnd = Math.Min((((parts.length > 1) && int.TryParse(parts[1], null)) ? pe : targetMaxId), targetMaxId));
        Core.Logger(`Range mode: ${fetchStart} to ${fetchEnd}`);
        existingData.RemoveAll((q => ((q.ID >= fetchStart) && (q.ID <= fetchEnd))));
        for (const id of __iter(Enumerable.Range(fetchStart, ((fetchEnd - fetchStart) + 1)))) {
          map.Remove(id);
        }
      } else {
        (fetchStart = ((existingData.length > 0) ? (existingData.Max((q => q.ID)) + 1) : 1));
        (fetchEnd = targetMaxId);
        Core.Logger(`Delta mode: ${fetchStart} to ${fetchEnd}`);
      }
      if ((fetchStart > fetchEnd)) {
        Core.Logger("Nothing to fetch in the known range.");
      }
      let added = 0;
      let updated = 0;
      let emptyInARow = 0;
      let batchCount = 0;
      let seenThisRun = [];
      let s = fetchStart;
      while ((((s <= fetchEnd) && !Bot.ShouldStop()) && !this.aborted)) {
        let e = Math.Min(((s + batchSize) - 1), fetchEnd);
        if ((((skipEnd > 0) && (e >= skipStart)) && (s <= skipEnd))) {
          if ((s < skipStart)) {
            this.FetchProbe(this.service, clientPath, s, (skipStart - 1), existingData, map, seenThisRun, added, updated);
          }
          (s = (skipEnd + 1));
          continue;
        }
        if (((existingData.length > 0) && (Enumerable.Range(s, ((e - s) + 1)) || []).every(map.ContainsKey))) {
          (s += batchSize);
          continue;
        }
        let foundInBatch = this.FetchProbe(this.service, clientPath, s, e, existingData, map, seenThisRun, added, updated);
        if ((foundInBatch === 0)) {
          if ((++emptyInARow >= maxEmpty)) {
            Core.Logger(`${maxEmpty} consecutive empty batches, stopping at quest ${s}.`);
            break;
          }
          (s += batchSize);
          continue;
        }
        (emptyInARow = 0);
        batchCount++;
        if (((batchCount % this.LogEveryBatches) === 0)) {
          Core.Logger(`Progress: quest ${e}/${fetchEnd} | Added: ${added} | Updated: ${updated}`);
        }
        if (((batchCount % 10) === 0)) {
          this.SaveFiles(existingData, clientPath, scriptsPath, false);
        }
        (s += batchSize);
      }
      this.SaveFiles(existingData, clientPath, scriptsPath);
      if ((((probePast && !this.aborted) && !Bot.ShouldStop()) && (s > fetchEnd))) {
        this.ProbePastCeiling(this.service, clientPath, scriptsPath, (fetchEnd + 1), ceilingPath, maxEmpty, existingData, map, seenThisRun, added, updated);
      }
      Core.Logger(`${((this.aborted ? "Stopped early (disconnected). " : ""))}Done. Total: ${existingData.length} | Added: ${added} | Updated: ${updated}`);
    } catch (ex) {
      Core.Logger(("Error: " + String(ex)));
    } finally {
      Core.SetOptions(false);
    }
  }
  SaveFiles(data, clientPath, scriptsPath, log = true) {
    let json = JsonConvert.SerializeObject(data, Formatting.Indented);
    File.WriteAllText(clientPath, json);
    try {
      File.Copy(clientPath, scriptsPath, true);
    } catch (ex) {
      Core.Logger(`Warning: Failed to copy quest data to scripts path: ${ex.Message}`);
    }
    if (log) {
      Core.Logger(`Saved ${data.length} quests.`);
    }
  }
  QuestChanged(a, b) {
    if ((a.ID !== b.ID)) {
      return true;
    }
    if ((a.Slot !== b.Slot)) {
      return true;
    }
    if ((a.Value !== b.Value)) {
      return true;
    }
    if ((a.Name !== b.Name)) {
      return true;
    }
    if ((a.Once !== b.Once)) {
      return true;
    }
    if ((a.Field !== b.Field)) {
      return true;
    }
    if ((a.Index !== b.Index)) {
      return true;
    }
    if ((a.Upgrade !== b.Upgrade)) {
      return true;
    }
    if ((a.Level !== b.Level)) {
      return true;
    }
    if ((a.RequiredClassID !== b.RequiredClassID)) {
      return true;
    }
    if ((a.RequiredClassPoints !== b.RequiredClassPoints)) {
      return true;
    }
    if ((a.RequiredFactionId !== b.RequiredFactionId)) {
      return true;
    }
    if ((a.RequiredFactionRep !== b.RequiredFactionRep)) {
      return true;
    }
    if ((a.Gold !== b.Gold)) {
      return true;
    }
    if ((a.XP !== b.XP)) {
      return true;
    }
    if (((a.AcceptRequirements == null) !== ((b.AcceptRequirements == null)))) {
      return true;
    }
    if (((a.Requirements == null) !== ((b.Requirements == null)))) {
      return true;
    }
    if (((a.Rewards == null) !== ((b.Rewards == null)))) {
      return true;
    }
    if (((a.SimpleRewards == null) !== ((b.SimpleRewards == null)))) {
      return true;
    }
    if (!this.ItemBaseListsEqual(a.AcceptRequirements, b.AcceptRequirements)) {
      return true;
    }
    if (!this.ItemBaseListsEqual(a.Requirements, b.Requirements)) {
      return true;
    }
    if (!this.ItemBaseListsEqual(a.Rewards, b.Rewards)) {
      return true;
    }
    if (!this.SimpleRewardListsEqual(a.SimpleRewards, b.SimpleRewards)) {
      return true;
    }
    return false;
  }
  ItemBaseListsEqual(a, b) {
    if (((a == null) && (b == null))) {
      return true;
    }
    if (((a == null) || (b == null))) {
      return false;
    }
    return (JsonConvert.SerializeObject(a) === JsonConvert.SerializeObject(b));
  }
  SimpleRewardListsEqual(a, b) {
    if (((a == null) && (b == null))) {
      return true;
    }
    if (((a == null) || (b == null))) {
      return false;
    }
    return (JsonConvert.SerializeObject(a) === JsonConvert.SerializeObject(b));
  }
  ProcessBatch(batch, existingData, map, seenThisRun, added, updated) {
    let old = null;
    for (const quest of __iter(batch)) {
      if (!(seenThisRun.push(quest.ID))) {
        continue;
      }
      if (!map.TryGetValue(quest.ID, null)) {
        (existingData.push(quest));
        (map[quest.ID] = quest);
        added++;
      } else {
        if (this.QuestChanged(old, quest)) {
          let idx = existingData.FindIndex((x => (x.ID === quest.ID)));
          if ((idx >= 0)) {
            (existingData[idx] = quest);
          }
          (map[quest.ID] = quest);
          updated++;
        }
      }
    }
  }
  Request(loader, filePath, start, end) {
    if ((Bot.ShouldStop() || this.aborted)) {
      return null;
    }
    if (((Bot.Player?.LoggedIn) !== true)) {
      Core.Logger("Player is no longer logged in, stopping. Saved progress is kept.");
      (this.aborted = true);
      return null;
    }
    Bot.Sleep(this.requestDelay);
    if (((++this.requestCount % this.CooldownEvery) === 0)) {
      Bot.Sleep(this.CooldownMs);
    }
    try {
      return loader.UpdateRangeAsync(filePath, start, end, null, CancellationToken.None).GetAwaiter().GetResult();
    } catch (ex) {
      Core.Logger(`Request ${start}-${end} failed: ${ex.Message}`);
      Bot.Sleep(5000);
      return null;
    }
  }
  ProbePastCeiling(loader, clientPath, scriptsPath, firstId, ceilingPath, maxEmpty, existingData, map, seenThisRun, added, updated) {
    Core.Logger(`Probing past the cap from ${firstId}, one ID at a time. Hitting AE's real last ID will disconnect you (data is already saved).`);
    let emptyInARow = 0;
    for (let id = firstId; ((!Bot.ShouldStop() && !this.aborted) && (emptyInARow < maxEmpty)); id++) {
      if (((Bot.Player?.LoggedIn) !== true)) {
        (this.aborted = true);
        return;
      }
      File.WriteAllText(ceilingPath, String(id));
      let found = this.Request(loader, clientPath, id, id);
      if (((Bot.Player?.LoggedIn) !== true)) {
        Core.Logger(`Disconnected at ID ${id}, recorded as the ceiling. Future runs will stop at ${(id - 1)}.`);
        (this.aborted = true);
        return;
      }
      File.Delete(ceilingPath);
      Bot.Config.Set("TargetQuestID", id);
      if (((found?.Count) > 0)) {
        this.ProcessBatch(found, existingData, map, seenThisRun, added, updated);
        this.SaveFiles(existingData, clientPath, scriptsPath, false);
        (emptyInARow = 0);
        Core.Logger(`Found new quest ${id}.`);
      } else {
        emptyInARow++;
      }
    }
  }
  FetchProbe(loader, filePath, start, end, existingData, map, seenThisRun, added, updated) {
    let batch = this.Request(loader, filePath, start, end);
    if (((batch?.Count) > 0)) {
      this.ProcessBatch(batch, existingData, map, seenThisRun, added, updated);
      return batch.length;
    }
    let found = 0;
    let subBatchSize = 5;
    for (let subStart = start; (((subStart <= end) && !Bot.ShouldStop()) && !this.aborted); (subStart += subBatchSize)) {
      let subEnd = Math.Min(((subStart + subBatchSize) - 1), end);
      let sub = this.Request(loader, filePath, subStart, subEnd);
      if (((sub?.Count) > 0)) {
        this.ProcessBatch(sub, existingData, map, seenThisRun, added, updated);
        (found += sub.length);
        continue;
      }
      for (let probe = subStart; (((probe <= subEnd) && !Bot.ShouldStop()) && !this.aborted); probe++) {
        let single = this.Request(loader, filePath, probe, probe);
        if (((single?.Count) > 0)) {
          this.ProcessBatch(single, existingData, map, seenThisRun, added, updated);
          (found += single.length);
        }
      }
    }
    return found;
  }
};
QuestFileUpdaterV4.QuestChanged = (...__a) => __singleton("QuestFileUpdaterV4").QuestChanged(...__a);
QuestFileUpdaterV4.ItemBaseListsEqual = (...__a) => __singleton("QuestFileUpdaterV4").ItemBaseListsEqual(...__a);
QuestFileUpdaterV4.SimpleRewardListsEqual = (...__a) => __singleton("QuestFileUpdaterV4").SimpleRewardListsEqual(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QuestFileUpdaterV4();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
