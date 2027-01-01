// Transpiled by AQMS Roslyn AST Transpiler from Story/AriaPet[MEM].cs
if (typeof Include === "function") Include("CoreStory.js");

var AriaPet = globalThis.AriaPet = class AriaPet {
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
      Core.Logger("Aria Pet Storyline Is Member Only. Skipping this Script");
      return;
    }
    if (Core.isCompletedBefore(46)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(10, "farm", "Scarecrow");
    this.Story.KillQuest(41, "sewer", "Greenrat");
    this.Story.KillQuest(42, "river", "River Fishman");
    this.Story.KillQuest(43, "pirates", "Shark Bait");
    this.Story.KillQuest(44, "guru", "Trobble");
    this.Story.KillQuest(45, "swordhaven", "Slime");
    this.Story.KillQuest(46, "marsh2", "Soulseeker");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AriaPet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
