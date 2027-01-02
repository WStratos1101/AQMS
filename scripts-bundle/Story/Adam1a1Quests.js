// Transpiled by AQMS Roslyn AST Transpiler from Story/Adam1a1Quests.cs
if (typeof Include === "function") Include("CoreStory.js");

var Adam1a1Quest = globalThis.Adam1a1Quest = class Adam1a1Quest {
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
    if (Core.isCompletedBefore(8014)) {
      return;
    }
    if (!this.Story.QuestProgression(8009)) {
      Core.EnsureAccept(8009);
      Core.HuntMonster("vendorbooths", "Caffeine Imp", "Coffee Beans", 10);
      Core.HuntMonster("djinn", "Lamia", "Tasty Poison", 10);
      Core.HuntMonster("charredpath", "Toxic Wisteria", "Necessary Antidote");
      Core.EnsureComplete(8009);
    }
    if (!this.Story.QuestProgression(8010)) {
      Core.EnsureAccept(8010);
      Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Refined Ectoplasm", 10);
      Core.HuntMonster("ectocave", "Ektorax", "Ektorax\u0027s Ectoplasm");
      Core.EnsureComplete(8010);
    }
    if (!this.Story.QuestProgression(8011)) {
      Core.EnsureAccept(8011);
      Core.HuntMonster("extinction", "Slimed Drone", "Iron II.0", 4, false);
      Core.HuntMonster("doomwood", "Doomwood Treeant", "Wood", 10);
      Core.HuntMonster("crashsite", "Dwakel Blaster", "Big Iron Bolts", 10);
      Core.HuntMonster("portalmaze", "Time Wraith", "Piece of Cake", 5);
      Core.EnsureComplete(8011);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Adam1a1Quest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
