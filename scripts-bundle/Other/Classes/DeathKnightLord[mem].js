// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/DeathKnightLord[mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Other/MergeShops/BonecastleTowerMerge.js");

var DeathKnightLord = globalThis.DeathKnightLord = class DeathKnightLord {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get ToD() { return __singleton("CoreToD"); }
  set ToD(_v) {}
  get BCM() { return __singleton("BonecastleTowerMerge"); }
  set BCM(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DKL();
    Core.SetOptions(false);
  }
  DKL(rankUpClass = true) {
    if (Core.CheckInventory("DeathKnight Lord")) {
      Core.Logger("DeathKnight Lord class is already owned");
      if (rankUpClass) {
        this.Adv.RankUpClass("DeathKnight Lord");
      }
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("The DeathKnight Lord is a member-only item. You will not be able to obtain it otherwise.");
      return;
    }
    this.BCM.BuyAllMerge("DeathKnight Lord");
    if (rankUpClass) {
      this.Adv.RankUpClass("DeathKnight Lord");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeathKnightLord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
