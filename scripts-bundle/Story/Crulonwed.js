// Transpiled by AQMS Roslyn AST Transpiler from Story/Crulonwed.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var Crulonwedding = globalThis.Crulonwedding = class Crulonwedding {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine(TestMode = false) {
    if (Core.isCompletedBefore(9850)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["King Almoravid", "Jaan al Nair", "Silver Elemental"];
    if (!this.Story.QuestProgression(9848)) {
      Core.HuntMonsterQuest(9848, ["djinnguard", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9849)) {
      Core.HuntMonsterQuest(9849, ["towerofmirrors", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9850)) {
      Core.HuntMonsterQuest(9850, ["crulonwed", UseableMonsters[0], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Crulonwedding();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
