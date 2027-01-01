// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/FiendPast.cs
if (typeof Include === "function") Include("CoreStory.js");

var FiendPast = globalThis.FiendPast = class FiendPast {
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
    if (Core.isCompletedBefore(8495)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8478, "fiendpast", "Newborn Fiend");
    this.Story.KillQuest(8479, "fiendpast", "Hex Fiend");
    this.Story.KillQuest(8480, "fiendpast", "Hex Fiend");
    this.Story.KillQuest(8481, "fiendpast", "Fiend Champion");
    this.Story.KillQuest(8482, "fiendpast", "DoomBringer");
    this.Story.MapItemQuest(8483, "fiendpast", 9556, 3);
    this.Story.KillQuest(8484, "fiendpast", "Doom Wraith");
    this.Story.KillQuest(8485, "fiendpast", "Scarvitas");
    if (!this.Story.QuestProgression(8486)) {
      Core.EnsureAccept(8486);
      Core.GetMapItem(9557, 4, "fiendpast");
      Core.HuntMonster("fiendpast", "Avarice Guard", "Guard Energy Collected", 8);
      Core.EnsureComplete(8486);
    }
    this.Story.KillQuest(8487, "fiendpast", "Void Fiend");
    this.Story.KillQuest(8488, "fiendpast", "Avarice");
    if (!this.Story.QuestProgression(8489)) {
      Bot.Map.Reload();
      Core.EnsureAccept(8489);
      Core.KillMonster("fiendpast", "r11", "Left", "Baelgar", "Baelgar Defeated");
      Core.EnsureComplete(8489);
    }
    this.Story.KillQuest(8490, "fiendpast", "Proto-Legion Knight");
    this.Story.KillQuest(8491, "fiendpast", "Nation Defector");
    this.Story.MapItemQuest(8492, "fiendpast", 9558, 6);
    if (!this.Story.QuestProgression(8493)) {
      Core.EnsureAccept(8493);
      this.Story.MapItemQuest(8493, "fiendpast", 9559);
      Core.HuntMonster("fiendpast", "Nation Defector", "Forces Defeated", 12);
      Core.HuntMonster("fiendpast", "Proto-Legion Knight", "Dage\u0027s Key");
      Core.EnsureComplete(8493);
    }
    this.Story.KillQuest(8494, "fiendpast", "Dage the Lich");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendPast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
