// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/DrakelWarlord[Mem].cs
if (typeof Include === "function") Include("Other/MergeShops/DeathPitArenaRepMerge.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DrakelWarlord = globalThis.DrakelWarlord = class DrakelWarlord {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DPARM() { return __singleton("DeathPitArenaRepMerge"); }
  set DPARM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if ((Core.CheckInventory("Drakel Warlord") || !Core.IsMember)) {
      Core.Logger((Core.CheckInventory("Drakel Warlord") ? "You already own Drakel Warlord class." : "Membership is required for this class."));
      if (rankUpClass) {
        this.Adv.RankUpClass("Drakel Warlord");
      }
      return;
    }
    this.DPARM.BuyAllMerge("Drakel Warlord");
    if (rankUpClass) {
      this.Adv.RankUpClass("Drakel Warlord");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DrakelWarlord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
