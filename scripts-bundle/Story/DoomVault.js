// Transpiled by AQMS Roslyn AST Transpiler from Story/DoomVault.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DoomVaultA = globalThis.DoomVaultA = class DoomVaultA {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(3008)) {
      return;
    }
    this.Story.PreLoad(this);
    (Core.AcceptandCompleteTries = 1);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(2952)) {
      Core.EnsureAccept(2952);
      Core.HuntMonsterMapID("doomvault", 1, "Soldier Slain", 5);
      Core.EnsureComplete(2952);
    }
    if (!this.Story.QuestProgression(2953)) {
      Core.EnsureAccept(2953);
      Core.HuntMonsterMapID("doomvault", 4, "Fighter Slain", 6);
      Core.EnsureComplete(2953);
    }
    if (!this.Story.QuestProgression(2954)) {
      Core.EnsureAccept(2954);
      Core.HuntMonsterMapID("doomvault", 6, "Mage Slain", 10);
      Core.EnsureComplete(2954);
    }
    if (!this.Story.QuestProgression(2955)) {
      Core.CutSceneFixer("doomvault", "r8", "initRoom");
      Core.EnsureAccept(2955);
      Core.HuntMonsterMapID("doomvault", 13, "Shelleton Slain", 8);
      Core.EnsureComplete(2955);
    }
    if (!this.Story.QuestProgression(2965)) {
      Core.CutSceneFixer("doomvault", "r10", "initRoom");
      Core.EnsureAccept(2965);
      Core.HuntMonsterMapID("doomvault", 18, "Spyball Slain", 6);
      Core.EnsureComplete(2965);
    }
    if (!this.Story.QuestProgression(2966)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(2966);
      Core.KillMonster("doomvault", "r14", "Left", "*", "Hand of the Princess");
      Core.EnsureComplete(2966);
      Core.EquipClass(ClassType.Farm);
    }
    if (!this.Story.QuestProgression(2967)) {
      Core.EnsureAccept(2967);
      Core.HuntMonsterMapID("doomvault", 22, "Ectomancer Slain", 10);
      Core.EnsureComplete(2967);
    }
    if (!this.Story.QuestProgression(2968)) {
      Core.EnsureAccept(2968);
      Core.HuntMonsterMapID("doomvault", 25, "Stone Key");
      Core.EnsureComplete(2968);
    }
    if (!this.Story.QuestProgression(2969)) {
      Core.EnsureAccept(2969);
      Core.HuntMonsterMapID("doomvault", 30, "Grim Soul", 50);
      Core.EnsureComplete(2969);
    }
    if (!this.Story.QuestProgression(2970)) {
      Core.EnsureAccept(2970);
      Core.HuntMonsterMapID("doomvault", 34, "Princess Key");
      Core.EnsureComplete(2970);
    }
    if (!this.Story.QuestProgression(2971)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(2971);
      Core.CutSceneFixer("doomvault", "r24", "initRoom");
      Core.HuntMonsterMapID("doomvault", 37, "Angler Slain");
      Core.EnsureComplete(2971);
      Core.EquipClass(ClassType.Farm);
    }
    if (!this.Story.QuestProgression(2974)) {
      Core.EnsureAccept(2974);
      Core.HuntMonsterMapID("doomvault", 38, "Mage Slain", 5);
      Core.EnsureComplete(2974);
    }
    if (!this.Story.QuestProgression(2981)) {
      Core.EnsureAccept(2981);
      Core.HuntMonsterMapID("doomvault", 45, "Lich Slain", 3);
      Core.EnsureComplete(2981);
    }
    if (!this.Story.QuestProgression(2982)) {
      Core.EnsureAccept(2982);
      Core.HuntMonsterMapID("doomvault", 48, "Fighter Slain", 7);
      Core.EnsureComplete(2982);
    }
    if (!this.Story.QuestProgression(2983)) {
      Core.EnsureAccept(2983);
      Core.HuntMonsterMapID("doomvault", 51, "Ectomancer Slain", 3);
      Core.EnsureComplete(2983);
    }
    if (!this.Story.QuestProgression(3006)) {
      Core.EnsureAccept(3006);
      Core.HuntMonsterMapID("doomvault", 54, "Shelleton Slain", 3);
      Core.EnsureComplete(3006);
    }
    if (!this.Story.QuestProgression(3007)) {
      Core.EnsureAccept(3007);
      Core.HuntMonsterMapID("doomvault", 58, "Raxgore\u0027s Key");
      Core.EnsureComplete(3007);
    }
    if (!this.Story.QuestProgression(3008)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(3008);
      Core.CutSceneFixer("doomvault", "r36", "initRoom");
      Core.HuntMonsterMapID("doomvault", 60, "King Slayer");
      Core.EnsureComplete(3008);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomVaultA();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
