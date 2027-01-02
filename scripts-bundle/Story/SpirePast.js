// Transpiled by AQMS Roslyn AST Transpiler from Story/SpirePast.cs
if (typeof Include === "function") Include("CoreStory.js");

var SpirePast = globalThis.SpirePast = class SpirePast {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(6834)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6824, "dreadrock", "Azal the Infernal");
    this.Story.KillQuest(6825, "spirepast", "Infernal Imp");
    this.Story.KillQuest(6826, "spirepast", "Infernal Imp");
    this.Story.KillQuest(6827, "spirepast", "Rookie Guard");
    this.Story.KillQuest(6828, "spirepast", "Infernal Imp");
    this.Story.KillQuest(6829, "spirepast", "Celestial Knight");
    this.Story.KillQuest(6830, "spirepast", "Celestial Knight");
    if (!this.Story.QuestProgression(6831)) {
      Core.EnsureAccept(6831);
      Core.HuntMonster("spirepast", "Infernal Guard", "Guard Tackled", 1);
      Core.HuntMonster("spirepast", "Infernal Hound", "Hound Attacked", 1);
      Core.EnsureComplete(6831);
    }
    this.Story.KillQuest(6832, "spirepast", "Infernal Hound");
    this.Story.KillQuest(6833, "spirepast", "Celestial Knight");
    this.Story.KillQuest(6834, "spirepast", "Infernal Guard Captain");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SpirePast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
