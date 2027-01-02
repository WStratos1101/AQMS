// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DragonPirateStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var DragonPirateStory = globalThis.DragonPirateStory = class DragonPirateStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DragonPirate();
    Core.SetOptions(false);
  }
  DragonPirate() {
    if (!Core.isSeasonalMapActive("dragonpirate")) {
      return;
    }
    if (Core.isCompletedBefore(8275)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8268, "dragonpirate", "Pirate Draconian");
    this.Story.KillQuest(8269, "dragonpirate", "Pirate Wyvern");
    if (!this.Story.QuestProgression(8270)) {
      Core.EnsureAccept(8270);
      Core.GetMapItem(8930, 1, "dragonpirate");
      Core.HuntMonster("dragonpirate", "Pirate Draconian", "Enemies Cleared", 6);
      Core.EnsureComplete(8270);
    }
    this.Story.KillQuest(8271, "dragonpirate", "Dragon Pirate");
    this.Story.KillQuest(8272, "dragonpirate", "Dragon Gunner");
    if (!this.Story.QuestProgression(8273)) {
      Core.EnsureAccept(8273);
      Core.GetMapItem(8931, 1, "dragonpirate");
      Core.HuntMonster("dragonpirate", "Dragon Pirate", "Boarding Planks Collected", 5);
      Core.EnsureComplete(8273);
    }
    this.Story.KillQuest(8274, "dragonpirate", "Pirate Draconian");
    this.Story.KillQuest(8275, "dragonpirate", "Scalebeard");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonPirateStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
