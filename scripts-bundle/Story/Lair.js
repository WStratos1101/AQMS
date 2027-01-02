// Transpiled by AQMS Roslyn AST Transpiler from Story/Lair.cs
if (typeof Include === "function") Include("CoreStory.js");

var Lair = globalThis.Lair = class Lair {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Galanoth();
    this.Duncan();
    this.Ferzana();
  }
  Galanoth() {
    if (Core.isCompletedBefore(169)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(165, "lair", "Wyvern");
    this.Story.KillQuest(166, "lair", "Bronze Draconian");
    this.Story.KillQuest(167, "lair", "Dark Draconian");
    this.Story.KillQuest(168, "lair", "Red Dragon");
  }
  Duncan() {
    if (!Core.IsMember) {
      Core.Logger("You must be a Member to complete the quests.");
      return;
    }
    if (Core.isCompletedBefore(1495)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1492, "lair", "Bronze Draconian");
    this.Story.MapItemQuest(1493, "lair", 755, 10);
    this.Story.KillQuest(1494, "lair", "Red Dragon");
    this.Story.MapItemQuest(1495, "lair", 753);
  }
  Ferzana() {
    if (!Core.IsMember) {
      Core.Logger("You must be a Member to complete the quests.");
      return;
    }
    if (Core.isCompletedBefore(1507)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(1502);
    this.Story.MapItemQuest(1503, "lair", 754, 12);
    this.Story.KillQuest(1504, "lair", "Wyvern");
    this.Story.KillQuest(1505, "lair", "Bronze Draconian");
    this.Story.KillQuest(1506, "lair", "Dark Draconian");
    this.Story.KillQuest(1507, "lair", "Onyx Lava Dragon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Lair();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
