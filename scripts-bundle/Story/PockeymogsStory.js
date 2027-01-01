// Transpiled by AQMS Roslyn AST Transpiler from Story/PockeymogsStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var PockeyMogsStory = globalThis.PockeyMogsStory = class PockeyMogsStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.PockeyMogs();
    Core.SetOptions(false);
  }
  PockeyMogs() {
    if (Core.isCompletedBefore(5272)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(5261, "greenguardwest", "Mogzard");
    this.Story.KillQuest(5262, "river", "Fishlin");
    this.Story.KillQuest(5263, "sewer", "Groglin");
    this.Story.KillQuest(5264, "willowcreek", "Mogdrake");
    this.Story.KillQuest(5265, "swordhaven", "Mucklin");
    this.Story.KillQuest(5266, "arcangrove", "Linix");
    this.Story.MapItemQuest(5267, "crossroads", 4613);
    this.Story.KillQuest(5268, "pockeymogs", "Moglurker");
    this.Story.KillQuest(5269, "pockeymogs", "Zaplin");
    this.Story.KillQuest(5270, "pockeymogs", "Blood Moggot");
    this.Story.KillQuest(5271, "pockeymogs", "Flamog");
    this.Story.KillQuest(5272, "pockeymogs", "Vizally");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PockeyMogsStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
