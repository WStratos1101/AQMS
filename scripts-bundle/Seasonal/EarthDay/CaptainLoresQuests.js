// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/EarthDay/CaptainLoresQuests.cs
if (typeof Include === "function") Include("CoreStory.js");

var CaptainLoresQuests = globalThis.CaptainLoresQuests = class CaptainLoresQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Pollution();
    this.TotengeldFactory();
    Core.SetOptions(false);
  }
  Pollution() {
    if ((Core.isCompletedBefore(6823) || !Core.isSeasonalMapActive("pollution"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(620, "pollution", ["Water Elemental", "Kuro"]);
    this.Story.KillQuest(621, "pollution", ["Fire Elemental", "Thermax"]);
    this.Story.KillQuest(619, "pollution", ["Rock Elemental", "Stone Golem"]);
    this.Story.KillQuest(618, "pollution", ["Wind Elemental", "Ozone"]);
    this.Story.KillQuest(622, "pollution", "General Pollution");
    this.Story.KillQuest(1036, "pollution", ["Fire Elemental", "Wind Elemental", "Water Elemental", "Rock Elemental"]);
    this.Story.KillQuest(1037, "pollution", ["Thermax", "Kuro", "Stone Golem", "Ozone"]);
    this.Story.KillQuest(6823, "pollution", "Commodore Core");
  }
  TotengeldFactory() {
    if ((Core.isCompletedBefore(3474) || !Core.isSeasonalMapActive("totengeld"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3467, "totengeld", "Chainsaw Sneevil");
    this.Story.MapItemQuest(3468, "totengeld", 2604, 6);
    this.Story.KillQuest(3469, "totengeld", "Toxic Waste");
    this.Story.KillQuest(3470, "totengeld", "Horc Minion");
    this.Story.KillQuest(3471, "totengeld", "Factory Sneevil");
    this.Story.MapItemQuest(3472, "totengeld", 2605, 4);
    this.Story.MapItemQuest(3472, "totengeld", 2606, 2);
    this.Story.KillQuest(3473, "totengeld", "Horc Minion");
    if (!Core.isCompletedBefore(3474)) {
      Core.HuntMonster("totengeld", "CEO Totengeld", false);
      this.Story.KillQuest(3474, "totengeld", "Mecha Totengeld");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CaptainLoresQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
