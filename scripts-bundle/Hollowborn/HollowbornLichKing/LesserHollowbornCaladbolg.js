// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornLichKing/LesserHollowbornCaladbolg.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornLichKing/CoreHollowbornLichKing.js");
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

var LesserHollowbornCaladbolg = globalThis.LesserHollowbornCaladbolg = class LesserHollowbornCaladbolg {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreHollowbornLichKing() { return __singleton("CoreHollowbornLichKing"); }
  set CoreHollowbornLichKing(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLHC();
    Core.SetOptions(false);
  }
  GetLHC() {
    if (Core.CheckInventory(85029, false)) {
      return;
    }
    Core.AddDrop("Lesser Hollowborn Caladbolg", "Darkon\u0027s Receipt", "Ingredients?", "Hollow Soul");
    this.CoreHollowbornLichKing.Counterblow(this.CoreHollowbornLichKing.CounterblowRewards.Altar_Of_the_Hollowborn_Caladbolg);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(7325, 9665);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(85029))) {
      Core.HuntMonster("doomvault", "Binky", "Dark Unicorn Rib", false, false);
    }
    Core.CancelRegisteredQuests();
    Core.Logger("RNG gods have smiled upon you! Banking the weapon.");
    Core.ToBank("Lesser Hollowborn Caladbolg");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LesserHollowbornCaladbolg();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
