// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/AllFrostvalMergeShops.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/BowJanglesMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/CarolingMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/FimbulTombMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/WinterHorrorWarRewardsMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/UnsungNecropolisMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/SnowviewMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/SnowviewRaceMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/SkadePassMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/HuntressMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/HelsgroveMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/GundaharsStashMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/GlacialTombMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/FrozenSoulMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/FrostvalgalaMerge.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/CapellasWardrobeShop.js");

var AllFrostvalMergeShops = globalThis.AllFrostvalMergeShops = class AllFrostvalMergeShops {
  constructor() {
    this.OptionsStorage = "AllFrostvalMergeShops";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this._merges = [["Bow Jangles", (mode => __singleton("BowJanglesMerge").BuyAllMerge(mode))], ["Caroling", (mode => __singleton("CarolingMerge").BuyAllMerge(mode))], ["Fimbul Tomb", (mode => __singleton("FimbulTombMerge").BuyAllMerge(mode))], ["Winter Horror War", (mode => __singleton("WinterHorrorWarRewardsMerge").BuyAllMerge(mode))], ["Unsung Necropolis", (mode => __singleton("UnsungNecropolisMerge").BuyAllMerge(mode))], ["Snowview", (mode => __singleton("SnowviewMerge").BuyAllMerge(mode))], ["Snowview Race", (mode => __singleton("SnowviewRaceMerge").BuyAllMerge(mode))], ["SkadePass", (mode => __singleton("SkadePassMerge").BuyAllMerge(mode))], ["Huntress", (mode => __singleton("HuntressMerge").BuyAllMerge(mode))], ["Helsgrove", (mode => __singleton("HelsgroveMerge").BuyAllMerge(mode))], ["Gundahar\u0027s Stash", (mode => __singleton("GundaharsStashMerge").BuyAllMerge(mode))], ["Glacial Tomb", (mode => __singleton("GlacialTombMerge").BuyAllMerge(mode))], ["Frozen Soul", (mode => __singleton("FrozenSoulMerge").BuyAllMerge(mode))], ["Frostvalgala", (mode => __singleton("FrostvalgalaMerge").BuyAllMerge(mode))], ["CapellasWardrobeShop", (mode => __singleton("CapellasWardrobeShop").BuyAllMerge(mode))]];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    let acOnly = Bot.Config.Get("acOnly");
    let mode = (acOnly ? mergeOptionsEnum.acOnly : mergeOptionsEnum.all);
    this.DoAllMerges(mode);
    Core.SetOptions(false);
  }
  DoAllMerges(option) {
    for (const [name, run] of __iter(this._merges)) {
      Core.Logger(`Starting ${name} Merge Shop`);
      run(option);
      Core.Logger(`Finished ${name} Merge Shop`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AllFrostvalMergeShops();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
