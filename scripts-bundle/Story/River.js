// Transpiled by AQMS Roslyn AST Transpiler from Story/River.cs
if (typeof Include === "function") Include("CoreStory.js");

var River = globalThis.River = class River {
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
    if (Core.isCompletedBefore(74)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(63, "river", "River Fishman");
    this.Story.KillQuest(64, "river", "Zardman Fisher");
    this.Story.KillQuest(65, "river", "Zardman Fisher");
    this.Story.KillQuest(66, "river", "Kuro");
    if (!Core.IsMember) {
      Core.Logger("You must be a Member to complete Fishing Bait and Flood of Power quests.");
      return;
    }
    this.Story.KillQuest(72, "river", "Kuro");
    this.Story.KillQuest(74, "shallow", "Water Elemental");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new River();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
