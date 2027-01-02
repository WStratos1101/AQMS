// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/TwigguHunt.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");

var TwigguHunt = globalThis.TwigguHunt = class TwigguHunt {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get MM() { return __singleton("MurderMoon"); }
  set MM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(9702) || !Core.isSeasonalMapActive("twigguhunt"))) {
      return;
    }
    this.MM.MurderMoonStory();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(9698, "twigguhunt", 13131, 5);
    this.Story.KillQuest(9699, "twigguhunt", "Scout Droid");
    this.Story.KillQuest(9700, "twigguhunt", "Scout Droid");
    this.Story.KillQuest(9701, "twigguhunt", "Bodyguard Droid");
    if (!this.Story.QuestProgression(9702)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9702, "twigguhunt", "Twiggu");
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TwigguHunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
