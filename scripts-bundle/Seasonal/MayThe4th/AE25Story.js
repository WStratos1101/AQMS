// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/AE25Story.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/TwigguHunt.js");

var AE25Quests = globalThis.AE25Quests = class AE25Quests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get TH() { return __singleton("TwigguHunt"); }
  set TH(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(10227) || !Core.isSeasonalMapActive("twigguhunt"))) {
      return;
    }
    this.TH.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Scout Droid", "Infantry Droid", "Bodyguard Droid", "Twiggu\u0027s Bodyguard", "Twiggu", "Obliterator Droid"];
    if (!this.Story.QuestProgression(10224)) {
      Core.HuntMonsterQuest(10224, ["twigguhunt", UseableMonsters[1], ClassType.Farm], ["twigguhunt", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10225)) {
      Core.HuntMonsterQuest(10225, ["twigguhunt", UseableMonsters[2], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10226, "twigguhunt", 14416);
    this.Story.KillQuest(10226, "twigguhunt", UseableMonsters[2]);
    if (!this.Story.QuestProgression(10227)) {
      Core.HuntMonsterQuest(10227, ["twigguhunt", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AE25Quests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
