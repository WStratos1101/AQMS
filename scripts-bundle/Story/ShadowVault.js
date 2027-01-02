// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowVault.cs
if (typeof Include === "function") Include("CoreStory.js");

var ShadowVault = globalThis.ShadowVault = class ShadowVault {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(6794)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6781, "ShadowVault", 6310);
    this.Story.KillQuest(6782, "ShadowVault", "Fallen Adventurer");
    if (!this.Story.QuestProgression(6783)) {
      Core.EnsureAccept(6783);
      Core.HuntMonster("shadowvault", "Shadowscythe Minion", "Aliens \u0022Talked\u0022 With", 8);
      Core.HuntMonster("shadowvault", "Fallen Adventurer", "A Clue", 1);
      Core.EnsureComplete(6783);
    }
    if (!this.Story.QuestProgression(6784)) {
      Core.EnsureAccept(6784);
      Core.GetMapItem(6311, 1, "ShadowVault");
      Core.KillMonster("shadowvault", "r3a", "Left", "Shadowscythe Guard", "Shadowscythe Guard Slain");
      this.Story.KillQuest(6784, "ShadowVault", "Shadowscythe Guard");
      Core.EnsureComplete(6784);
    }
    this.Story.MapItemQuest(6787, "ShadowVault", 6312);
    if (!this.Story.QuestProgression(6788)) {
      Core.EnsureAccept(6788);
      Core.GetMapItem(6313, 1, "ShadowVault");
      Core.HuntMonster("shadowvault", "Spiderscythe", "Spider Smashed", 5);
      Core.HuntMonster("shadowvault", "Shadowscythe Minion", "Minion Gored", 5);
      Core.EnsureComplete(6788);
    }
    if (!this.Story.QuestProgression(6789)) {
      Core.EnsureAccept(6789);
      Core.HuntMonster("shadowvault", "Fallen Adventurer", "Random Bones", 7);
      Core.HuntMonster("shadowvault", "Spiderscythe", "Webbing", 5);
      Core.HuntMonster("shadowvault", "Shadowscythe Minion", "Super Hard Claw", 1);
      Core.EnsureComplete(6789);
    }
    if (!this.Story.QuestProgression(6790)) {
      Core.EnsureAccept(6790);
      Core.GetMapItem(6314, 1, "ShadowVault");
      Core.HuntMonster("shadowvault", "Shadowstryke", "Stryke Squashed", 6);
      Core.EnsureComplete(6790);
    }
    if (!this.Story.QuestProgression(6791)) {
      Core.EnsureAccept(6791);
      Core.GetMapItem(6315, 5, "ShadowVault");
      Core.HuntMonster("shadowvault", "Darkness", "Dark Magic", 8);
      Core.EnsureComplete(6791);
    }
    this.Story.MapItemQuest(6792, "ShadowVault", 6316);
    this.Story.KillQuest(6793, "ShadowVault", "Ancient Doomknight");
    if (!this.Story.QuestProgression(6794)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(6794);
      Core.HuntMonsterMapID("ShadowVault", 22, "Guard Slain", 100);
      Core.EnsureComplete(6794);
      Core.JumpWait();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowVault();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
