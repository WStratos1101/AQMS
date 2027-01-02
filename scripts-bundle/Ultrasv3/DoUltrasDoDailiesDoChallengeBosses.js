// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DoUltrasDoDailiesDoChallengeBosses.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DoAllUltras.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesDailies/DoAllChallengeBosses.js");
if (typeof Include === "function") Include("Dailies/0AllDailies.js");

var DoUltrasDoDailiesDoChallengeBosses = globalThis.DoUltrasDoDailiesDoChallengeBosses = class DoUltrasDoDailiesDoChallengeBosses {
  constructor() {
    this.Bot = Bot;
    this.C = Core;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  ScriptMain(Bot) {
    this.C.SetOptions(true);
    Core.Boot();
    __singleton("DoAllUltras").RunAll();
    UltraWaitForArmy.Instance.NewWaitForArmy(3, "doall_sync.sync", false);
    __singleton("DoAllChallengeBosses").RunAll();
    UltraWaitForArmy.Instance.NewWaitForArmy(3, "doall_sync.sync", false);
    __singleton("FarmAllDailies").DoAllDailies();
    UltraWaitForArmy.Instance.NewWaitForArmy(3, "doall_sync.sync", false);
    Core.DisableSkills();
    this.C.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoUltrasDoDailiesDoChallengeBosses();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
