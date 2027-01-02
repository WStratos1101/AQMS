// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/heartsdaygrave.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var HeartsDayGrave = globalThis.HeartsDayGrave = class HeartsDayGrave {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoStory();
    Core.SetOptions(false);
  }
  DoStory() {
    if (Core.isCompletedBefore(10601)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Heartbroken Zombie", "Hearty Gift", "Dark Love Knight", "Vaioh\u0027s Warriors", "Illusionist Zio", "Warlord Vaioh"];
    if (!this.Story.QuestProgression(10592)) {
      Core.HuntMonsterQuest(10592, ["heartsdaygrave", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10593)) {
      Core.HuntMonsterQuest(10593, ["heartsdaygrave", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10594)) {
      Core.HuntMonsterQuest(10594, ["heartsdaygrave", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10595)) {
      Core.HuntMonsterQuest(10595, ["heartsdaygrave", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10596)) {
      Core.HuntMonsterQuest(10596, ["heartsdaygrave", UseableMonsters[0], ClassType.Farm], ["heartsdaygrave", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10597)) {
      this.Story.MapItemQuest(10597, "heartsdaygrave", 15490);
      this.Story.MapItemQuest(10597, "heartsdaygrave", 15491);
    }
    if (!this.Story.QuestProgression(10598)) {
      Core.HuntMonsterQuest(10598, ["heartsdaygrave", UseableMonsters[2], ClassType.Farm], ["heartsdaygrave", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10599)) {
      this.Story.MapItemQuest(10599, "heartsdaygrave", 15492, 7);
    }
    if (!this.Story.QuestProgression(10600)) {
      Core.HuntMonsterQuest(10600, ["heartsdaygrave", UseableMonsters[4], ClassType.Boss]);
    }
    if (!this.Story.QuestProgression(10601)) {
      Core.HuntMonsterQuest(10601, ["heartsdaygrave", UseableMonsters[5], ClassType.Boss]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HeartsDayGrave();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
