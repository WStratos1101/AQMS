// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/DagePvP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var LegionCombatTrophy = globalThis.LegionCombatTrophy = class LegionCombatTrophy {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(["Legion Trophy", "Technique Observed", "Sword Scroll Fragment"] || [])));
    this.DoLegionCombatTrophy();
    Core.SetOptions(false);
  }
  DoLegionCombatTrophy() {
    Bot.Options.LagKiller(false);
    this.Legion.DagePvP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionCombatTrophy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
