// Transpiled by AQMS Roslyn AST Transpiler from Story/Lightguard[MEM].cs
if (typeof Include === "function") Include("CoreStory.js");

var Lightguard = globalThis.Lightguard = class Lightguard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (!Core.IsMember) {
      Core.Logger("Michem Quests Is Member Only. Skipping this Script");
      return;
    }
    if (Core.isCompletedBefore(2036)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2031, "doomwood", 983);
    this.Story.KillQuest(2032, "doomwood", "Doomwood Treeant");
    if (!this.Story.QuestProgression(2033)) {
      Core.EnsureAccept(2033);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Michem\u0027s Pack", 1);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Lightguard Supply Crate", 10);
      Core.EnsureComplete(2033);
    }
    this.Story.KillQuest(2034, "doomwood", "Doomwood Bonemuncher");
    this.Story.MapItemQuest(2035, "lightguard", 982);
    this.Story.KillQuest(2036, "lightguard", "Mysterious Spirit");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Lightguard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
