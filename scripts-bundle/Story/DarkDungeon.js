// Transpiled by AQMS Roslyn AST Transpiler from Story/DarkDungeon.cs
if (typeof Include === "function") Include("CoreStory.js");

var DarkDungeon = globalThis.DarkDungeon = class DarkDungeon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(3543)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3538, "darkdungeon", [2671, 2672, 2673]);
    this.Story.KillQuest(3539, "darkdungeon", "Dungeon Minion");
    this.Story.KillQuest(3540, "darkdungeon", "Dungeon Paladin");
    if (!this.Story.QuestProgression(3541)) {
      Core.EnsureAccept(3541);
      Core.GetMapItem(2674, 4, "darkdungeon");
      Core.HuntMonster("darkdungeon", "Shadow Imp", "Shadow Dispelled", 10);
      Core.EnsureComplete(3541);
    }
    this.Story.MapItemQuest(3542, "darkdungeon", 2679, 5);
    this.Story.KillQuest(3543, "darkdungeon", "Cockatrice");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkDungeon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
