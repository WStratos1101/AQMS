// Transpiled by AQMS Roslyn AST Transpiler from Story/CastleTunnels.cs
if (typeof Include === "function") Include("CoreStory.js");

var CastleTunnels = globalThis.CastleTunnels = class CastleTunnels {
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
    if (Core.isCompletedBefore(5255)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5244, "CastleTunnels", 4597);
    this.Story.KillQuest(5244, "CastleTunnels", ["Vampire Bat", "Blood Maggot"]);
    this.Story.MapItemQuest(5245, "CastleTunnels", 4598, 4);
    this.Story.MapItemQuest(5246, "CastleTunnels", 4599, 4);
    this.Story.KillQuest(5247, "CastleTunnels", "Blood Maggot");
    this.Story.MapItemQuest(5248, "CastleTunnels", 4600);
    this.Story.KillQuest(5249, "CastleTunnels", ["Vampire Ghoul", "Vampire Ghoul"]);
    this.Story.MapItemQuest(5250, "CastleTunnels", 4601);
    this.Story.MapItemQuest(5251, "CastleTunnels", [4602, 4603]);
    this.Story.KillQuest(5252, "CastleTunnels", ["Blood Symbiote", "Blood Symbiote"]);
    this.Story.MapItemQuest(5253, "CastleTunnels", 4604);
    this.Story.MapItemQuest(5254, "CastleTunnels", 4605);
    this.Story.KillQuest(5255, "CastleTunnels", "Blood Dragon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CastleTunnels();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
