// Transpiled by AQMS Roslyn AST Transpiler from Story/DoomVaultB.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DoomVault.js");

var DoomVaultB = globalThis.DoomVaultB = class DoomVaultB {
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
  get DoomVaultA() { return __singleton("DoomVaultA"); }
  set DoomVaultA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    this.DoomVaultA.StoryLine();
    if (Core.isCompletedBefore(3004)) {
      return;
    }
    this.Story.PreLoad(this);
    (Core.AcceptandCompleteTries = 1);
    this.Story.KillQuest(2972, "doomvaultb", "Grimmer Soldier");
    this.Story.KillQuest(2973, "doomvaultb", "Grimmer Fighter");
    this.Story.KillQuest(2975, "doomvaultb", "Grimmer Lich");
    this.Story.KillQuest(2976, "doomvaultb", "Weeping Spyball");
    this.Story.KillQuest(2977, "doomvaultb", "Grimmer Ectomancer");
    this.Story.KillQuest(2978, "doomvaultb", "Grimmer Shelleton");
    this.Story.KillQuest(2979, "doomvaultb", "Grimmer Fighter");
    this.Story.KillQuest(2980, "doomvaultb", "Grimmer Fire Mage");
    this.Story.KillQuest(2984, "doomvaultb", "Grimmer Lich");
    this.Story.KillQuest(2985, "doomvaultb", "Weeping Spyball");
    this.Story.KillQuest(2986, "doomvaultb", "Grimmer Fighter");
    this.Story.KillQuest(2987, "doomvaultb", "Grimmer Lich");
    this.Story.KillQuest(2988, "doomvaultb", "Grimmer Fighter");
    this.Story.KillQuest(2989, "doomvaultb", "Weeping Spyball");
    this.Story.ChainQuest(2990);
    this.Story.KillQuest(2991, "doomvaultb", "Grimmer Shelleton");
    this.Story.KillQuest(2992, "doomvaultb", "Grimmer Soldier");
    this.Story.KillQuest(2993, "doomvaultb", "Grimmer Lich");
    this.Story.KillQuest(2994, "doomvaultb", "Grimmer Lich");
    this.Story.ChainQuest(2995);
    this.Story.KillQuest(2996, "doomvaultb", "Grimmer Fire Mage");
    this.Story.KillQuest(2997, "doomvaultb", "Grimmer Fighter");
    this.Story.KillQuest(2998, "doomvaultb", "Grimmer Ectomancer");
    this.Story.KillQuest(2999, "doomvaultb", "Grimmer Soldier");
    this.Story.ChainQuest(3000);
    if (!this.Story.QuestProgression(3004)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(3004);
      Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Raxgore Slain", false);
      Core.EnsureComplete(3004);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomVaultB();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
