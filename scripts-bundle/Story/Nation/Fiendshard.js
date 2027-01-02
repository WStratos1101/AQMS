// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/Fiendshard.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/Originul.js");

var Fiendshard_Story = globalThis.Fiendshard_Story = class Fiendshard_Story {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Originul() { return __singleton("Originul_Story"); }
  set Originul(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Fiendshard_QuestlineP1();
    Core.SetOptions(false);
  }
  Fiendshard_QuestlineP1() {
    this.Originul.Originul_Questline();
    this.Story.PreLoad(this);
    Core.Logger("Making sure portal quest is done.. appearntly its required...? (though not stated?)");
    Core.Join("tercessuinotlim");
    if (!this.Story.QuestProgression(7892)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7892);
      Core.KillMonster("Fiendshard", "r2", "Left", "Rogue Fiend", "Rogue Fiends Defeated", 4);
      this.Story.MapItemQuest(7892, "Fiendshard", 7983);
    }
    if (!this.Story.QuestProgression(7893)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7893);
      Core.KillMonster("Fiendshard", "r2", "Left", "Rogue Fiend", "Fiends Interrogated", 3);
      Core.EnsureComplete(7893);
    }
    if (!this.Story.QuestProgression(7894)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7894);
      Core.KillMonster("Fiendshard", "r2", "Left", "Rogue Fiend", "Key Fragments Located", 4);
      Core.EnsureComplete(7894);
    }
    if (!this.Story.QuestProgression(7895)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7895);
      Core.KillMonster("fiendshard", "r2", "Left", "Rogue Fiend", "Rogue Fiend Defeated", 5);
      Core.KillMonster("fiendshard", "r5", "Left", "Paladin Fiend", "Paladin Fiend Defeated", 5);
      Core.HuntMonster("fiendshard", "Void Knight", "Void Knight Defeated", 3);
      this.Story.MapItemQuest(7895, "Fiendshard", 7984);
    }
    this.Story.KillQuest(7896, "Fiendshard", "Paladin Fiend");
    if (!this.Story.QuestProgression(7897)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(7897)) {
        Core.EnsureAccept(7897);
        Core.HuntMonster("fiendshard", "Dirtlicker", "Dirtlicker Defeated", 1);
        Core.HuntMonster("fiendshard", "Fiend Shard", "Dirtlicker\u0027s Fiend Shard Shattered", 5);
        Core.EnsureComplete(7897);
      }
      Core.Jump("Enter", "Spawn");
    }
    if (!this.Story.QuestProgression(7898)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(7898);
      Core.KillMonster("fiendshard", "r9", "Left", "Paladin Fiend", "Fiends Fended Off", 15);
      Core.KillMonster("fiendshard", "r9", "Left", 15, 59059, 1);
      Core.Jump("Enter", "Spawn");
      Core.EnsureComplete(7898);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Fiendshard_Story();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
