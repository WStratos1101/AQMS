// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DragonCapitalStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DragonPirateStory.js");

var DragonCapitalStory = globalThis.DragonCapitalStory = class DragonCapitalStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get DPS() { return __singleton("DragonPirateStory"); }
  set DPS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DragonCapital();
    Core.SetOptions(false);
  }
  DragonCapital() {
    if (!Core.isSeasonalMapActive("dragoncapital")) {
      return;
    }
    if (Core.isCompletedBefore(8287)) {
      return;
    }
    this.DPS.DragonPirate();
    this.Story.PreLoad(this);
    this.Story.KillQuest(8279, "dragoncapital", "Pirate Draconian");
    this.Story.KillQuest(8280, "dragoncapital", "Dragon Pirate");
    if (!this.Story.QuestProgression(8281)) {
      Core.EnsureAccept(8281);
      Core.HuntMonster("dragoncapital", "Dragon Pirate", "Spade", 1);
      Core.HuntMonster("dragoncapital", "Dragon Pirate", "Rope", 4);
      Core.HuntMonster("dragoncapital", "Dragon Pirate", "Smoke Bombs", 4);
      Core.EnsureComplete(8281);
    }
    this.Story.MapItemQuest(8282, "dragoncapital", 8995, 4);
    this.Story.KillQuest(8283, "dragoncapital", "Water Elemental");
    this.Story.KillQuest(8284, "dragoncapital", "Titan Leech");
    this.Story.KillQuest(8285, "dragoncapital", "Titan Leech");
    this.Story.KillQuest(8286, "dragoncapital", "Empowered Scalebeard");
    this.Story.KillQuest(8287, "dragoncapital", "Leviathanius");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonCapitalStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
