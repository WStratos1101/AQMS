// Transpiled by AQMS Roslyn AST Transpiler from Story/GiantTaleStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var GiantTaleStory = globalThis.GiantTaleStory = class GiantTaleStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Story.PreLoad(this);
    this.GiantQuests();
    this.SmuurvilQuests();
    this.TableAndAndreQuests();
  }
  GiantQuests() {
    if (Core.isCompletedBefore(720)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(717, "giant", 119);
    this.Story.KillQuest(718, "giant", "Red Ant");
    this.Story.KillQuest(719, "giant", "Dust Bunny");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(720, "giant", "Giant Cat");
  }
  SmuurvilQuests() {
    if (Core.isCompletedBefore(725)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(721, "smuurvil", "Smuurvil");
    this.Story.MapItemQuest(722, "smuurvil", 122, 12);
    this.Story.KillQuest(723, "smuurvil", "Smuurvil");
    this.Story.KillQuest(724, "smuurvil", "Smuurvilette");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(725, "smuurvil", "Papa Smuurvil");
  }
  TableAndAndreQuests() {
    if (Core.isCompletedBefore(749)) {
      return;
    }
    this.Story.MapItemQuest(737, "table", [123, 124, 125, 126, 127, 128]);
    this.Story.ChainQuest(743);
    this.Story.KillQuest(747, "andre", "Giant Foot");
    this.Story.KillQuest(748, "andre", "Giant Flea");
    this.Story.KillQuest(749, "andre", "Giant Necklace");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GiantTaleStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
