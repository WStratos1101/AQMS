// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/TunnelOfLove.cs
if (typeof Include === "function") Include("CoreStory.js");

var TunnelOfLove = globalThis.TunnelOfLove = class TunnelOfLove {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(10071) || !Core.isSeasonalMapActive("tunneloflove"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Rosey Moth", "Love Knight", "Galanoth", "Mourner", "Oubliette"];
    if (!this.Story.QuestProgression(10062)) {
      Core.HuntMonsterQuest(10062, ["tunneloflove", UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10063, "tunneloflove", [14138, 14139]);
    if (!this.Story.QuestProgression(10064)) {
      Core.HuntMonsterQuest(10064, ["tunneloflove", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10065, "tunneloflove", 14140);
    if (!this.Story.QuestProgression(10066)) {
      Core.HuntMonsterQuest(10066, ["tunneloflove", UseableMonsters[2], ClassType.Solo]);
    }
    this.Story.MapItemQuest(10067, "tunneloflove", 14141);
    if (!this.Story.QuestProgression(10068)) {
      Core.HuntMonsterQuest(10068, ["tunneloflove", UseableMonsters[3], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10069, "tunneloflove", [14142, 14143]);
    if (!this.Story.QuestProgression(10070)) {
      Core.HuntMonsterQuest(10070, ["tunneloflove", UseableMonsters[0], ClassType.Farm], ["tunneloflove", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10071)) {
      Core.HuntMonsterQuest(10071, ["tunneloflove", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TunnelOfLove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
