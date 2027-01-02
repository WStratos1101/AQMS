// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/Kala.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Rangda.js");

var KalaSeasonal = globalThis.KalaSeasonal = class KalaSeasonal {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Ran() { return __singleton("RangdaSeasonal"); }
  set Ran(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (!Core.isSeasonalMapActive("kala")) {
      return;
    }
    this.Ran.StoryLine();
    if (Core.isCompletedBefore(8214)) {
      Core.Logger("StoryLine Complete: Kala");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8205, "kala", "Coconut Treeant");
    this.Story.KillQuest(8206, "kala", "Jelangkung");
    this.Story.KillQuest(8207, "kala", "Cemani Dricken");
    if (!this.Story.QuestProgression(8208)) {
      Core.EnsureAccept(8208);
      Core.HuntMonster("kala", "Jelangkung", "Spare Cloth", 4);
      Core.HuntMonster("kala", "Coconut Treeant", "Sticks", 3);
      Core.HuntMonster("kala", "Coconut Treeant", "Coconut Shell", 3);
      Core.HuntMonster("kala", "Cemani Dricken", "Sacred Feet", 4);
      Core.EnsureComplete(8208);
    }
    if (!this.Story.QuestProgression(8209)) {
      Core.Join("rangda");
      Bot.Quests.UpdateQuest(7622);
      Core.Sleep(2000);
      Core.EnsureAccept(8209);
      Core.KillMonster("rangda", "r4", "Left", "Rangda", "Sacred Keris");
      Core.EnsureComplete(8209);
    }
    this.Story.KillQuest(8210, "kala", "Jelangkung");
    this.Story.MapItemQuest(8211, "kala", 8765);
    this.Story.KillQuest(8213, "rangda", "Leyak");
    this.Story.KillQuest(8214, "kala", "Kala");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KalaSeasonal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
