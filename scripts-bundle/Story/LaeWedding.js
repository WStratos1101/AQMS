// Transpiled by AQMS Roslyn AST Transpiler from Story/LaeWedding.cs
if (typeof Include === "function") Include("CoreStory.js");

var LaeWedding = globalThis.LaeWedding = class LaeWedding {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get UseableMonsters() { return this.__p_UseableMonsters ?? []; }
  set UseableMonsters(v) { this.__p_UseableMonsters = v; }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(9953)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9944, "laewed", [13769, 13770]);
    if (!this.Story.QuestProgression(9945)) {
      Core.HuntMonsterQuest(9945, ["laewed", this.UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9946, "laewed", [13771, 13772]);
    if (!this.Story.QuestProgression(9947)) {
      Core.HuntMonsterQuest(9947, ["laewed", this.UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9948, "laewed", [13773, 13774]);
    if (!this.Story.QuestProgression(9949)) {
      Core.EnsureAccept(9949);
      Core.GetMapItem(13775, 1, "laewed");
      Core.HuntMonster("laewed", "Vengeful Spirit", "Vengeful Ectoplasm", 8);
      Core.EnsureComplete(9949);
    }
    if (!this.Story.QuestProgression(9950)) {
      Core.EnsureAccept(9950);
      Core.GetMapItem(13776, 1, "laewed");
      Core.HuntMonster("laewed", "Wrathful Spirit", "Wrathful Ectoplasm", 6);
      Core.EnsureComplete(9950);
    }
    if (!this.Story.QuestProgression(9951)) {
      Core.HuntMonsterQuest(9951, ["laewed", this.UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9952)) {
      Core.HuntMonsterQuest(9952, ["laewed", this.UseableMonsters[2], ClassType.Farm], ["laewed", this.UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9953)) {
      Core.HuntMonsterQuest(9953, ["laewed", this.UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LaeWedding();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
