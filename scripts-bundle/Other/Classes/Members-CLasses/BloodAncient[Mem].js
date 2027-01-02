// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/BloodAncient[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Safiria[Member].js");
if (typeof Include === "function") Include("Other/MergeShops/BloodAncientMerge.js");

var BloodAncient = globalThis.BloodAncient = class BloodAncient {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BAM() { return __singleton("BloodAncientMerge"); }
  set BAM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetBAnc();
    Core.SetOptions(false);
  }
  GetBAnc(rankUpClass = true) {
    if ((Core.CheckInventory("Blood Ancient") || !Core.IsMember)) {
      Core.Logger((Core.CheckInventory("Blood Ancient") ? "You already own Blood Ancient class." : "Membership is required for this class."));
      if ((rankUpClass && Core.IsMember)) {
        this.Adv.RankUpClass("Blood Ancient");
      }
      return;
    }
    this.BAM.BuyAllMerge("Blood Ancient");
    if (rankUpClass) {
      this.Adv.RankUpClass("Blood Ancient");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodAncient();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
