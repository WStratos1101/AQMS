// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/Zhu.cs
if (typeof Include === "function") Include("CoreStory.js");

var Zhu = globalThis.Zhu = class Zhu {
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
    if ((Core.isCompletedBefore(6723) || !Core.isSeasonalMapActive("zhu"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6713, "akibacny", "Red Chicken");
    this.Story.KillQuest(6714, "akibacny", "Lingzhi");
    this.Story.MapItemQuest(6715, "akibacny", 6196);
    this.Story.KillQuest(6716, "zhu", "Plum Treeant");
    this.Story.KillQuest(6717, "zhu", "Heizhi");
    this.Story.MapItemQuest(6718, "zhu", 6197, 5);
    this.Story.KillQuest(6718, "zhu", "BigTruffle");
    this.Story.MapItemQuest(6719, "zhu", 6198, 3);
    this.Story.KillQuest(6719, "zhu", "Mogui");
    this.Story.MapItemQuest(6720, "zhu", 6199);
    this.Story.KillQuest(6721, "zhu", "Xingzhi");
    this.Story.MapItemQuest(6722, "zhu", 6200);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6723, "zhu", "Jing");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Zhu();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
