// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DeadlySeas/Deadlyseas.cs
if (typeof Include === "function") Include("CoreStory.js");

var Deadlyseas = globalThis.Deadlyseas = class Deadlyseas {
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
    if (Core.isCompletedBefore(10866)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Isthmian Eel", "Isthmian Guard", "Isthmian Leviathan", "Mermaid Hunter", "PunkStream Crew"];
    this.Story.KillQuest(10857, "deadlyseas", UseableMonsters[4]);
    this.Story.KillQuest(10858, "deadlyseas", UseableMonsters[3]);
    this.Story.KillQuest(10859, "deadlyseas", [UseableMonsters[4], UseableMonsters[3]]);
    this.Story.MapItemQuest(10860, "deadlyseas", [16189, 16190, 16191]);
    if (!this.Story.QuestProgression(10861)) {
      Core.EnsureAccept(10861);
      Core.GetMapItem(16192, 1, "deadlyseas");
      Core.HuntMonster("deadlyseas", "Isthmian Eel", "Eel Skin", 12);
      Core.EnsureComplete(10861);
    }
    if (!this.Story.QuestProgression(10862)) {
      Core.EnsureAccept(10862);
      Core.Join("deadlyseas");
      Bot.Map.Jump("r6", "Left", false);
      Bot.Wait.ForCellChange("r6");
      Core.Sleep();
      Core.GetMapItem(16193, 1, "deadlyseas");
      Core.EnsureComplete(10862);
    }
    this.Story.KillQuest(10863, "deadlyseas", UseableMonsters[0]);
    this.Story.MapItemQuest(10864, "deadlyseas", [16195, 16196]);
    this.Story.KillQuest(10865, "deadlyseas", UseableMonsters[1]);
    this.Story.KillQuest(10866, "deadlyseas", UseableMonsters[2]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Deadlyseas();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
