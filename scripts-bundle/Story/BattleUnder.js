// Transpiled by AQMS Roslyn AST Transpiler from Story/BattleUnder.cs
if (typeof Include === "function") Include("CoreStory.js");

var BattleUnder = globalThis.BattleUnder = class BattleUnder {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BattleUnderAll();
    Core.SetOptions(false);
  }
  BattleUnderAll() {
    this.BattleUnderA();
    this.BattleUnderB();
    this.BattleUnderC();
    this.BattleUnderD();
    this.BattleUnderE();
  }
  BattleUnderA() {
    if (Core.isCompletedBefore(377)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(374, "battleundera", "Skeletal Warrior");
    if (!this.Story.QuestProgression(375)) {
      Core.EnsureAccept(375);
      Core.HuntMonster("battleundera", "Skeletal Warrior", "Skeletal Claymore", 6);
      Core.HuntMonster("battleundera", "Skeletal Warrior", "Bony Chestplate", 3);
      Core.EnsureComplete(375);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(376, "battleundera", "Bone Terror");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(377, "battleundera", "Skeletal Warrior");
  }
  BattleUnderB() {
    if (Core.isCompletedBefore(935)) {
      return;
    }
    this.Story.PreLoad(this);
    this.BattleUnderA();
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(689, "battleunderb", "Skeleton Warrior");
    this.Story.KillQuest(690, "battleunderb", "Skeleton Warrior");
    this.Story.KillQuest(691, "battleunderb", "Skeleton Warrior");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(692, "battleunderb", "Undead Champion", false);
    this.Story.MapItemQuest(935, "battleunderb", 253);
  }
  BattleUnderC() {
    if (Core.isCompletedBefore(939)) {
      return;
    }
    this.Story.PreLoad(this);
    this.BattleUnderB();
    this.Story.KillQuest(936, "battleunderc", "Blue Crystalized Undead");
    this.Story.KillQuest(937, "battleunderc", "Blue Crystalized Undead");
    this.Story.KillQuest(938, "battleunderc", "Crystalized Jellyfish");
    if (!this.Story.QuestProgression(939)) {
      Core.EnsureAccept(939);
      Core.HuntMonster("battleundera", "Bone Terror", "Bone Terror Soul");
      Core.HuntMonster("battleunderb", "Undead Champion", "Undead Champion Soul");
      Core.HuntMonster("battleunderc", "Crystalized Jellyfish", "Jellyfish Soul");
      Core.EnsureComplete(939);
    }
  }
  BattleUnderD() {
    if ((!Core.IsMember || Core.isCompletedBefore(2215))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Battle Pickaxe");
    this.BattleUnderC();
    if (!this.Story.QuestProgression(2211)) {
      Core.EnsureAccept(2211);
      Core.KillMonster("battleunderd", "Enter", "Spawn", "Shivering Bones", "Shivering Bone", 10);
      Core.EnsureComplete(2211);
    }
    if (!this.Story.QuestProgression(2212)) {
      Core.EnsureAccept(2212);
      Core.KillMonster("battleunderd", "r2", "Left", "Icy Banshee", "Banshee Slain", 7);
      this.Story.MapItemQuest(2212, "battleunderd", 1286, 8);
    }
    if (!this.Story.QuestProgression(2213)) {
      Core.EnsureAccept(2213);
      Core.KillMonster("battleunderd", "r5", "Left", "Skeletal Warrior", "Icy Pickaxe Found");
      Core.EnsureComplete(2213);
    }
    if (!this.Story.QuestProgression(2214)) {
      Core.EnsureAccept(2214);
      Core.KillMonster("battleunderd", "r5", "Left", "Glacial Horror", "Glacial Horror Slain");
      Core.GetMapItem(1287, 4, "battleunderd");
      Core.EnsureComplete(2214);
    }
    this.Story.MapItemQuest(2215, "battleunderd", 1288);
  }
  BattleUnderE() {
    if (Core.isCompletedBefore(5928)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5927)) {
      Core.EnsureAccept(5927);
      Core.GetMapItem(5362, 1, "battleundere");
      Core.HuntMonster("battleundere", "Lava Guard", "Cavern Info", 1);
      Core.EnsureComplete(5927);
    }
    this.Story.KillQuest(5928, "battleundere", "Hot Mama");
  }
  Understone() {
    if (Core.CheckInventory("Understone")) {
      return;
    }
    Core.AddDrop("Understone");
    Core.EnsureAccept(7289);
    Bot.Quests.UpdateQuest(935);
    Core.KillMonster("battleunderc", "Enter", "Spawn", "*", "Fluorite Shard", 10);
    Core.EnsureComplete(7289);
    Bot.Wait.ForPickup("Understone");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BattleUnder();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
