// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/NusantaraBossesBadge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Rangda.js");

var NusantaraBosses = globalThis.NusantaraBosses = class NusantaraBosses {
  constructor() {
    this.badge = "Nusantara Bosses Badge";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Rangda() { return __singleton("RangdaSeasonal"); }
  set Rangda(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    this.Rangda.StoryLine();
    if (!this.Story.QuestProgression(10371)) {
      Core.HuntMonsterQuest(10371, "rangda", "Rangda");
    }
    if (!this.Story.QuestProgression(10374)) {
      Core.EnsureAccept(10374);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("rangda", "Rangda", "Rangda Medali");
      Core.HuntMonster("kala", "Kala", "Kala Medali");
      Core.HuntMonster("wentira", "Kabasaran Waranei", "Kabasaran Medali");
      Core.EnsureComplete(10374);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NusantaraBosses();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
