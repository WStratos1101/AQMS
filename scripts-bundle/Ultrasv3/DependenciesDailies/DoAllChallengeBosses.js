// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesDailies/DoAllChallengeBosses.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraQueue.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/PrerequisitesChecker.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesDailies/QueenIonaNoOptionv3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesDailies/KolrNoOptionv3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesDailies/KathoolNoOptionv3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesDailies/AstralEmpyreanNoOptionv3.js");

var DoAllChallengeBosses = globalThis.DoAllChallengeBosses = class DoAllChallengeBosses {
  constructor() {
    this.BossParticipantSyncFile = "challengeboss_participants.sync";
    this.BossSyncFile = "challengeboss_bosses.sync";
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
    if (!__singleton("PrerequisitesChecker").PrerequisiteSyncGate(4)) {
      return;
    }
    let allBosses = ["QueenIona", "Kolr", "AstralEmpyrean", "Kathool"];
    let pass = 1;
    while (true) {
      let pending = Array.from(this.GetSharedBossQueue(allBosses) || []);
      if (!((pending || []).length > 0)) {
        break;
      }
      if ((pass > 1)) {
        this.C.Logger(`[DoAllChallengeBosses] Re-run pass #${pass}: ${pending.length} boss(es) still pending.`, "Info");
      }
      this.RunBossQueue(pending);
      pass++;
    }
    this.C.Logger("[DoAllChallengeBosses] All Challenge Bosses Complete.");
  }
  RunBossQueue(bosses) {
    for (const boss of __iter(bosses)) {
      switch (boss) {
        case "QueenIona":
          __singleton("QueenIonaNoOpv3").RunBoss();
          break;
        case "Kolr":
          __singleton("KolrNoOpv3").RunBoss();
          break;
        case "Kathool":
          __singleton("KathoolNoOpv3").RunBoss();
          break;
        case "AstralEmpyrean":
          __singleton("AstralEmpyreanNoOpv3").RunBoss();
          break;
        default:
          this.C.Logger(`Unknown challenge boss in queue: ${boss}`, "Error", true, true);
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
    void (((boss === "QueenIona") ? [9852, "Queen Iona"] : ((boss === "Kolr") ? [10715, "Kolr, Usurper of Flames"] : ((boss === "Kathool") ? [9350, "God of the Depths"] : ((boss === "AstralEmpyrean") ? [9803, "Astral Empyrean"] : [0, ""])))));
    if ((id === 0)) {
      return false;
    }
    let complete = Bot.Quests.IsDailyComplete(id);
    this.C.Logger(`${name} [${id}] dailyComplete=${complete}`, "Info");
    return complete;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllChallengeBosses();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
