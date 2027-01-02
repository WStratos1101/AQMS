// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/CavernCelestite.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");

var CavernCelestite = globalThis.CavernCelestite = class CavernCelestite {
  constructor() {
    this.OptionsStorage = "CavernCelestite";
    this.DontPreconfigure = true;
    this.Options = [];
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  GetMaxStack() {
    return (((__c => __c == null ? null : (((__c.Rewards || []).find((reward => reward.Name.Equals("Cavern Celestite"))) ?? null)?.MaxStack))(Bot.Quests.EnsureLoad(939))) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.BLOD.SoulSearching("Cavern Celestite", Bot.Config.Get("Quantity"), false);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CavernCelestite();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
