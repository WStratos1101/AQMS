// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StarFestival/YokaiRiver.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StarFestival/Akiba.js");

var YokaiRiver = globalThis.YokaiRiver = class YokaiRiver {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Akiba() { return __singleton("Akiba"); }
  set Akiba(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(6448) || !Core.isSeasonalMapActive("yokaistarriver"))) {
      return;
    }
    this.Akiba.Storyline();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6443)) {
      Core.EnsureAccept(6443);
      Core.GetMapItem(5949, 5, "yokaistarriver");
      Core.HuntMonster("yokaistarriver", "Ghostly Chickencow", "Spirit Captured", 10);
      Core.EnsureComplete(6443);
    }
    this.Story.KillQuest(6444, "yokaistarriver", "Spirit Spider");
    this.Story.KillQuest(6445, "yokaistarriver", "Fallen Star");
    this.Story.KillQuest(6446, "yokaistarriver", "Funa-yurei");
    this.Story.MapItemQuest(6447, "yokaistarriver", 5950, 18);
    this.Story.KillQuest(6448, "yokaistarriver", "Uji No Hashihime");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiRiver();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
