// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/KalaMergeAbhorrentRemains.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Kala.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Rangda.js");

var KalaMergeNonDaily = globalThis.KalaMergeNonDaily = class KalaMergeNonDaily {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Kala() { return __singleton("KalaSeasonal"); }
  set Kala(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.KalaMerge();
    Core.SetOptions(false);
  }
  KalaMerge(item = "Abhorrent Remains", Quantity = 130) {
    if (Core.CheckInventory(item, Quantity)) {
      return;
    }
    if (!Core.isCompletedBefore(8215)) {
      this.Kala.StoryLine();
    }
    Core.AddDrop(item);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8215);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(item, Quantity)))) {
      Core.KillMonster("kala", "r4", "Left", "Cemani Dricken", "Drickens Plucked", 8);
      Core.KillMonster("kala", "r5", "Left", "Coconut Treeant", "Coconuts Collected", 8);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KalaMergeNonDaily();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
