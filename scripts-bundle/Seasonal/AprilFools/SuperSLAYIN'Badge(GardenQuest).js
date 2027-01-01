// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/SuperSLAYIN'Badge(GardenQuest).cs
if (typeof Include === "function") Include("CoreStory.js");

var SuperSLAYINBadge = globalThis.SuperSLAYINBadge = class SuperSLAYINBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBadgeANDDoStory();
    Core.SetOptions(false);
  }
  GetBadgeANDDoStory() {
    if (Core.isCompletedBefore(8006)) {
      return;
    }
    if (!Core.isSeasonalMapActive("gardenquest")) {
      return;
    }
    this.Story.PreLoad(this);
    Bot.Drops.Start();
    this.Story.KillQuest(8002, "gardenquest", "Angry Broccoli");
    this.Story.KillQuest(8003, "gardenquest", "Overconfident Radish");
    this.Story.KillQuest(8004, "gardenquest", "Silly Karrot");
    this.Story.KillQuest(8005, "gardenquest", "Vegetable Prince");
    this.Story.KillQuest(8006, "gardenquest", "Super Prince");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SuperSLAYINBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
