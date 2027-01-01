// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/ChillysParticipation.cs
if (typeof Include === "function") Include("CoreFarms.js");

var ChillysQuest = globalThis.ChillysQuest = class ChillysQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.ChillysParticipation();
    Core.SetOptions(false);
  }
  ChillysParticipation(questID = 10970) {
    if (Core.isCompletedBefore(questID, false)) {
      return;
    }
    if (!Bot.Flash.CallGameFunction("world.myAvatar.isEmailVerified")) {
      Core.Logger("Your email adres is not verified!", true, true);
    }
    this.Farm.Experience(30);
    Core.EnsureAccept(questID);
    Core.HuntMonsterMapID("battleontown", 1, "Reminder Delivered");
    Core.EnsureComplete(questID);
    Bot.Wait.ForQuestComplete(questID);
    Bot.Sleep(5000);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChillysQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
