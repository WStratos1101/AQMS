// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/Wubbles.cs
if (typeof Include === "function") Include("CoreStory.js");

var Wubbles = globalThis.Wubbles = class Wubbles {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteStory();
    Core.SetOptions(false);
  }
  CompleteStory() {
    if (Core.isCompletedBefore(6737)) {
      return;
    }
    if (!Core.isSeasonalMapActive("wubbles")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6727, "wubbles", 6211);
    this.Story.KillQuest(6728, "catacombs", "Scorpion Cultist");
    if (!this.Story.QuestProgression(6729)) {
      Core.EnsureAccept(6729);
      Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Lotus Pollen", 8);
      Core.EnsureComplete(6729);
    }
    this.Story.KillQuest(6730, "dreamnexus", "Aether Serpent");
    this.Story.MapItemQuest(6731, "battleontown", [6212, 6213, 6214, 6215, 6216, 6217, 6218]);
    this.Story.KillQuest(6732, "wubblevania", "Charmed Cultist");
    this.Story.KillQuest(6733, "wubblevania", ["Charmed Cysero", "Charmed Bev", "Charmed Alina", "Charmed Warlic", "Charmed Lim", "Charmed Niamara", "Charmed Murp"]);
    this.Story.KillQuest(6734, "wubblevania", "Wubwub");
    this.Story.MapItemQuest(6735, "wubblevania", 6219, 9);
    this.Story.MapItemQuest(6736, "wubblevania", 6220);
    this.Story.KillQuest(6737, "wubblevania", "Mr. Wubbles");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Wubbles();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
