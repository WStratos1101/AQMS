// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornLichKing/MaxLichKingFragments.cs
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

var LichKingFragment = globalThis.LichKingFragment = class LichKingFragment {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get sHBLK() { return __singleton("CoreHollowbornLichKing"); }
  set sHBLK(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.OneTimeMessage("Warning", "this script will **NOT** stop till you manaully stop it.");
    this.sHBLK.FlowStress(CoreHollowbornLichKing.FlowStressRewards.Lich_King_Fragment, false, 10001);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LichKingFragment();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
