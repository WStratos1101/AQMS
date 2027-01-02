// Transpiled by AQMS Roslyn AST Transpiler from Story/ThunderFang.cs
if (typeof Include === "function") Include("CoreStory.js");

var ThunderFang = globalThis.ThunderFang = class ThunderFang {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(4246)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4240, "thunderfang", "Storm Draconian");
    this.Story.KillQuest(4241, "thunderfang", "Lightning Ball");
    if (!this.Story.QuestProgression(4242)) {
      Core.EnsureAccept(4242);
      Core.HuntMonster("thunderfang", "Energy Elemental", "Energy Gem", 3);
      Core.HuntMonster("thunderfang", "Lightning Ball", "Lightning Spark", 5);
      Core.EnsureComplete(4242);
    }
    this.Story.KillQuest(4243, "thunderfang", "Energy Elemental");
    if (Core.IsMember) {
      this.Story.KillQuest(4244, "thunderfang", "Tonitru");
    }
    this.Story.KillQuest(4245, "thunderfang", "Lightning Ball");
    this.Story.KillQuest(4246, "thunderfang", "Storm Draconian");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThunderFang();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
