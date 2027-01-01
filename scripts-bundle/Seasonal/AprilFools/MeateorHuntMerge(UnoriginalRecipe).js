// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/MeateorHuntMerge(UnoriginalRecipe).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AprilFools/MeateorHunt.js");

var MeateorHuntMerge = globalThis.MeateorHuntMerge = class MeateorHuntMerge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get MH() { return __singleton("MeateorHunt"); }
  set MH(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetUnoriginalRecipe();
    Core.SetOptions(false);
  }
  GetUnoriginalRecipe(Quant = 300) {
    if (!Core.isSeasonalMapActive("MeateorTown")) {
      return;
    }
    if (Core.CheckInventory("Unoriginal Recipe", Quant)) {
      return;
    }
    Core.AddDrop("Unoriginal Recipe");
    this.MH.StoryLine();
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unoriginal Recipe", Quant))) {
      Core.EnsureAccept(8629);
      Core.HuntMonster("BattleFowl", "Egg-stremis", "Egg-Streme Drumstick", true);
      Core.HuntMonster("BattleonTown", "ChickenCow", "ChickenCow Wings");
      Core.HuntMonster("BattleFowl", "Zeuster Projection", "Zeuster\u0027s Thigh");
      Core.HuntMonster("BattleFowl", "Sabertooth Chicken", "Chick-N-Nuggets", 10);
      Core.EnsureComplete(8629);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MeateorHuntMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
