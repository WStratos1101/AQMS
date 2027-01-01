// Transpiled by AQMS Roslyn AST Transpiler from Nation/OblivionBlade(RareandNot)/DiamondsofNulgathSale.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/OblivionBlade(RareandNot)/CoreOblivionBladeofNulgath.js");

var DiamondsofNulgathSale = globalThis.DiamondsofNulgathSale = class DiamondsofNulgathSale {
  constructor() {
    this.OptionsStorage = "DiamondsofNulgathSale";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get COBoN() { return __singleton("CoreOblivionBladeofNulgath"); }
  set COBoN(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.COBoN.DiamondsofNulgathSale((((__c => __c == null ? null : __c.Get("DiamondQuant"))(Bot.Config)) ?? null));
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DiamondsofNulgathSale();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
