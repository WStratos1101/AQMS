// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DoAllUltras.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraQueue.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/PrerequisitesChecker.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/1UltraEzrajalv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/2UltraWardenv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/3UltraEngineerv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/4UltraAvatarTyndariusv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/5ChampionDrakathv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/6UltraNulgathv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/7UltraDragov3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/8UltraDarkonv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/9UltraDagev3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/10UltraSpeakerv3.js");
if (typeof Include === "function") Include("Ultrasv3/IndividualUltras/11UltraGramielv3.js");

var DoAllUltras = globalThis.DoAllUltras = class DoAllUltras {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "DoAllUltras";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.BossParticipantSyncFile = "ultrasv3_participants.sync";
    this.BossSyncFile = "ultrasv3_bosses.sync";
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    Core.Boot();
    this.RunAll();
    Core.DisableSkills();
    this.C.SetOptions(false);
    Bot.StopSync();
  }
  RunAll() {
    if (Bot.Config.Get("UsePrerequisitesChecker")) {
      if (!__singleton("PrerequisitesChecker").PrerequisiteSyncGate(4)) {
        return;
      }
    }
    let allBosses = ["UltraEzrajal", "UltraWarden", "UltraEngineer", "UltraAvatarTyndarius", "ChampionDrakath", "UltraNulgath", "UltraDrago", "UltraDarkon", "UltraDage", "UltraSpeaker", "UltraGramiel"];
    let pass = 1;
    while (true) {
      let pending = Array.from(this.GetSharedBossQueue(allBosses) || []);
      if (!((pending || []).length > 0)) {
        break;
      }
      if ((pass > 1)) {
        this.C.Logger(`[AllUltras-v3] Re-run pass #${pass}: ${pending.length} boss(es) still pending for some accounts.`, "Info");
      }
      this.RunBossQueue(pending);
      pass++;
    }
    this.C.Logger("[AllUltras-v3] All Bosses Complete.");
  }
  RunBossQueue(bosses) {
    for (const boss of __iter(bosses)) {
      switch (boss) {
        case "UltraEzrajal":
          __singleton("UltraEzrajalv3").RunBoss();
          break;
        case "UltraWarden":
          __singleton("UltraWardenv3").RunBoss();
          break;
        case "UltraEngineer":
          __singleton("UltraEngineerv3").RunBoss();
          break;
        case "UltraAvatarTyndarius":
          __singleton("UltraAvatarTyndariusv3").RunBoss();
          break;
        case "ChampionDrakath":
          __singleton("ChampionDrakathv3").RunBoss();
          break;
        case "UltraNulgath":
          __singleton("UltraNulgathv3").RunBoss();
          break;
        case "UltraDrago":
          __singleton("UltraDragov3").RunBoss();
          break;
        case "UltraDarkon":
          __singleton("UltraDarkonv3").RunBoss();
          break;
        case "UltraDage":
          __singleton("UltraDagev3").RunBoss();
          break;
        case "UltraSpeaker":
          __singleton("UltraSpeakerv3").RunBoss();
          break;
        case "UltraGramiel":
          __singleton("UltraGramielv3").RunBoss();
          break;
        default:
          this.C.Logger(`Unknown Ultra boss in queue: ${boss}`, "Error", true, true);
          break;
      }
    }
  }
  GetSharedBossQueue(bosses) {
    return UltraQueue.GetSharedBossQueue(this.Ultra, Bot, this.C, bosses, this.BossSyncFile, this.BossParticipantSyncFile, this.IsBossComplete.bind(this));
  }
  IsBossComplete(boss) {
    let id = null;
    let name = null;
    void (((boss === "UltraEzrajal") ? [8152, "Ultra Ezrajal"] : ((boss === "UltraWarden") ? [8153, "Ultra Warden"] : ((boss === "UltraEngineer") ? [8154, "Ultra Engineer"] : ((boss === "UltraAvatarTyndarius") ? [8245, "Ultra Avatar Tyndarius"] : ((boss === "ChampionDrakath") ? [8300, "Champion Drakath"] : ((boss === "UltraNulgath") ? [8692, "Nulgath the Archfiend"] : ((boss === "UltraDrago") ? [8397, "King Drago"] : ((boss === "UltraDarkon") ? [8746, "Darkon the Conductor"] : ((boss === "UltraDage") ? [8547, "Dage the Dark Lord"] : ((boss === "UltraSpeaker") ? [9173, "The First Speaker"] : ((boss === "UltraGramiel") ? [10301, "Gramiel the Graceful"] : [0, ""]))))))))))));
    if ((id === 0)) {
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
        this.C.Logger(`[AllUltras-v3] Cleaned stale participant entries; ${freshLines.length} remain.`, "Info");
      }
    } catch (ex) {
      this.C.Logger(`[AllUltras-v3] Failed to cleanup participant sync: ${ex.Message}`, "Warning");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllUltras();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
