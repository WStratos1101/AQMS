// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/5RolesUnreversed.cs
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
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/4TugandPull.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Nation/Various/ShadowLegacyofNulgath.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");

var Rewards = globalThis.Rewards = { All: 0, Hollowborn_Hood_of_Nulgath: 101890, Hollowborn_Legacy_of_Nulgath_Horns: 101892, Hollowborn_Skull_of_Nulgath: 101894, Dual_Hollowborn_Spear_of_Nulgath: 101897, Dual_Hollowborn_Phoenix_Blade_of_Nulgath: 101901, Dual_Hollowborn_Overfiend_Blade_of_Nulgath: 101903, Dual_Hollowborn_DragonBlade_of_Nulgath: 101905, Dual_Hollowborn_Void_Sword: 101907, Dual_Hollowborn_Soulreaper_of_Nulgath: 101909, Hollowborn_Hands_of_Nulgath: 101917, Hollowborn_Mini_Nulgath_Battle_Pet: 101922, Hollowborn_Nulgath_Larvae: 101923, Hollowborn_Void_Orb: 101927, Hollowborn_Shadow_Morph_of_the_Oversoul: 101928, None: -1 };
var RolesUnreversed = globalThis.RolesUnreversed = class RolesUnreversed {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "RolesUnreversed";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.QuestID = 10793;
    this.SelectableRewards = ["Hollowborn Hood of Nulgath", "Hollowborn Legacy of Nulgath Horns", "Hollowborn Skull of Nulgath", "Dual Hollowborn Spear of Nulgath", "Dual Hollowborn Phoenix Blade of Nulgath", "Dual Hollowborn Overfiend Blade of Nulgath", "Dual Hollowborn DragonBlade of Nulgath", "Dual Hollowborn Void Sword", "Dual Hollowborn Soulreaper of Nulgath", "Hollowborn Hands of Nulgath", "Hollowborn Mini-Nulgath Battle Pet", "Hollowborn Nulgath Larvae", "Hollowborn Void Orb", "Hollowborn Shadow Morph of the Oversoul"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HSoul() { return __singleton("HollowSoul"); }
  set HSoul(_v) {}
  get TaP() { return __singleton("TugandPull"); }
  set TaP(_v) {}
  get HOB() { return __singleton("HollowbornOblivionBlade"); }
  set HOB(_v) {}
  get NDW() { return __singleton("NulgathDemandsWork"); }
  set NDW(_v) {}
  get SLoN() { return __singleton("ShadowLegacyofNulgath"); }
  set SLoN(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRolesUnreversed();
    Core.SetOptions(false);
  }
  DoRolesUnreversed(reward = Rewards.All, QuestOnly = false) {
    if ((reward === Rewards.None)) {
      return;
    }
    if (!Core.isCompletedBefore(this.QuestID)) {
      Core.Logger("Completing previous quest *once*");
      this.TaP.DoTugandPull(true);
    }
    let chosenRewardNames = [];
    let chosenRewardIds = [];
    if (!QuestOnly) {
      if ((reward === Rewards.All)) {
        let allRewards = [];
        (chosenRewardNames = []);
        (chosenRewardIds = []);
      } else {
        (chosenRewardNames = [this.GetRewardName(reward)]);
        (chosenRewardIds = [reward]);
      }
    }
    if ((!QuestOnly && Core.CheckInventory(chosenRewardNames))) {
      return;
    }
    if ((QuestOnly && Core.isCompletedBefore(this.QuestID))) {
      return;
    }
    this.HB.HardcoreContract();
    Core.AddDrop(Core.QuestRewards(this.QuestID));
    if (QuestOnly) {
      this.HB.FreshSouls(5, 50);
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(chosenRewardNames))) {
      Core.EnsureAccept(this.QuestID);
      this.HB.FreshSouls(5, 50);
      if ((reward === Rewards.All)) {
        Core.EnsureCompleteChoose(this.QuestID, chosenRewardNames);
      } else {
        Core.EnsureComplete(this.QuestID, chosenRewardIds[0]);
      }
    }
  }
  GetRewardName(reward) {
    return ((reward === Rewards.Hollowborn_Mini_Nulgath_Battle_Pet) ? "Hollowborn Mini-Nulgath Battle Pet" : String(String(reward) || "").replaceAll("_", " "));
  }
};
RolesUnreversed.Rewards = Rewards;
RolesUnreversed.prototype.Rewards = Rewards;
RolesUnreversed.GetRewardName = (...__a) => __singleton("RolesUnreversed").GetRewardName(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RolesUnreversed();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
