// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/PirateAlliance.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/PirateHunt.js");

var PirateAlliance = globalThis.PirateAlliance = class PirateAlliance {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get PH() { return __singleton("PirateHuntStory"); }
  set PH(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10409)) {
      return;
    }
    this.PH.PirateHuntSaga();
    this.Story.PreLoad(this);
    let UseableMonsters = ["PunkStream Crew", "Thalassarath Pirate", "S.S. Phantom Pirate", "Captain Wary", "Captain Bloch", "Captain Squalus", "Phantom Jaws"];
    if (!this.Story.QuestProgression(10400)) {
      Core.EnsureAccept(10400);
      Core.GetMapItem(14926, 1, "piratealliance");
      Core.HuntMonster("piratealliance", "PunkStream Crew", "Streaming Device", 12);
      Core.EnsureComplete(10400);
    }
    if (!this.Story.QuestProgression(10401)) {
      Core.HuntMonsterQuest(10401, ["piratealliance", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10402)) {
      Core.HuntMonsterQuest(10402, ["piratealliance", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10403)) {
      Core.HuntMonsterQuest(10403, ["piratealliance", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10404)) {
      Core.HuntMonsterQuest(10404, ["piratealliance", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10406)) {
      Core.HuntMonsterQuest(10406, ["piratealliance", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10405)) {
      Core.HuntMonsterQuest(10405, ["piratealliance", UseableMonsters[2], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10407, "piratealliance", 14927, 5);
    if (!this.Story.QuestProgression(10408)) {
      Core.HuntMonsterQuest(10408, ["piratealliance", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10409)) {
      Core.HuntMonsterQuest(10409, ["piratealliance", UseableMonsters[6], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PirateAlliance();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
