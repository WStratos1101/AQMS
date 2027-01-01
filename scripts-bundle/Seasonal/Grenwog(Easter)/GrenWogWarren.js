// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/GrenWogWarren.cs
if (typeof Include === "function") Include("CoreStory.js");

var GrenWogWarren = globalThis.GrenWogWarren = class GrenWogWarren {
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
    if (Core.isCompletedBefore(10152)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Grenwog", "Sugar Grenwog", "Draconic Grenwog", "Jurassic Grenwog", "Elixir Grenwog", "Alpha Cabdury"];
    if (!this.Story.QuestProgression(10148)) {
      Core.HuntMonsterQuest(10148, ["grenwogwarren", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10149)) {
      Core.HuntMonsterQuest(10149, ["grenwogwarren", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10150)) {
      Core.HuntMonsterQuest(10150, ["grenwogwarren", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10151)) {
      Core.HuntMonsterQuest(10151, ["grenwogwarren", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10152)) {
      Core.HuntMonsterQuest(10152, ["grenwogwarren", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GrenWogWarren();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
