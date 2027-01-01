// Transpiled by AQMS Roslyn AST Transpiler from Story/DracoCon.cs
if (typeof Include === "function") Include("CoreStory.js");

var DracoCon = globalThis.DracoCon = class DracoCon {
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
    if (Core.isCompletedBefore(5372)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(5357)) {
      Core.EnsureAccept(5357);
      Core.HuntMonster("dracocon", "Zombie Tog", "Zombie Tog Slain", 7);
      Core.HuntMonster("dracocon", "Zombie Dravir", "Zombie Dravir Slain", 6);
      Core.EnsureComplete(5357);
    }
    this.Story.KillQuest(5358, "dracocon", "Zombie Dravir");
    if (!this.Story.QuestProgression(5359)) {
      Core.EnsureAccept(5359);
      Core.HuntMonster("dracocon", "Red Spirit", "Angry Spirit", 5);
      Core.HuntMonster("dracocon", "Angry Wisp", "Kill O\u0027 Whisp", 5);
      Core.EnsureComplete(5359);
    }
    if (!this.Story.QuestProgression(5360)) {
      Core.EnsureAccept(5360);
      Core.HuntMonster("dracocon", "Undead Soldier", "Undead Soldier Slain", 5);
      Core.HuntMonster("dracocon", "Zombie Warrior", "Zombie Warrior Slain", 5);
      Core.EnsureComplete(5360);
    }
    if (!this.Story.QuestProgression(5361)) {
      Core.EnsureAccept(5361);
      Core.GetMapItem(4723, 5, "dracocon");
      Core.HuntMonster("dracocon", "Villager", "Villager Convinced", 10);
      Core.EnsureComplete(5361);
    }
    this.Story.MapItemQuest(5362, "dracocon", 4724, 13);
    this.Story.KillQuest(5363, "dracocon", "Zombie Warrior");
    if (!this.Story.QuestProgression(5364)) {
      Core.EnsureAccept(5364);
      Core.GetMapItem(4725, 5, "dracocon");
      Core.HuntMonster("dracocon", "Battle Gem", "Battle Gems", 10);
      Core.EnsureComplete(5364);
    }
    this.Story.KillQuest(5365, "dracocon", "Dragon Training Dummy");
    this.Story.KillQuest(5366, "dracocon", "Angry Wisp");
    this.Story.KillQuest(5367, "dracocon", "Zombie Tog");
    if (!this.Story.QuestProgression(5368)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(5368, "dracocon", "Strong Drag");
      Core.EquipClass(ClassType.Farm);
    }
    this.Story.MapItemQuest(5369, "dracocon", 4726);
    this.Story.MapItemQuest(5370, "dracocon", 4727, 4);
    this.Story.MapItemQuest(5371, "dracocon", 4728, 6);
    if (!this.Story.QuestProgression(5372)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(5372)) {
        Core.EnsureAccept(5372);
        Core.HuntMonster("dracocon", "Drummer", "Drummer Defeated", 1);
        Core.HuntMonster("dracocon", "Guitarist", "Guitarist Defeated", 1);
        Core.HuntMonster("dracocon", "Keyboardist", "Keyboard Player Defeated", 1);
        Core.HuntMonster("dracocon", "Singer", "Singer Defeated", 1);
        Core.EnsureComplete(5372);
      }
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DracoCon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
