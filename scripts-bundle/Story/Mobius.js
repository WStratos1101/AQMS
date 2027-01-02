// Transpiled by AQMS Roslyn AST Transpiler from Story/Mobius.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var Mobius = globalThis.Mobius = class Mobius {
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
    this.Saathel();
    this.GravelynandVictoria();
  }
  StoryLine() {
    if (Core.isCompletedBefore(2375)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2365, "mobius", 1465);
    this.Story.MapItemQuest(2366, "mobius", 1463, 10);
    this.Story.KillQuest(2367, "mobius", "Fire Imp");
    this.Story.KillQuest(2368, "mobius", "Fire Imp");
    this.Story.MapItemQuest(2369, "mobius", 1464, 10);
    this.Story.KillQuest(2370, "mobius", "Slugfit");
    this.Story.MapItemQuest(2371, "mobius", 1466);
    this.Story.KillQuest(2372, "Guru", "Wisteria");
    this.Story.KillQuest(2373, "natatorium", "Marianus");
    this.Story.KillQuest(2374, "pines", "Pine Troll");
    this.Story.KillQuest(2375, "greendragon", "Greenguard Dragon");
  }
  Saathel() {
    if (Core.isCompletedBefore(2364)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2354, "mobius", 1465);
    this.Story.KillQuest(2355, "mobius", "Chaos Sp-eye");
    this.Story.MapItemQuest(2356, "mobius", 1461, 10);
    this.Story.KillQuest(2357, "mobius", "Chaos Sp-eye");
    this.Story.MapItemQuest(2358, "mobius", 1462, 10);
    this.Story.KillQuest(2359, "mobius", "Slugfit");
    this.Story.MapItemQuest(2360, "mobius", 1466);
    this.Story.KillQuest(2361, "Guru", "Wisteria");
    this.Story.KillQuest(2362, "natatorium", "Marianus");
    this.Story.KillQuest(2363, "pines", "Pine Troll");
    this.Story.KillQuest(2364, "greendragon", "Greenguard Dragon");
  }
  GravelynandVictoria() {
    if (Core.isCompletedBefore(3370)) {
      return;
    }
    this.Story.PreLoad(this);
    this.LoC.Ledgermayne();
    this.LoC.Escherion();
    this.LoC.Vath();
    this.Story.KillQuest(3366, "mobius", "Chaos Sp-eye");
    this.Story.KillQuest(3367, "mobius", "Fire Imp");
    this.Story.KillQuest(3368, "mobius", "Cyclops Raider");
    this.Story.KillQuest(3369, "faerie", "Cyclops Warlord");
    this.Story.MapItemQuest(3370, "mobius", 2504, 6);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Mobius();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
