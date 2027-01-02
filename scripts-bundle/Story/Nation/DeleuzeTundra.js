// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/DeleuzeTundra.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");

var DeleuzeTundraStory = globalThis.DeleuzeTundraStory = class DeleuzeTundraStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get VC() { return __singleton("VoidChasm"); }
  set VC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DeleuzeTundra();
    Core.SetOptions(false);
  }
  DeleuzeTundra() {
    if (Core.isCompletedBefore(10031)) {
      return;
    }
    this.VC.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Empty Creature", "Nation Outrider", "Oblivion Magus", "Oblivion\u0027s Herald", "Blighted Zubami"];
    if (!this.Story.QuestProgression(10023)) {
      Core.HuntMonsterQuest(10023, ["deleuzetundra", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10024)) {
      Core.HuntMonsterQuest(10024, ["deleuzetundra", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10025)) {
      Core.EnsureAccept(10025);
      this.Story.MapItemQuest(10025, "deleuzetundra", 14048, 5);
      this.Story.MapItemQuest(10025, "deleuzetundra", 14049);
    }
    if (!this.Story.QuestProgression(10026)) {
      Core.HuntMonsterQuest(10026, ["deleuzetundra", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10027)) {
      this.Story.MapItemQuest(10027, "deleuzetundra", [14050, 14051]);
    }
    if (!this.Story.QuestProgression(10028)) {
      if (!this.Story.QuestProgression(10028)) {
        Core.EnsureAccept(10028);
        Core.GetMapItem(14052, 1, "deleuzetundra");
        Core.HuntMonster("deleuzetundra", "Empty Creature", "Void Heart", 3);
        Core.EnsureComplete(10028);
      }
    }
    if (!this.Story.QuestProgression(10029)) {
      if (!this.Story.QuestProgression(10029)) {
        Core.EnsureAccept(10029);
        Core.GetMapItem(14053, 5, "deleuzetundra");
        Core.HuntMonster("deleuzetundra", "Nation Outrider", "Blunt Blade", 15);
        Core.EnsureComplete(10029);
      }
    }
    if (!this.Story.QuestProgression(10030)) {
      if (!this.Story.QuestProgression(10030)) {
        Core.EnsureAccept(10030);
        Core.GetMapItem(14054, 1, "deleuzetundra");
        Core.HuntMonster("deleuzetundra", "Oblivion Magus", "Obliteration Rune", 15);
        Core.EnsureComplete(10030);
      }
    }
    if (!this.Story.QuestProgression(10031)) {
      Core.HuntMonsterQuest(10031, ["deleuzetundra", UseableMonsters[3], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeleuzeTundraStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
