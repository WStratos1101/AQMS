// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/Grenstory.cs
if (typeof Include === "function") Include("CoreStory.js");

var Grenstory = globalThis.Grenstory = class Grenstory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(4936) || !Core.isSeasonalMapActive("grenstory"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4925, "grenstory", "Chinchilizard");
    this.Story.KillQuest(4926, "grenstory", "Imposter Egg");
    this.Story.KillQuest(4927, "grenstory", "Lemurphant");
    this.Story.KillQuest(4928, "grenstory", ["Jurassic Orc", "Jurassic Orc", "Jurassic Orc"]);
    this.Story.KillQuest(4929, "grenstory", ["Ravine Tigriff", "Chinchilizard", "Rhison", "Lemurphant"]);
    this.Story.KillQuest(4930, "grenstory", ["Lemurphant", "Rhison", "Dinoid"]);
    this.Story.KillQuest(4931, "grenstory", ["Rhison", "Imposter Egg", "Chinchilizard", "Chinchilizard"]);
    this.Story.KillQuest(4932, "grenstory", "Ravine Tigriff");
    this.Story.KillQuest(4933, "grenstory", "Jurassic Grenwog");
    if (!this.Story.QuestProgression(4934)) {
      Core.AddDrop("Grenwog Defeated");
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(4934);
      Core.HuntMonster("grenstory", "Jurassic Grenwog", "Grenwog Defeated", 50, false, false);
      Core.EnsureComplete(4934);
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Grenstory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
