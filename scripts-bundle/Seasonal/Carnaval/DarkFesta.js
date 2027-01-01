// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/DarkFesta.cs
if (typeof Include === "function") Include("CoreStory.js");

var DarkFesta = globalThis.DarkFesta = class DarkFesta {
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
    if ((Core.isCompletedBefore(6774) || !Core.isSeasonalMapActive("darkfesta"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6762, "darkfesta", "Mula Sem Cabe\u00E7a");
    this.Story.KillQuest(6763, "darkfesta", "Bamboo Treeant");
    this.Story.MapItemQuest(6764, "darkfesta", 6291, 6);
    this.Story.MapItemQuest(6765, "darkfesta", 6292, 6);
    this.Story.MapItemQuest(6765, "darkfesta", 6293);
    this.Story.MapItemQuest(6766, "darkfesta", 6294);
    this.Story.KillQuest(6767, "darkfesta", "Darkness Elemental");
    if (!this.Story.QuestProgression(6768)) {
      Core.EnsureAcceptmultiple([6768, 6769]);
      Core.HuntMonster("darkfesta", "Bamboo Treeant", "Bamboo Leaves", 8);
      Core.EnsureComplete(6769);
      Core.EnsureComplete(6768);
    }
    this.Story.MapItemQuest(6770, "darkfesta", 6295, 4);
    this.Story.KillQuest(6771, "darkfesta", "Mula Sem Cabe\u00E7a");
    this.Story.MapItemQuest(6772, "darkfesta", 6296);
    this.Story.KillQuest(6773, "darkfesta", "Infectious Shadow");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6774, "darkfesta", "Dark Boitata");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkFesta();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
