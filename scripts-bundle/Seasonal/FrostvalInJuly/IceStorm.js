// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FrostvalInJuly/IceStorm.cs
if (typeof Include === "function") Include("CoreStory.js");

var IceStorm = globalThis.IceStorm = class IceStorm {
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
    if ((Core.isCompletedBefore(8176) || !Core.isSeasonalMapActive("icestorm"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6423, "icestorm", [5925, 5926, 5927]);
    if (!this.Story.QuestProgression(6424)) {
      Core.EnsureAccept(6424);
      Core.GetMapItem(5928, 1, "lair");
      Core.HuntMonster("lair", "Wyvern", "Wyvern Defeated", 6);
      Core.EnsureComplete(6424);
    }
    if (!this.Story.QuestProgression(6425)) {
      Core.EnsureAccept(6425);
      Core.HuntMonster("icestorm", "Earth Dragonling", "Gift Discovered", 1);
      Core.HuntMonster("icestorm", "Earth Dragonling", "Dragonling Inspired", 8);
      Core.EnsureComplete(6425);
    }
    this.Story.MapItemQuest(6426, "icestorm", 5929);
    this.Story.MapItemQuest(6426, "icestorm", 5930, 6);
    this.Story.KillQuest(6427, "icestorm", "Dragon Hunter");
    if (!this.Story.QuestProgression(6428)) {
      Core.EnsureAccept(6428);
      Core.HuntMonster("icestorm", "Fire Dragonling", "Fire Dragonling Evacuated", 4);
      Core.HuntMonster("icestorm", "Wind Dragonling", "Wind Dragonling Evacuated", 4);
      Core.HuntMonster("icestorm", "Water Dragonling", "Water Dragonling Evacuated", 4);
      Core.HuntMonster("icestorm", "Earth Dragonling", "Earth Dragonling Evacuated", 4);
      Core.EnsureComplete(6428);
    }
    this.Story.KillQuest(6429, "icestorm", "Duncan");
    this.Story.MapItemQuest(6430, "icestorm", 5931, 4);
    this.Story.KillQuest(8173, "brightlights", "Chaos Gemrald");
    if (!this.Story.QuestProgression(8174)) {
      Core.EnsureAccept(8174);
      Core.HuntMonster("brightlights", "Water Goblin", "Fuse", 5);
      Core.HuntMonster("brightlights", "Fire Imp", "Saltpeter", 5);
      Core.EnsureComplete(8174);
    }
    if (!this.Story.QuestProgression(8175)) {
      Core.EnsureAccept(8175);
      Core.HuntMonster("kingcoal", "Frost King", "Gold Powder", 2);
      Core.HuntMonster("blindingsnow", "Nythera", "Indigo Powder", 5);
      Core.HuntMonster("northlandlight", "Santy Claws", "Red Powder", 5);
      Core.HuntMonster("brightlights", "Water Draconian", "Blue Powder", 15);
      Core.HuntMonster("brightlights", "HoliDrake", "Silver Powder", 2);
      Core.EnsureComplete(8175);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new IceStorm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
