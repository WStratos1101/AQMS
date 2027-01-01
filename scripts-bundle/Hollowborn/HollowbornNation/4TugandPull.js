// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/4TugandPull.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/1InTheFiendsShadow.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/2FiendsPurgatory.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/3MuddledPast.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Nation/Various/ShadowLegacyofNulgath.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Nation/Various/EnchantedNulgathNationHouse.js");

var TugandPull = globalThis.TugandPull = class TugandPull {
  constructor() {
    this.QuestID = 10792;
    this.Rewards = ["Hollowborn Legacy of Nulgath", "Hollowborn Legacy of Nulgath Hood", "Hollowborn Cloak of Nulgath", "Hollowborn Spear of Nulgath", "Hollowborn Fiend Cloak of Nulgath", "Hollowborn Oblivion Blade Battle Pet"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HSoul() { return __singleton("HollowSoul"); }
  set HSoul(_v) {}
  get FP() { return __singleton("FiendsPurgatory"); }
  set FP(_v) {}
  get HOB() { return __singleton("HollowbornOblivionBlade"); }
  set HOB(_v) {}
  get SLoN() { return __singleton("ShadowLegacyofNulgath"); }
  set SLoN(_v) {}
  get MP() { return __singleton("MuddledPast"); }
  set MP(_v) {}
  get ITFS() { return __singleton("InTheFiendsShadow"); }
  set ITFS(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get NDW() { return __singleton("NulgathDemandsWork"); }
  set NDW(_v) {}
  get CVHL() { return __singleton("CoreVHL"); }
  set CVHL(_v) {}
  get Jug() { return __singleton("JuggernautItemsofNulgath"); }
  set Jug(_v) {}
  get ennh() { return __singleton("EnhancedNulgathNationHouse"); }
  set ennh(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoTugandPull();
    Core.SetOptions(false);
  }
  DoTugandPull(QuestOnly = false) {
    if ((QuestOnly && Core.isCompletedBefore(10792))) {
      Core.Logger("\u0022Tug and Pull\u0022 Already complete");
      return;
    }
    if (!Core.isCompletedBefore(10791)) {
      Core.Logger("Completing previous quest *once*");
      this.MP.DoMuddledPast(true);
    }
    this.Jug.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Nulgath_Armor);
    this.Jug.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Battlefiend_Blade_of_Nulgath);
    this.GetNulgathHouseGuest();
    this.HB.HardcoreContract();
    Core.AddDrop(this.Rewards);
    if (QuestOnly) {
      Core.EnsureAccept(this.QuestID);
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.None, false, true, 100);
      this.NDW.NDWQuest(["Archfiend Essence Fragment"], 4);
      this.CVHL.VHLChallenge(8, false);
      this.EnsureMortalCoil();
      if (Core.CheckInventory("The Mortal Coil")) {
        Core.EnsureComplete(this.QuestID);
      } else {
        Core.Logger("Could not obtain \u0022The Mortal Coil\u0022 from Nulgath; stopping before completing Tug and Pull.", true, true);
      }
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Core.InitializeWithRetries((() => Core.QuestRewards(this.QuestID)))))) {
      Core.EnsureAccept(this.QuestID);
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.None, false, true, 100);
      this.NDW.NDWQuest(["Archfiend Essence Fragment"], 4);
      this.CVHL.VHLChallenge(8, false);
      this.EnsureMortalCoil();
      if (Core.CheckInventory("The Mortal Coil")) {
        Core.EnsureComplete(this.QuestID);
      } else {
        Core.Logger("Could not obtain \u0022The Mortal Coil\u0022 from Nulgath; stopping before completing Tug and Pull.", true, true);
      }
    }
  }
  EnsureMortalCoil() {
    if (Core.CheckInventory("The Mortal Coil")) {
      return;
    }
    Core.EquipClass(ClassType.Dodge);
    Core.HuntMonster("tercessuinotlim", "Nulgath", "The Mortal Coil", false);
  }
  GetNulgathHouseGuest() {
    if (Core.CheckInventory("Nulgath House Guest")) {
      Core.Logger(`All rewards already owned`);
      return;
    }
    this.ennh.GetENNH();
    Core.AddDrop("Nulgath House Guest");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Nulgath House Guest"))) {
      Core.EnsureAccept(5661);
      this.Nation.Supplies("Unidentified 4");
      this.Nation.FarmTaintedGem(1);
      this.Nation.FarmDarkCrystalShard(1);
      this.Nation.EssenceofNulgath(1);
      this.Nation.FarmGemofNulgath(1);
      Core.EnsureComplete(5661);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TugandPull();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
