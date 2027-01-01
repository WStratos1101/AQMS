// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SolarNewYear/WaterWar.cs
if (typeof Include === "function") Include("CoreStory.js");

var WaterWar = globalThis.WaterWar = class WaterWar {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(6821)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6814, "waterwar", "Solar Elemental");
    this.Story.KillQuest(6816, "waterwar", "Solar Elemental");
    this.Story.KillQuest(6815, "waterwar", "Temple Gibbon");
    this.Story.KillQuest(6817, "waterwar", "Aloe");
    this.Story.KillQuest(6818, "waterwar", "Temple Gibbon");
    this.Story.KillQuest(6819, "waterwar", "Solar Flare");
    this.Story.KillQuest(6820, "waterwar", "Aloe");
    this.Story.KillQuest(6821, "waterwar", "Temple Gibbon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WaterWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
