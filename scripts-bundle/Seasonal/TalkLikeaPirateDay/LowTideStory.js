// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/LowTideStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var LowTideStory = globalThis.LowTideStory = class LowTideStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (!Core.isSeasonalMapActive("lowtide")) {
      return;
    }
    if (Core.isCompletedBefore(8845)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8836, "lowtide", "Lone Pirate");
    this.Story.MapItemQuest(8837, "lowtide", 10520, 5);
    this.Story.KillQuest(8838, "lowtide", "Ghostly Eel");
    if (!this.Story.QuestProgression(8839)) {
      Core.EnsureAccept(8839);
      Core.Logger("Doing Quest: [8839] - \u0022Committed to the Sea\u0022", "QuestProgression");
      Core.HuntMonster("lowtide", "Ghostly Eel", "Eels Exorcized", 6);
      Core.HuntMonster("lowtide", "Lone Pirate", "Pirates Apprehended", 8);
      Core.GetMapItem(10521, 5, "lowtide");
      Core.EnsureComplete(8839);
      Core.Logger("Completed Quest: [8839] - \u0022Committed to the Sea\u0022", "TryComplete");
    } else {
      Core.Logger("Already Completed: [8839] - \u0022Committed to the Sea\u0022", "QuestProgression");
    }
    this.Story.KillQuest(8840, "lowtide", "Spectral Jellyfish");
    this.Story.MapItemQuest(8841, "lowtide", 10522, 3);
    if (!this.Story.QuestProgression(8842)) {
      Core.EnsureAccept(8842);
      Core.HuntMonster("lowtide", "Ghostly Eel", "Eel Guts", 6);
      Core.HuntMonster("lowtide", "Spectral Jellyfish", "Translucent Tentacle", 6);
      Core.EnsureComplete(8842);
    }
    if (!this.Story.QuestProgression(8843)) {
      Core.EnsureAccept(8843);
      Core.GetMapItem(10523, 1, "lowtide");
      Core.HuntMonster("lowtide", "Lone Pirate", "Fake Gold Teeth", 7);
      Core.EnsureComplete(8843);
    }
    this.Story.MapItemQuest(8844, "lowtide", 10524);
    this.Story.KillQuest(8845, "lowtide", "Exiled General Miel");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowTideStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
