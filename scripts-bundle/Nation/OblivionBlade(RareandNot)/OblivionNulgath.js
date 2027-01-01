// Transpiled by AQMS Roslyn AST Transpiler from Nation/OblivionBlade(RareandNot)/OblivionNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/OblivionBlade(RareandNot)/CoreOblivionBladeofNulgath.js");

var OblivionNulgathRewards = globalThis.OblivionNulgathRewards = { Unidentified_13: 0, Tainted_Gem: 1, Dark_Crystal_Shard: 2, Diamond_of_Nulgath: 3, Totem_of_Nulgath: 4, Gem_of_Nulgath: 5, Blood_Gem_of_the_Archfiend: 6 };
var OblivionNulgath = globalThis.OblivionNulgath = class OblivionNulgath {
  constructor() {
    this.OptionsStorage = "TheDarkDeal";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get COBoN() { return __singleton("CoreOblivionBladeofNulgath"); }
  set COBoN(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.COBoN.OblivionNulgath((((__c => __c == null ? null : __c.Get("Reward"))(Bot.Config)) ?? ""), (((__c => __c == null ? null : __c.Get("Quanity"))(Bot.Config)) ?? null));
    Core.SetOptions(false);
  }
};
OblivionNulgath.OblivionNulgathRewards = OblivionNulgathRewards;
OblivionNulgath.prototype.OblivionNulgathRewards = OblivionNulgathRewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OblivionNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
