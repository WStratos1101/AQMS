// Transpiled by AQMS Roslyn AST Transpiler from Story/BeleensDream.cs
if (typeof Include === "function") Include("CoreStory.js");

var BeleensDream = globalThis.BeleensDream = class BeleensDream {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(3365)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3356, "beleensdream", "Beach Crab");
    this.Story.KillQuest(3357, "beleensdream", "Chinchilla");
    this.Story.KillQuest(3358, "beleensdream", "Fortune Cookie");
    if (!this.Story.QuestProgression(3359)) {
      Core.EnsureAccept(3359);
      Core.GetMapItem(2475, 1, "beleensdream");
      Core.GetMapItem(2476, 3, "beleensdream");
      Core.HuntMonster("beleensdream", "Bulloon", "Popped Air Heads", 4);
      Core.EnsureComplete(3359);
    }
    this.Story.KillQuest(3360, "beleensdream", "Disgruntled Draconian");
    this.Story.KillQuest(3361, "beleensdream", "Disgruntled Doomkitten");
    this.Story.KillQuest(3362, "beleensdream", "Heart Elemental");
    if (!this.Story.QuestProgression(3363)) {
      Core.EnsureAccept(3363);
      Core.HuntMonster("beleensdream", "Beach Crab", "Crustacean Construct");
      Core.HuntMonster("beleensdream", "Fortune Cookie", "Solidified Sugar");
      Core.HuntMonster("beleensdream", "Bulloon", "Indestructible Latex");
      Core.HuntMonster("beleensdream", "Disgruntled Draconian", "Draconian\u0027s Blade");
      Core.EnsureComplete(3363);
    }
    this.Story.MapItemQuest(3364, "beleensdream", 2477);
    this.Story.KillQuest(3365, "beleensdream", "Bluddron the Betrayer");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeleensDream();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
