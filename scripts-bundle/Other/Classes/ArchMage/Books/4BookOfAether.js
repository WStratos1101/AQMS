// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ArchMage/Books/4BookOfAether.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Other/Classes/ArchMage/CoreArchMage.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/DarkCarnax.js");

var BookOfAether = globalThis.BookOfAether = class BookOfAether {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ArchMage";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get AM() { return __singleton("CoreArchMage"); }
  set AM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.AM.BookOfAether();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BookOfAether();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
