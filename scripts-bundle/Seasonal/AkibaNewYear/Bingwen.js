// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/Bingwen.cs
if (typeof Include === "function") Include("CoreStory.js");

var Bingwen = globalThis.Bingwen = class Bingwen {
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
    if ((Core.isCompletedBefore(7339) || !Core.isSeasonalMapActive("akibacny"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7328, "akibacny", 6976);
    this.Story.KillQuest(7329, "akibacny", "Lin Kuei");
    this.Story.KillQuest(7330, "akibacny", ["Lingzhi", "Lingzhi"]);
    this.Story.KillQuest(7331, "akibacny", "Bamboo Treeant");
    this.Story.MapItemQuest(7332, "akibacny", [6977, 6978, 6979, 6980, 6981, 6982]);
    this.Story.MapItemQuest(7333, "akibacny", 6983);
    this.Story.MapItemQuest(7334, "akibacny", 6984, 5);
    this.Story.MapItemQuest(7335, "akibacny", 6985, 6);
    this.Story.KillQuest(7335, "akibacny", "Red Chicken");
    this.Story.KillQuest(7336, "akibacny", "Mean Rat");
    this.Story.KillQuest(7337, "akibacny", "Ratassassin");
    this.Story.KillQuest(7338, "akibacny", ["Lingzhi", "Fiery Lantern"]);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7339, "akibacny", "Hinezumi");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Bingwen();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
