// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/PirateClass.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/BlazeBeardStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/MergeShops/BlazeBeardMerge.js");

var PirateClass = globalThis.PirateClass = class PirateClass {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BBM() { return __singleton("BlazebeardMerge"); }
  set BBM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPirate();
    Core.SetOptions(false);
  }
  GetPirate(rankUpClass = true) {
    if (Core.CheckInventory(["Classic Pirate", "Pirate"], true)) {
      if (rankUpClass) {
        this.Adv.RankUpClass((Core.CheckInventory("Classic Pirate") ? "Classic Pirate" : "Pirate"));
      }
      return;
    }
    if (!Core.isSeasonalMapActive("blazebeard")) {
      return;
    }
    this.TinyStory();
    this.BBM.BuyAllMerge("Pirate");
    if (rankUpClass) {
      this.Adv.RankUpClass("Pirate");
    }
  }
  TinyStory() {
    if (!Core.CheckInventory("Pirate")) {
      if (!Core.isCompletedBefore(31)) {
        if (!Core.isCompletedBefore(28)) {
          Core.EnsureAccept(28);
          Core.HuntMonster("pirates", "Shark Bait", "Pirate Key", true);
          Core.GetMapItem(19, 1, "pirates");
          Core.EnsureComplete(28);
        }
        if (!Core.isCompletedBefore(29)) {
          Core.EnsureAccept(29);
          Core.HuntMonster("pirates", "Fishman Soldier", "Fish Scale", 9);
          Core.EnsureComplete(29);
        }
        if (!Core.isCompletedBefore(30)) {
          Core.EnsureAccept(30);
          Core.HuntMonster("pirates", "Fishwing", "Fish Wings", 6);
          Core.EnsureComplete(30);
        }
      }
      Core.AddDrop("Pirate");
      Core.EnsureAccept(31);
      Core.KillMonster("Pirates", "Mast", "Left", "Fishwing", "Map Fragment", 5);
      Core.EnsureComplete(31);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PirateClass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
