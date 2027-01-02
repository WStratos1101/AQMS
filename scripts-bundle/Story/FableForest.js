// Transpiled by AQMS Roslyn AST Transpiler from Story/FableForest.cs
if (typeof Include === "function") Include("CoreStory.js");

var FableForest = globalThis.FableForest = class FableForest {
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
    if (Core.isCompletedBefore(3313)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3300, "greendragon", "Greenguard Dragon");
    this.Story.MapItemQuest(3301, "fableforest", 2425);
    this.Story.KillQuest(3302, "fableforest", "Fire Elemental");
    this.Story.KillQuest(3304, "fableforest", "Bloodwolf");
    this.Story.KillQuest(3305, "fableforest", "Water Elemental");
    this.Story.KillQuest(3306, "fableforest", "Aqueevil");
    this.Story.KillQuest(3307, "fableforest", "Earth Elemental");
    this.Story.KillQuest(3308, "fableforest", "Undead Satyr");
    this.Story.KillQuest(3309, "fableforest", "Wind Elemental");
    this.Story.KillQuest(3310, "fableforest", "Forest Fury");
    this.Story.MapItemQuest(3311, "fableforest", 2424);
    this.Story.KillQuest(3313, "fableforest", "Forest Guardian");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FableForest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
