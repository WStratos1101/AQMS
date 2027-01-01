// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/UnderworldPirateCasterQuest.cs
if (typeof Include === "function") Include("CoreFarms.js");

var UnderWorldPirateCasterQuset = globalThis.UnderWorldPirateCasterQuset = class UnderWorldPirateCasterQuset {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.QuestFarming();
    Core.SetOptions(false);
  }
  QuestFarming() {
    if (Core.CheckInventory("Underworld Pirate Caster\u0027s Pet")) {
      Core.Logger("You Don\u0027t Have \u0022Underworld Pirate Caster\u0027s Pet\u0022. Pet is required for doing the quests.");
      return;
    }
    let Rewards = (Array.from((Core.EnsureLoad(7086).Rewards || []).map((i => i.Name)) || []));
    Core.AddDrop(Rewards);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.EnsureAccept(7086);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("styx", "Cerberus", "Cerberus Conquered");
      Core.EnsureComplete(7086);
    }
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnderWorldPirateCasterQuset();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
