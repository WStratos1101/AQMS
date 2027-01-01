// Transpiled by AQMS Roslyn AST Transpiler from Story/CastleOfGlass.cs
if (typeof Include === "function") Include("CoreStory.js");

var CastleOfGlass = globalThis.CastleOfGlass = class CastleOfGlass {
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
    if (Core.isCompletedBefore(5356)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5339, "castleofglass", 4698);
    if (!this.Story.QuestProgression(5340)) {
      Core.EnsureAccept(5340);
      Core.GetMapItems([[4699, 1], [4710, 1]], "castleofglass");
      Core.HuntMonster("castleofglass", "Glass Wyvern", "Glass Wyvern Slain", 3);
      Core.EnsureComplete(5340);
    }
    if (!this.Story.QuestProgression(5341)) {
      Core.EnsureAccept(5341);
      Core.GetMapItems([[4700, 1], [4711, 1]], "castleofglass");
      Core.HuntMonster("castleofglass", "Glass Panther", "Glass Panther Slain", 2);
      Core.EnsureComplete(5341);
    }
    if (!this.Story.QuestProgression(5342)) {
      Core.EnsureAccept(5342);
      Core.GetMapItems([[4701, 1], [4712, 1]], "castleofglass");
      Core.HuntMonster("castleofglass", "Mirror Knight", "Mirror Knight Slain", 1);
      Core.EnsureComplete(5342);
    }
    this.Story.MapItemQuest(5343, "castleofglass", 4702);
    this.Story.KillQuest(5344, "castleofglass", "Glass Golem");
    this.Story.KillQuest(5345, "castleofglass", "Glass Wyvern");
    this.Story.MapItemQuest(5346, "castleofglass", 4703);
    if (!this.Story.QuestProgression(5347)) {
      Core.EnsureAccept(5347);
      Core.HuntMonster("castleofglass", "Glass Golem", "Green Mosaic Piece", 4);
      Core.HuntMonster("castleofglass", "Glass Panther", "Blue Mosaic Piece", 2);
      Core.EnsureComplete(5347);
    }
    this.Story.MapItemQuest(5348, "castleofglass", 4704);
    if (!this.Story.QuestProgression(5349)) {
      Core.EnsureAccept(5349);
      Core.HuntMonster("castleofglass", "Glass Panther", "Blue Mosaic Piece", 4);
      Core.HuntMonster("castleofglass", "Glass Golem", "Green Mosaic Piece", 2);
      Core.HuntMonster("castleofglass", "Glass Wyvern", "Red Mosaic Piece", 6);
      Core.EnsureComplete(5349);
    }
    this.Story.MapItemQuest(5350, "castleofglass", 4705);
    this.Story.MapItemQuest(5351, "castleofglass", 4706);
    this.Story.KillQuest(5352, "castleofglass", "Shard Golem");
    if (!this.Story.QuestProgression(5353)) {
      Core.EnsureAccept(5353);
      Core.GetMapItem(4707, 5, "castleofglass");
      Core.HuntMonster("castleofglass", "Glass Golem ", "Golem Interrogated", 5);
      Core.EnsureComplete(5353);
    }
    this.Story.MapItemQuest(5354, "castleofglass", 4708);
    this.Story.MapItemQuest(5355, "castleofglass", 4709, 7);
    this.Story.KillQuest(5356, "castleofglass", "Chihuly");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CastleOfGlass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
