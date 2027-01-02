// Transpiled by AQMS Roslyn AST Transpiler from Evil/NSoD/VoidAuras/GatheringUnstableEssences.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");

var GatheringUnstableEssences = globalThis.GatheringUnstableEssences = class GatheringUnstableEssences {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.NSoD.GatheringUnstableEssences();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GatheringUnstableEssences();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
