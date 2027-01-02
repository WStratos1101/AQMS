// Transpiled by AQMS Roslyn AST Transpiler from Story/WatchTower.cs
if (typeof Include === "function") Include("CoreStory.js");

var WatchTower = globalThis.WatchTower = class WatchTower {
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
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2602)) {
      Core.EnsureAccept(2602);
      Core.GetMapItem(1605, 6, "watchtower");
      Core.HuntMonster("watchtower", "Chaorrupted Wolf", "Chaos Wolf Slain", 3);
      Core.HuntMonster("watchtower", "Chaotic Gorillaphant", "Gorillaphant Slain", 3);
      Core.EnsureComplete(2602);
    }
    if (!this.Story.QuestProgression(2603)) {
      Core.EnsureAccept(2603);
      Core.HuntMonster("watchtower", "Chaos Spider", "Vermin Cleared", 5);
      Core.HuntMonster("watchtower", "StorageBox", "Tattered Page 1", 1);
      Core.EnsureComplete(2603);
    }
    if (!this.Story.QuestProgression(2604)) {
      Core.EnsureAccept(2604);
      Core.GetMapItem(1606, 1, "watchtower");
      Core.HuntMonster("watchtower", "Chaorrupted Knight", "Intruder Removed", 6);
      Core.EnsureComplete(2604);
    }
    this.Story.KillQuest(2605, "watchtower", "Chaorrupted Prisoner");
    if (!this.Story.QuestProgression(2606)) {
      Core.EnsureAccept(2606);
      Core.GetMapItems([[1607, 1], [1608, 1]], "watchtower");
      Core.HuntMonster("watchtower", "Chaos Gorillaphant", "Secret Guardian Defeated", 1);
      Core.EnsureComplete(2606);
    }
    if (!this.Story.QuestProgression(2607)) {
      Core.EnsureAccept(2607);
      Core.GetMapItem(1609, 4, "watchtower");
      Core.HuntMonster("watchtower", "Chaos Sp-eye", "Sp-Eye Blinded", 13);
      Core.EnsureComplete(2607);
    }
    this.Story.KillQuest(2608, "watchtower", "Chaorrupted Knight");
    if (!this.Story.QuestProgression(2609)) {
      Core.EnsureAccept(2609);
      Core.GetMapItem(1610, 1, "watchtower");
      Core.HuntMonster("watchtower", "Chaorrupted Good Soldier", "Chaorrupted Blood", 1);
      Core.EnsureComplete(2609);
    }
    this.Story.KillQuest(2610, "watchtower", "Chaos Knight");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WatchTower();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
