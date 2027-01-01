// Transpiled by AQMS Roslyn AST Transpiler from Story/UnderGroundLab.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UnderGroundLab = globalThis.UnderGroundLab = class UnderGroundLab {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.partofundergroundlabb();
    Core.SetOptions(false);
  }
  partofundergroundlabb() {
    if (Core.isCompletedBefore(3157)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop("Unicorn Essence");
    this.Story.MapItemQuest(3148, "undergroundlab", [2144, 2145, 2146, 2147, 2148]);
    this.Story.MapItemQuest(3149, "undergroundlab", [2150, 2151]);
    this.Story.MapItemQuest(3149, "undergroundlabb", [2152, 2153]);
    this.Story.KillQuest(3150, "undergroundlabb", "Green Screamer");
    this.Story.KillQuest(3151, "undergroundlabb", "Soundbooth Horror");
    this.Story.KillQuest(3152, "undergroundlabb", "Closet Skeleton");
    this.Story.KillQuest(3153, "undergroundlabb", "Server Gremlin");
    this.Story.KillQuest(3154, "undergroundlabb", "Window");
    if (!this.Story.QuestProgression(3155)) {
      Core.EnsureAccept(3155);
      Core.HuntMonster("undergroundlabb", "Invisible Ninjas", "Sushi", 1);
      Core.HuntMonster("undergroundlabb", "Invisible Ninjas", "Pocky", 1);
      Core.HuntMonster("undergroundlabb", "Invisible Ninjas", "Coffee", 1);
      Core.HuntMonster("undergroundlabb", "Invisible Ninjas", "TableGum", 1);
      Core.EnsureComplete(3155);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(3156, "undergroundlabb", "Rabid Server Hamster");
    this.Story.KillQuest(3157, "undergroundlabb", "Ultra Brutalcorn");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnderGroundLab();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
