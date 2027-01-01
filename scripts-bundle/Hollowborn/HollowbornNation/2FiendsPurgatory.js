// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/2FiendsPurgatory.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/1InTheFiendsShadow.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");

var Rewards = globalThis.Rewards = { All: 0, Hollowborn_Ungodly_Reavers_of_Nulgath: 1, Hollowborn_Phoenix_Blade_of_Nulgath: 2, Hollowborn_Overfiend_Blade_of_Nulgath: 3, Hollowborn_DragonBlade_of_Nulgath: 4, None: 5 };
var FiendsPurgatory = globalThis.FiendsPurgatory = class FiendsPurgatory {
  constructor() {
    this.QuestID = 10790;
    this.RequiredItems = ["DragonFire of Nulgath", "Crimson Plate of Nulgath", "Crimson Face Plate of Nulgath", "Ungodly Reavers of Nulgath", "Crystal Phoenix Blade of Nulgath", "Overfiend Blade of Nulgath", "Dark Makai of Nulgath"];
    this.SelectableRewards = ["Hollowborn Ungodly Reavers of Nulgath", "Hollowborn Phoenix Blade of Nulgath", "Hollowborn Overfiend Blade of Nulgath", "Hollowborn DragonBlade of Nulgath"];
    this.RandomRewards = ["Hollowborn Makai Pet", "Hollowborn Makai Battle Pet", "Hollowborn Hooded Makai Pet"];
    this.DontPreconfigure = true;
    this.OptionsStorage = "FiendsPurgatory";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Jug() { return __singleton("JuggernautItemsofNulgath"); }
  set Jug(_v) {}
  get ITFS() { return __singleton("InTheFiendsShadow"); }
  set ITFS(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.RequiredItems || [])));
    Core.SetOptions();
    this.Purgatory(Bot.Config.Get("RewardSelect"));
    Core.SetOptions(false);
  }
  Purgatory(reward = Rewards.All, QuestOnly = false) {
    const __self = this;
    if (!Core.isCompletedBefore(10789)) {
      Core.Logger("Doing Require previous quest");
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.None, true, false);
    }
    let chosenReward = [];
    if (!QuestOnly) {
      (chosenReward = ((reward === Rewards.All) ? [] : [String(String(reward) || "").replaceAll("_", " ")]));
    }
    function HasReward() {
      if (QuestOnly) {
        return true;
      }
      if ((chosenReward.length === 0)) {
        return true;
      }
      return ((reward === Rewards.All) ? (chosenReward || []).every((x => Core.CheckInventory(x))) : Core.CheckInventory(chosenReward));
    }
    if ((!QuestOnly && HasReward())) {
      return;
    }
    if ((QuestOnly && Core.isCompletedBefore(this.QuestID))) {
      return;
    }
    this.EnsureRequirements();
    Core.AddDrop(["Void Soul"]);
    if (QuestOnly) {
      let rewards = [];
      if ((rewards.length === 0)) {
        Core.Logger(`No rewards found for quest ${this.QuestID} *or* Quest !Failed! to load, skipping.`);
        return;
      }
      Core.EnsureAccept(this.QuestID);
      Bot.Quests.UpdateQuest(10030);
      Core.HuntMonster("deleuzetundra", "Blighted Zubami", "Blighted Zubami Badge", false);
      Core.HuntMonster("voidsalek", "Salek Sprayer", "Spoil of Salek", false);
      Core.HuntMonster("voidnerfkitten", "Sarah the Nerfkitten", "Sarah\u0027s Souvenir", false);
      Core.EnsureCompleteChoose(this.QuestID, [(((rewards || []).find((x => !Core.CheckInventory(x))) ?? null) ?? ((rewards || [])[0] ?? null))]);
      return;
    }
    Bot.Quests.UpdateQuest(10030);
    while ((!Bot.ShouldStop() && !HasReward())) {
      Core.EnsureAccept(this.QuestID);
      Core.HuntMonster("deleuzetundra", "Blighted Zubami", "Blighted Zubami Badge", false);
      Core.HuntMonster("voidsalek", "Salek Sprayer", "Spoil of Salek", false);
      Core.HuntMonster("voidnerfkitten", "Sarah the Nerfkitten", "Sarah\u0027s Souvenir", false);
      Core.EnsureCompleteChoose(this.QuestID, chosenReward);
    }
  }
  EnsureRequirements() {
    this.JugItem("Ungodly Reavers of Nulgath", JuggernautItemsofNulgath.RewardsSelection.Ungodly_Reavers_of_Nulgath);
    this.JugItem("Crystal Phoenix Blade of Nulgath", JuggernautItemsofNulgath.RewardsSelection.Crystal_Phoenix_Blade_of_Nulgath);
    this.JugItem("Overfiend Blade of Nulgath", JuggernautItemsofNulgath.RewardsSelection.Overfiend_Blade_of_Nulgath);
    this.JugItem("Dark Makai of Nulgath", JuggernautItemsofNulgath.RewardsSelection.Dark_Makaiof_Nulgath);
    this.TwistedItem("DragonFire of Nulgath", 1316);
    this.TwistedItem("Crimson Plate of Nulgath", 4695);
    this.TwistedItem("Crimson Face Plate of Nulgath", 4961);
    this.HB.HardcoreContract();
  }
  JugItem(itemName, selection) {
    if (Core.CheckInventory(itemName)) {
      return;
    }
    Core.Logger(`Missing acceptance requirement "${itemName}", farming it.`);
    this.Jug.JuggItems(selection);
  }
  TwistedItem(itemName, itemID) {
    if (Core.CheckInventory(itemName)) {
      return;
    }
    Core.Logger(`Missing acceptance requirement "${itemName}", farming it.`);
    Core.EquipClass(ClassType.Farm);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(itemName))) {
      Core.EnsureAccept(765);
      this.Nation.FarmTotemofNulgath(3);
      Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
      Core.EnsureComplete(765, itemID);
    }
  }
};
FiendsPurgatory.Rewards = Rewards;
FiendsPurgatory.prototype.Rewards = Rewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendsPurgatory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
