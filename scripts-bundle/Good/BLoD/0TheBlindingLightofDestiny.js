// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/0TheBlindingLightofDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var TheBlindingLightofDestiny = globalThis.TheBlindingLightofDestiny = class TheBlindingLightofDestiny {
  constructor() {
    this.OptionsStorage = "BLOD_options";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.BLOD.BlindingLightOfDestiny(Bot.Config.Get("BLODMethod"));
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheBlindingLightofDestiny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
