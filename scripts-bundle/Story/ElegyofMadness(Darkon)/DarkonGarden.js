// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/DarkonGarden.cs
if (typeof Include === "function") Include("CoreStory.js");

var DarkonGarden = globalThis.DarkonGarden = class DarkonGarden {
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
    if (Core.isCompletedBefore(7494)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7485, "garden", 7324, 10);
    this.Story.KillQuest(7486, "garden", "Creature 343");
    this.Story.MapItemQuest(7487, "garden", 7325, 10);
    this.Story.KillQuest(7488, "garden", "Creature 83");
    this.Story.KillQuest(7489, "garden", "Creature 343");
    this.Story.KillQuest(7490, "garden", "Creature 72");
    this.Story.KillQuest(7491, "garden", "Creature 83");
    if (!this.Story.QuestProgression(7492)) {
      Core.EnsureAccept(7492);
      Core.GetMapItem(7326, 1, "garden");
      Core.HuntMonster("garden", "Creature 35", "Mutated Tongue", 5);
      Core.EnsureComplete(7492);
    }
    this.Story.MapItemQuest(7493, "garden", 7327);
    this.Story.KillQuest(7494, "garden", "Creature 12");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkonGarden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
