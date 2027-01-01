// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornReapersScythe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/MergeShops/ShadowrealmMerge.js");
if (typeof Include === "function") Include("Story/AgeofRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Other/MergeShops/YulgarsUndineMerge.js");
if (typeof Include === "function") Include("Hollowborn/MergeShops/DawnFortressMerge.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var HollowbornScythe = globalThis.HollowbornScythe = class HollowbornScythe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SRM() { return __singleton("ShadowrealmMerge"); }
  set SRM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SRM.BuyAllMerge("Hollowborn Reaper\u0027s Scythe");
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowbornScythe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
