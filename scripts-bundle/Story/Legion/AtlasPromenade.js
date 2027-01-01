// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/AtlasPromenade.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");

var AtlasPromenade = globalThis.AtlasPromenade = class AtlasPromenade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get SCW() { return __singleton("SevenCircles"); }
  set SCW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10113)) {
      return;
    }
    this.SCW.Circles();
    this.SCW.CirclesWar();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Twisted Warrior", "Lethe Wraith", "Atlas Knight", "Atlas Light Magus", "Wrath Guard", "Usurper Lord Slaine"];
    if (!this.Story.QuestProgression(10105)) {
      Core.HuntMonsterQuest(10105, ["atlaspromenade", UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10106, "atlaspromenade", 14204);
    if (!this.Story.QuestProgression(10107)) {
      Core.HuntMonsterQuest(10107, ["atlaspromenade", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10108, "atlaspromenade", 14205);
    if (!this.Story.QuestProgression(10109)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(10109)) {
        Core.EnsureAccept(10109);
        Core.GetMapItem(14206, 1, "atlaspromenade");
        Core.HuntMonster("atlaspromenade", "Atlas Knight", "Knight\u0027s Soul Residue", 9);
        Core.EnsureComplete(10109);
      }
    }
    if (!this.Story.QuestProgression(10110)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(10110)) {
        Core.EnsureAccept(10110);
        Core.GetMapItem(14207, 1, "atlaspromenade");
        Core.HuntMonster("atlaspromenade", "Atlas Light Magus", "Mage\u0027s Soul Residue", 9);
        Core.EnsureComplete(10110);
      }
    }
    if (!this.Story.QuestProgression(10111)) {
      Core.EnsureAccept(10111);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("atlaspromenade", "Atlas Light Magus", "Mage\u0027s Tally", 6);
      Core.HuntMonster("atlaspromenade", "Atlas Knight", "Knight\u0027s Tally", 6);
      Core.EnsureComplete(10111);
    }
    this.Story.MapItemQuest(10114, "atlaspromenade", 14208);
    if (!this.Story.QuestProgression(10112)) {
      Core.HuntMonsterQuest(10112, ["atlaspromenade", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10113)) {
      Core.HuntMonsterQuest(10113, ["atlaspromenade", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AtlasPromenade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
