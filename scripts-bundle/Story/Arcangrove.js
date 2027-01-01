// Transpiled by AQMS Roslyn AST Transpiler from Story/Arcangrove.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var Arcangrove = globalThis.Arcangrove = class Arcangrove {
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
    this.GravelynandVictoria();
    Core.SetOptions(false);
  }
  GravelynandVictoria() {
    if (Core.isCompletedBefore(3375)) {
      return;
    }
    this.LoC.Ledgermayne();
    this.LoC.Escherion();
    this.LoC.Vath();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3371, "arcangrove", "Chaos Sprites");
    this.Story.KillQuest(3372, "arcangrove", "Gorillaphant");
    if (!this.Story.QuestProgression(3373)) {
      Core.EnsureAccept(3373);
      Core.GetMapItem(2505, 6, "arcangrove");
      Core.HuntMonster("arcangrove", "Seed Spitter", "Spitter Seed", 6);
      Core.EnsureComplete(3373);
    }
    this.Story.KillQuest(3374, "arcangrove", "Seed Spitter");
    this.Story.MapItemQuest(3375, "arcangrove", [2514, 2515, 2516, 2517]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Arcangrove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
