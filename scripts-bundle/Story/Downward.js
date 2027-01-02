// Transpiled by AQMS Roslyn AST Transpiler from Story/Downward.cs
if (typeof Include === "function") Include("CoreStory.js");

var Downward = globalThis.Downward = class Downward {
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
    if (Core.isCompletedBefore(2884)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2861, "arcangrove", 1752);
    this.Story.MapItemQuest(2862, "battleontown", 1753);
    this.Story.MapItemQuest(2863, "battleontown", 1754);
    this.Story.KillQuest(2864, "lair", "Bronze Draconian");
    this.Story.KillQuest(2865, "cornelis", "Gargoyle");
    this.Story.KillQuest(2866, "Noobshire", "Kittarian Mouse Eater");
    this.Story.KillQuest(2867, "giant", "Red Ant");
    this.Story.KillQuest(2868, "mudluk", "Swamp Lurker");
    this.Story.MapItemQuest(2869, "battleontown", 1755);
    this.Story.MapItemQuest(2870, "battleontown", 1756);
    this.Story.KillQuest(2871, "downward", "Unearthed Skeleton");
    this.Story.KillQuest(2872, "downward", "Rotfeeder Worm");
    this.Story.KillQuest(2873, "downward", "Rotfeeder Worm");
    this.Story.MapItemQuest(2874, "downward", 1757, 6);
    this.Story.KillQuest(2875, "downward", "Rotfeeder Worm");
    this.Story.MapItemQuest(2876, "downward", 1758);
    this.Story.KillQuest(2877, "downward", "Rotfeeder Worm");
    this.Story.MapItemQuest(2878, "downward", 1759, 8);
    this.Story.MapItemQuest(2879, "downward", 1760);
    this.Story.KillQuest(2880, "downward", "Mana Crystalized Undead");
    this.Story.KillQuest(2881, "downward", "Gemmed Burrower");
    this.Story.MapItemQuest(2882, "downward", 1761, 6);
    this.Story.KillQuest(2883, "downward", "Gemmed Burrower");
    this.Story.KillQuest(2884, "downward", "Crystal Mana Construct");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Downward();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
