// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornLichKing/4Counterblow.cs
if (typeof Include === "function") Include("Hollowborn/HollowbornLichKing/CoreHollowbornLichKing.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Legion/MergeShops/UndeadLegionMerge.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/LetitBurn(SoulEssence).js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");

var HBLK4 = globalThis.HBLK4 = class HBLK4 {
  constructor() {
    this.OptionsStorage = this.sHBLK.OptionsStorage;
    this.DontPreconfigure = true;
    this.Options = this.sHBLK.Options;
    this.Bot = Bot;
    this.Core = Core;
  }
  get sHBLK() { return __singleton("CoreHollowbornLichKing"); }
  set sHBLK(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.sHBLK.Counterblow(CoreHollowbornLichKing.CounterblowRewards.All);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HBLK4();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
