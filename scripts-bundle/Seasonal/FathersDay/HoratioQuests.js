// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FathersDay/HoratioQuests.cs
if (typeof Include === "function") Include("CoreStory.js");

var HoratioQuests = globalThis.HoratioQuests = class HoratioQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Horatio();
    Core.SetOptions(false);
  }
  Horatio() {
    if (Core.isCompletedBefore(6947)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6936, "nursery", "Skeletal Minion");
    this.Story.MapItemQuest(6937, "nursery", [6466, 6467], 2);
    this.Story.MapItemQuest(6937, "nursery", [6468, 6469], 4);
    this.Story.KillQuest(6938, "nursery", "Pablum");
    this.Story.MapItemQuest(6939, "nursery", 6470);
    this.Story.KillQuest(6940, "nursery", "Pablongous");
    this.Story.KillQuest(6941, "nursery", "Rattlebones");
    this.Story.KillQuest(6942, "nursery", "Skeletal Minion");
    if (!this.Story.QuestProgression(6943)) {
      Core.EnsureAccept(6943);
      Core.GetMapItem(6471, 6, "nursery");
      Core.HuntMonster("nursery", "Skeletal Minion", "Nice Long Femur", 6);
      Core.EnsureComplete(6943);
    }
    this.Story.KillQuest(6944, "nursery", "Flesh Golem");
    if (!this.Story.QuestProgression(6945)) {
      Core.EnsureAccept(6945);
      Core.GetMapItems([[6473, 1], [6474, 1]], "nursery");
      Core.HuntMonster("nursery", "Spilled Ink", "Spilled Ink", 2);
      Core.EnsureComplete(6945);
    }
    this.Story.MapItemQuest(6946, "nursery", 6472);
    this.Story.KillQuest(6947, "nursery", "GleebleGlarble");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HoratioQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
