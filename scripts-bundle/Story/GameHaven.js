// Transpiled by AQMS Roslyn AST Transpiler from Story/GameHaven.cs
if (typeof Include === "function") Include("CoreStory.js");

var Gamehaven = globalThis.Gamehaven = class Gamehaven {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((!Core.IsMember || Core.isCompletedBefore(953))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(940);
    this.Story.MapItemQuest(941, "gamehaven", 267, 10);
    this.Story.KillQuest(942, "gamehaven", "Evil Arcade Machine");
    this.Story.KillQuest(943, "gamehaven", "Evil Console Machine");
    this.Story.MapItemQuest(944, "gamehaven", 269);
    this.Story.MapItemQuest(945, "warehouse", 270, 10);
    this.Story.KillQuest(946, "warehouse", "Delivery Sneevil");
    this.Story.KillQuest(947, "warehouse", "Snapper Shrub");
    this.Story.MapItemQuest(948, "warehouse", 272);
    this.Story.MapItemQuest(950, "arcadion", 271, 8);
    this.Story.KillQuest(951, "arcadion", "Megadude");
    this.Story.KillQuest(952, "arcadion", "Blue Hedgehog");
    this.Story.KillQuest(953, "arcadion", "Orc Plumber");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Gamehaven();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
