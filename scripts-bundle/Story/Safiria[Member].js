// Transpiled by AQMS Roslyn AST Transpiler from Story/Safiria[Member].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Safiria = globalThis.Safiria = class Safiria {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(1947)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("Safiria Storyline Is Member Only. Skipping this Script");
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop(["Djinn\u0027s Magic Trace", "Chronomancer\u0027s Magic Trace", "Darkblood\u0027s Magic Trace", "Dragon\u0027s Magic Trace", "Safiria\u0027s Blood Sample"]);
    this.Story.KillQuest(1939, "Safiria", "Chaos Lycan");
    this.Story.KillQuest(1940, "Safiria", "Blood Maggot");
    this.Story.KillQuest(1941, "Safiria", "Chaos Lycan");
    this.Story.MapItemQuest(1942, "Safiria", 962, 4);
    if (!this.Story.QuestProgression(1943)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(1943);
      Core.KillMonster("djinn", "r6", "Up", "Ultra Tibicenas", "Djinn\u0027s Magic Trace", 5, false);
      Core.EnsureComplete(1943);
    }
    if (!this.Story.QuestProgression(1944)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(1944);
      Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
      Core.KillMonster("ultravoid", "Frame2", "Left", "Ultra Iadoa", "Chronomancer\u0027s Magic Trace", 5, false);
      Core.EnsureComplete(1944);
    }
    if (!this.Story.QuestProgression(1945)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(1945);
      Core.KillMonster("ultralionfang", "Enter", "Spanw", "Ultra Lionfang", "Darkblood\u0027s Magic Trace", 5, false);
      Core.EnsureComplete(1945);
    }
    if (!this.Story.QuestProgression(1946)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(1946);
      Core.KillMonster("ancienttrigoras", "r2a", "Spawn", "Ancient Trigoras", "Dragon\u0027s Magic Trace", 5, false);
      Core.EnsureComplete(1946);
    }
    this.Story.KillQuest(1947, "battledoom", "Shadow Safiria");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Safiria();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
