// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/CastleParty.cs
if (typeof Include === "function") Include("CoreStory.js");

var CastleParty = globalThis.CastleParty = class CastleParty {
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
    if (Core.isCompletedBefore(10437)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Lost Giftbox", "Treasure Chest", "Nulgath\u0027s Gift", "Kathool\u0027s Gift", "Legion Partycrasher", "Noxus\u0027 Gift", "Sally\u0027s Gift", "Drakath\u0027s Gift"];
    if (!this.Story.QuestProgression(10429)) {
      Core.HuntMonsterQuest(10429, ["castleparty", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10430)) {
      Core.HuntMonsterQuest(10430, ["castleparty", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10431)) {
      Core.EnsureAccept(10431);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("castleparty", "Lost Giftbox", "Maya\u0027s Giftboxes");
      Core.HuntMonster("castleparty", "Treasure Chest", "Muusa\u0027s Treasures");
      Core.EnsureComplete(10431);
    }
    if (!this.Story.QuestProgression(10432)) {
      Core.HuntMonsterQuest(10432, ["castleparty", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10433)) {
      Core.HuntMonsterQuest(10433, ["castleparty", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10434)) {
      Core.HuntMonsterQuest(10434, ["castleparty", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10435)) {
      Core.HuntMonsterQuest(10435, ["castleparty", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10436)) {
      Core.HuntMonsterQuest(10436, ["castleparty", UseableMonsters[6], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10437)) {
      Core.HuntMonsterQuest(10437, ["castleparty", UseableMonsters[7], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CastleParty();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
