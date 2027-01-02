// Transpiled by AQMS Roslyn AST Transpiler from Story/Dwarfhold.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var Dwarfhold = globalThis.Dwarfhold = class Dwarfhold {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get LoC() { return __singleton("Core13LoC"); }
  set LoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.StoryLine();
    this.GravelynandVictoria();
  }
  StoryLine() {
    if (Core.isCompletedBefore(1757)) {
      return;
    }
    this.Story.PreLoad(this);
    this.GravelynandVictoria();
    if (Core.IsMember) {
      this.Story.KillQuest(1743, "dwarfhold", "Chaotic Draconian");
      this.Story.KillQuest(1744, "dwarfhold", "Glow Worm");
      this.Story.MapItemQuest(1745, "dwarfhold", 929, 12);
      this.Story.MapItemQuest(1746, "dwarfhold", 930, 15);
      this.Story.KillQuest(1747, "dwarfhold", "Chaotic Draconian");
      this.Story.KillQuest(1748, "dwarfhold", "Chaotic Draconian");
      this.Story.KillQuest(1749, "dwarfhold", "Glow Worm");
      this.Story.KillQuest(1750, "dwarfhold", "Amadeus");
      this.Story.KillQuest(1751, "dwarfhold", "Albino Bat");
      this.Story.MapItemQuest(1752, "dwarfhold", 931, 8);
      this.Story.KillQuest(1753, "dwarfhold", "Chaos Drow");
      this.Story.KillQuest(1754, "dwarfhold", "Glow Worm");
      this.Story.KillQuest(1755, "dwarfhold", "Albino Bat");
      this.Story.MapItemQuest(1756, "dwarfhold", 932, 10);
      this.Story.KillQuest(1757, "dwarfhold", "Albino Bat");
    }
  }
  GravelynandVictoria() {
    if (Core.isCompletedBefore(3380)) {
      return;
    }
    this.Story.PreLoad(this);
    this.LoC.Ledgermayne();
    this.LoC.Escherion();
    this.LoC.Vath();
    this.Story.KillQuest(3376, "dwarfhold", "Chaos Drow");
    this.Story.KillQuest(3377, "dwarfhold", "Chaotic Draconian");
    this.Story.KillQuest(3378, "dwarfhold", "Gemrald");
    this.Story.KillQuest(3379, "dwarfhold", "Glow Worm");
    this.Story.MapItemQuest(3380, "dwarfhold", [2506, 2508, 2509, 2510, 2511]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Dwarfhold();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
