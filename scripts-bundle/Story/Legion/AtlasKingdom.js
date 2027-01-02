// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/AtlasKingdom.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");

var AtlasKingdom = globalThis.AtlasKingdom = class AtlasKingdom {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get AP() { return __singleton("AtlasPromenade"); }
  set AP(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10125)) {
      return;
    }
    this.AP.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Atlas Knight", "Atlas Light Magus", "Coelho", "Atlas Leo", "Atlas Elite", "Executioner Ladon"];
    if (!this.Story.QuestProgression(10116)) {
      Core.EnsureAccept(10116);
      Core.GetMapItem(14252, 1, "atlaskingdom");
      Core.HuntMonster("atlaskingdom", "Atlas Knight", "Knight\u0027s Head", 9);
      Core.EnsureComplete(10116);
    }
    this.Story.MapItemQuest(10117, "atlaskingdom", [14253, 14254, 14255]);
    if (!this.Story.QuestProgression(10118)) {
      Core.HuntMonsterQuest(10118, ["atlaskingdom", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10119, "atlaskingdom", [14256, 14257]);
    if (!this.Story.QuestProgression(10120)) {
      Core.HuntMonsterQuest(10120, ["atlaskingdom", UseableMonsters[2], ClassType.Solo]);
    }
    this.Story.MapItemQuest(10121, "atlaskingdom", [14258, 14259, 14260]);
    if (!this.Story.QuestProgression(10122)) {
      Core.HuntMonsterQuest(10122, ["atlaskingdom", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10123)) {
      Core.HuntMonsterQuest(10123, ["atlaskingdom", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10124)) {
      Core.EnsureAccept(10124);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("atlaskingdom", "Atlas Leo", "Leo\u0027s Mane", 4);
      Core.HuntMonster("atlaskingdom", "Atlas Elite", "Elite\u0027s Rose", 4);
      Core.EnsureComplete(10124);
    }
    if (!this.Story.QuestProgression(10125)) {
      Core.HuntMonsterQuest(10125, ["atlaskingdom", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AtlasKingdom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
