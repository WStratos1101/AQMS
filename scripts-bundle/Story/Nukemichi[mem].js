// Transpiled by AQMS Roslyn AST Transpiler from Story/Nukemichi[mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var Nukemichi = globalThis.Nukemichi = class Nukemichi {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.NukemichiQuests();
    Core.SetOptions(false);
  }
  NukemichiQuests() {
    if (!Core.IsMember) {
      Core.Logger("You must be a Member to access Nukemichi\u0027s quests!");
      return;
    }
    if (Core.isCompletedBefore(1592)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1587, "akiba", 794, 10);
    this.Story.MapItemQuest(1588, "akiba", 795);
    this.Story.KillQuest(1589, "akiba", "Kage Nopperabo");
    this.Story.KillQuest(1590, "akiba", "Kage Nopperabo");
    this.Story.MapItemQuest(1591, "akiba", 796, 8);
    this.Story.KillQuest(1592, "akiba", "Shadow Nukemichi");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Nukemichi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
