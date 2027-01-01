// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowVoid.cs
if (typeof Include === "function") Include("CoreStory.js");

var ShadowVoid = globalThis.ShadowVoid = class ShadowVoid {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ShadowVoidQuests();
    Core.SetOptions(false);
  }
  ShadowVoidQuests() {
    if (!Bot.Quests.IsUnlocked(7123)) {
      Core.Logger("Quests are locked You Should Finish Lords Of Chaos story script first");
      return;
    }
    if (Core.isCompletedBefore(7131)) {
      Core.Logger("StoryLine Complete:   Shadowvoid");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7123, "ShadowVoid", "Light Matter");
    this.Story.KillQuest(7124, "ShadowVoid", "Shadowsprite");
    this.Story.KillQuest(7125, "ShadowVoid", "Light Matter");
    this.Story.KillQuest(7126, "ShadowVoid", "Shadowfiend");
    this.Story.KillQuest(7127, "ShadowVoid", "Shadowfiend");
    if (!this.Story.QuestProgression(7128)) {
      Core.EnsureAccept(7128);
      Core.HuntMonster("shadowvoid", "Shadowfiend", "Shadow Matter", 6);
      Core.HuntMonster("shadowvoid", "Light Matter", "Bright Oil", 5);
      Core.EnsureComplete(7128);
    }
    this.Story.MapItemQuest(7129, "ShadowVoid", 6765);
    if (!this.Story.QuestProgression(7130)) {
      Core.EnsureAccept(7130);
      Core.GetMapItem(6766, 1, "ShadowVoid");
      Core.HuntMonster("shadowvoid", "Light Matter", "Bright Acid", 3);
      Core.EnsureComplete(7130);
    }
    this.Story.KillQuest(7131, "ShadowVoid", "Fragment of Doom");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
