// Transpiled by AQMS Roslyn AST Transpiler from Nation/NewWorldsNewOpportunities.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var NewWorldsNewOpportunities = globalThis.NewWorldsNewOpportunities = class NewWorldsNewOpportunities {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(Core.QuestRewards((Core.CheckInventory("Bounty Hunter\u0027s Drone Pet") ? 6183 : 6697)) || [])));
    Core.SetOptions();
    this.Nation.NewWorldsNewOpportunities();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NewWorldsNewOpportunities();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
