// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/3MuddledPast.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/1InTheFiendsShadow.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/2FiendsPurgatory.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Nation/Various/ShadowLegacyofNulgath.js");

var MuddledPast = globalThis.MuddledPast = class MuddledPast {
  constructor() {
    this.QuestID = 10791;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get HSoul() { return __singleton("HollowSoul"); }
  set HSoul(_v) {}
  get FP() { return __singleton("FiendsPurgatory"); }
  set FP(_v) {}
  get HOB() { return __singleton("HollowbornOblivionBlade"); }
  set HOB(_v) {}
  get SLoN() { return __singleton("ShadowLegacyofNulgath"); }
  set SLoN(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get ITFS() { return __singleton("InTheFiendsShadow"); }
  set ITFS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoMuddledPast();
    Core.SetOptions(false);
  }
  DoMuddledPast(QuestOnly = false) {
    if ((QuestOnly && Core.isCompletedBefore(this.QuestID))) {
      Core.Logger("\u0022Muddle Past\u0022 Already complete");
      return;
    }
    if (!Core.isCompletedBefore(this.QuestID)) {
      Core.Logger("Completing previous quest *once*");
      this.FP.Purgatory(FiendsPurgatory.Rewards.None, true);
    }
    this.HOB.GetBlade();
    this.HB.HardcoreContract();
    Bot.Drops.Add(Core.QuestRewards(this.QuestID));
    if (QuestOnly) {
      Core.EnsureAccept(this.QuestID);
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.None, false, true, 50);
      this.Adv.BuyItem("tercessuinotlim", 68, "Fiend Cloak of Nulgath");
      this.SLoN.GetSLoN();
      this.HSoul.GetYaSoulsHeeeere(50);
      this.Nation.FarmTaintedGem(350);
      this.Nation.FarmDarkCrystalShard(150);
      this.Nation.FarmDiamondofNulgath(700);
      this.Nation.FarmGemofNulgath(150);
      Core.EnsureComplete(this.QuestID);
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Core.InitializeWithRetries((() => Core.QuestRewards(this.QuestID)))))) {
      Core.EnsureAccept(this.QuestID);
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.None, false, true, 50);
      this.Adv.BuyItem("tercessuinotlim", 68, "Fiend Cloak of Nulgath");
      this.SLoN.GetSLoN();
      this.HSoul.GetYaSoulsHeeeere(50);
      this.Nation.FarmTaintedGem(350);
      this.Nation.FarmDarkCrystalShard(150);
      this.Nation.FarmDiamondofNulgath(700);
      this.Nation.FarmGemofNulgath(150);
      Core.EnsureComplete(this.QuestID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MuddledPast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
