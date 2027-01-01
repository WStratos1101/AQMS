// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/GoldenArena.cs
if (typeof Include === "function") Include("CoreStory.js");

var GoldenArena = globalThis.GoldenArena = class GoldenArena {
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
    if (Core.isCompletedBefore(6085)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6076, "DragonChallenge", "Greenguard Dragon");
    this.Story.KillQuest(6077, "GoldenArena", "Blessed Dragon");
    this.Story.KillQuest(6078, "Citadel", "Grand Inquisitor");
    this.Story.KillQuest(6079, "GoldenArena", "Blessed Inquisitor");
    this.Story.KillQuest(6080, "Airship", "Gladius");
    this.Story.KillQuest(6081, "GoldenArena", "Blessed Gladius");
    this.Story.KillQuest(6082, "northstar", "Karok The Fallen");
    this.Story.KillQuest(6083, "GoldenArena", "Blessed Karok");
    this.Story.KillQuest(6084, "Envy ", "Queen of Envy");
    this.Story.KillQuest(6085, "GoldenArena", "Queen of Hope");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldenArena();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
