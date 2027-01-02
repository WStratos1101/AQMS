// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornLichKing/CoreHollowbornLichKing.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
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

var DraftlessRewards = globalThis.DraftlessRewards = { Soul_Fragment: 84835, Hollowborn_Undead_Warrior: 84873, Hollowborn_Underworld_Legacy_Horns: 84876, Hollowborn_Underworld_Legacy_Helm: 84877, All: 84878, None: 84879 };
var FlowStressRewards = globalThis.FlowStressRewards = { Lich_King_Fragment: 84836, Hollowborn_Legion_Champion: 84872, Hollowborn_Undead_Legacy_Horns: 84874, Hollowborn_Undead_Legacy_Helm: 84875, Hollowborn_Legion_Champion_Crest: 84878, Hollowborn_Soul_Eater_Blade: 84879, All: 84880, None: 84881 };
var CounterblowRewards = globalThis.CounterblowRewards = { Hollowborn_Soul_Eater_Blades: 84880, Hollowborn_Lich_Kings_Pride: 84882, Hollowborn_Lich_Kings_Morph: 84885, Hollowborn_Lich_Kings_Flaming_Skull: 84886, Hollowborn_Apocalypse_Flame: 84888, Hollowborn_Apocalypse_Flames: 84889, Altar_Of_the_Hollowborn_Caladbolg: 84901, Hollowborn_Shadow_of_the_Legion: 84919, All: 84920, None: 84921 };
var HeatTreatmentRewards = globalThis.HeatTreatmentRewards = { Hollowborn_Lich_King: 84881, Hollowborn_Lich_Kings_Horns: 84883, Hollowborn_Lich_Kings_Hood: 84884, Hollowborn_Lich_Kings_Cloak: 84887, All: 84888, None: 84889 };
var CoreHollowbornLichKing = globalThis.CoreHollowbornLichKing = class CoreHollowbornLichKing {
  constructor() {
    this.OptionsStorage = "HollowbornLichKing";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({})];
    this.DraftlessTurnin = 1;
    this.FlowStressTurnin = 1;
    this.HeatTreatmentTurnin = 1;
    this.CounterblowTurnin = 1;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get UndeadLegionMerge() { return __singleton("UndeadLegionMerge"); }
  set UndeadLegionMerge(_v) {}
  get AnotherOneBitesTheDust() { return __singleton("AnotherOneBitesTheDust"); }
  set AnotherOneBitesTheDust(_v) {}
  get HollowSoul() { return __singleton("HollowSoul"); }
  set HollowSoul(_v) {}
  get LetItBurn() { return __singleton("LetItBurn"); }
  set LetItBurn(_v) {}
  get CoreLR() { return __singleton("CoreLR"); }
  set CoreLR(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  GetAll() {
    Core.Logger("Startup may take a moment. Please be patient!");
    let getAllDrops = Bot.Config.Get("getAll");
    let BankAfter = Bot.Config.Get("BankAfter");
    let optionsLogged = false;
    let questDictionary = ({});
    let questOrder = ["Draftless", "Flow Stress", "Heat Treatment", "Counterblow"];
    for (const quest of __iter(questOrder)) {
      let questConfig = (((__c => __c == null ? null : __c.Get(quest))(Bot.Config)) ?? "");
      this.CheckReqs();
      if (!(!(questConfig) || String(questConfig).trim().length === 0)) {
        if (!optionsLogged) {
          Core.Logger(`Options Selected:\n${((questOrder || []).map((q => `	${String(q || "").replaceAll("_", " ")}: [${(((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").replaceAll("_", " "))(__c.Get(q))))(Bot.Config)) ?? "")}]`)) || []).join("\n")}`);
          (optionsLogged = true);
        }
        void (questDictionary[quest]);
        action();
        if (BankAfter) {
          Core.ToBank(Core.QuestRewards(order).Except("Soul Fragment", "Lich King Fragment"));
        }
      }
      Core.CancelRegisteredQuests();
    }
  }
  Draftless(rewardSelection = DraftlessRewards.All, completeOnce = false, quant = 1) {
    Core.Logger(((quant > 1) ? `~~Draftless~~[Farm Mode], Soul Fragment: ${(((__c => __c == null ? null : (((__c || []).find((x => (x.Name === "Soul Fragment"))) ?? null)?.Quantity))(Bot.Inventory.Items)) ?? 0)} / ${quant}` : "~~Draftless [Set/Story Mode]~~"));
    let rewards = Core.QuestRewards(9637).Except("Soul Fragment");
    let DraftlessReward = null;
    (DraftlessReward = rewardSelection);
    let shouldReturnEarly = ((((DraftlessReward === DraftlessRewards.None) || ((((quant > 1) && (DraftlessReward === DraftlessRewards.Soul_Fragment)) && Core.CheckInventory("Soul Fragment", quant)))) || (((((DraftlessReward !== DraftlessRewards.All) && (DraftlessReward !== DraftlessRewards.Soul_Fragment)) && Core.CheckInventory(DraftlessReward, false)) && !completeOnce))) || (((DraftlessReward === DraftlessRewards.All) && Core.CheckInventory(rewards, false))));
    if (shouldReturnEarly) {
      Core.Logger(((DraftlessReward === DraftlessRewards.Soul_Fragment) ? `Soul Fragment: ${(((__c => __c == null ? null : (((__c || []).find((x => (x.Name === "Soul Fragment"))) ?? null)?.Quantity))(Bot.Inventory.Items)) ?? 0)} / ${quant} Continuing` : "Conditions met to skip \u0060Draftless\u0060 quest."));
      return;
    }
    Core.AddDrop(rewards);
    Core.AddDrop("Soul Fragment");
    Core.Logger(`Reward Chosen: ${Bot.Config.Get("Draftless")}`);
    this.CheckReqs();
    while (!Bot.ShouldStop()) {
      if ((DraftlessReward === DraftlessRewards.All)) {
        for (const item of __iter(rewards)) {
          Core.Logger((Core.CheckInventory(item, false) ? `${item}: ✅` : `${item} ❌`));
        }
      }
      if ((DraftlessReward === DraftlessRewards.Soul_Fragment)) {
        Core.FarmingLogger("Soul Fragment", quant);
      }
      if ((((((DraftlessReward === DraftlessRewards.All) && Core.CheckInventory(rewards, false))) || (((DraftlessReward === DraftlessRewards.Soul_Fragment) && Core.CheckInventory("Soul Fragment", quant)))) || ((((DraftlessReward !== DraftlessRewards.All) && (DraftlessReward !== DraftlessRewards.Soul_Fragment)) && Core.CheckInventory(DraftlessReward, false))))) {
        break;
      }
      Core.EnsureAccept(9637);
      this.Legion.FarmLegionToken(100);
      this.Farm.BattleUnderB("Undead Energy", 50);
      this.HollowSoul.GetYaSoulsHeeeere(25);
      if (completeOnce) {
        Core.EnsureCompleteChoose(9637, rewards);
        Core.Logger(`Draftless quest completed x${this.DraftlessTurnin++}.`);
        break;
      } else {
        if ((((DraftlessReward === DraftlessRewards.All) && !Core.CheckInventory(rewards)) || ((DraftlessReward === DraftlessRewards.Soul_Fragment) && !Core.CheckInventory("Soul Fragment", quant)))) {
          if ((DraftlessReward === DraftlessRewards.Soul_Fragment)) {
            Core.EnsureComplete(9637, 84835);
          } else {
            Core.EnsureCompleteChoose(9637, rewards);
          }
          Core.Logger(`Draftless quest completed x${this.DraftlessTurnin++}.`);
        } else {
          if (((DraftlessReward !== DraftlessRewards.All) || (DraftlessReward !== DraftlessRewards.Soul_Fragment))) {
            Core.EnsureComplete(9637, DraftlessReward);
            Core.Logger(`Draftless quest completed x${this.DraftlessTurnin++}.`);
          }
        }
      }
      Bot.Wait.ForPickup("Soul Fragment");
    }
  }
  FlowStress(rewardSelection = FlowStressRewards.All, completeOnce = false, quant = 1) {
    Core.Logger(((quant > 1) ? `~~FlowStress~~[Farm Mode], Lich King Fragment: ${(((__c => __c == null ? null : (((__c || []).find((x => (x.Name === "Soul Fragment"))) ?? null)?.Quantity))(Bot.Inventory.Items)) ?? 0)} / ${quant}` : "~~FlowStress [Set/Story Mode]~~"));
    if (!Core.isCompletedBefore(9637)) {
      Core.Logger("Quest not unlocked [9638], doing \u0022Draftless\u0022");
      this.Draftless(true);
    }
    let rewards = Core.QuestRewards(9638).Except("Lich King Fragment");
    let FlowStressReward = null;
    (FlowStressReward = rewardSelection);
    let shouldReturnEarly = ((((((FlowStressReward === FlowStressRewards.All) && Core.CheckInventory(rewards, false))) || ((FlowStressReward === FlowStressRewards.None))) || ((((quant > 1) && (FlowStressReward === FlowStressRewards.Lich_King_Fragment)) && Core.CheckInventory("Lich King Fragment", quant)))) || (((((FlowStressReward !== FlowStressRewards.All) && (FlowStressReward !== FlowStressRewards.Lich_King_Fragment)) && Core.CheckInventory(FlowStressReward, quant)) && !completeOnce)));
    if (shouldReturnEarly) {
      Core.Logger(((FlowStressReward === FlowStressRewards.Lich_King_Fragment) ? `Lich King Fragment: ${(((__c => __c == null ? null : (((__c || []).find((x => (x.Name === "Soul Fragment"))) ?? null)?.Quantity))(Bot.Inventory.Items)) ?? 0)} / ${quant} Continuing` : "Conditions met to skip \u0060Flow Stress\u0060 quest."));
      return;
    }
    Core.AddDrop(rewards);
    Core.AddDrop("Lich King Fragment");
    Core.Logger(`Reward Chosen: ${FlowStressReward}`);
    this.CheckReqs();
    while (!Bot.ShouldStop()) {
      if ((FlowStressReward === FlowStressRewards.All)) {
        for (const item of __iter(rewards)) {
          Core.Logger((Core.CheckInventory(item, false) ? `${item}: ✅` : `${item} ❌`));
        }
      }
      if ((FlowStressReward === FlowStressRewards.Lich_King_Fragment)) {
        Core.FarmingLogger("Lich King Fragment", quant);
      }
      if ((((((FlowStressReward === FlowStressRewards.All) && Core.CheckInventory(rewards))) || (((FlowStressReward === FlowStressRewards.Lich_King_Fragment) && Core.CheckInventory("Lich King Fragment", quant)))) || ((((FlowStressReward !== FlowStressRewards.All) && (FlowStressReward !== FlowStressRewards.Lich_King_Fragment)) && Core.CheckInventory(FlowStressReward, false))))) {
        break;
      }
      Core.EnsureAccept(9638);
      this.Draftless(DraftlessRewards.Soul_Fragment, false, 6);
      this.AnotherOneBitesTheDust.SoulSand(1);
      this.Legion.FarmLegionToken(1000);
      if (completeOnce) {
        Core.EnsureCompleteChoose(9638, rewards);
        Core.Logger(`Flow Stress quest completed x${this.FlowStressTurnin++}.`);
        break;
      } else {
        if ((((FlowStressReward === FlowStressRewards.All) && !Core.CheckInventory(rewards)) || ((FlowStressReward === FlowStressRewards.Lich_King_Fragment) && !Core.CheckInventory("Lich King Fragment", quant)))) {
          if ((FlowStressReward === FlowStressRewards.Lich_King_Fragment)) {
            Core.EnsureComplete(9638, 84836);
          } else {
            Core.EnsureCompleteChoose(9638, rewards);
          }
          Core.Logger(`Flow Stress quest completed x${this.FlowStressTurnin++}.`);
        } else {
          if (((FlowStressReward !== FlowStressRewards.All) || (FlowStressReward !== FlowStressRewards.Lich_King_Fragment))) {
            Core.EnsureComplete(9638, FlowStressReward);
            Core.Logger(`Flow Stress quest completed x${this.FlowStressTurnin++}.`);
          }
        }
      }
      Bot.Wait.ForPickup("Lich King Fragment");
    }
  }
  HeatTreatment(rewardSelection = HeatTreatmentRewards.All, completeOnce = false, quant = 1) {
    Core.Logger(((quant > 1) ? "~~HeatTreatment~~[Farm Mode]" : "~~HeatTreatment [Set/Story Mode]~~"));
    if (!Core.isCompletedBefore(9638)) {
      Core.Logger("Quest not unlocked [9639], doing \u0022Flow Stress\u0022");
      this.FlowStress(true);
    }
    let rewards = Core.QuestRewards(9639);
    let HeatTreatmentReward = null;
    (HeatTreatmentReward = rewardSelection);
    let shouldReturnEarly = (((((HeatTreatmentReward === HeatTreatmentRewards.All) && Core.CheckInventory(rewards, false))) || ((HeatTreatmentReward === HeatTreatmentRewards.None))) || ((((HeatTreatmentReward !== HeatTreatmentRewards.All) && Core.CheckInventory(HeatTreatmentReward, quant)) && !completeOnce)));
    if (shouldReturnEarly) {
      Core.Logger("Conditions met to skip Heat Treatment quest.");
      return;
    }
    Core.AddDrop(rewards);
    Core.Logger(`Reward Chosen: ${HeatTreatmentReward}`);
    this.CheckReqs();
    while (!Bot.ShouldStop()) {
      if ((HeatTreatmentReward === HeatTreatmentRewards.All)) {
        for (const item of __iter(rewards)) {
          Core.Logger((Core.CheckInventory(item, false) ? `${item}: ✅` : `${item} ❌`));
        }
      }
      if (((((HeatTreatmentReward === HeatTreatmentRewards.All) && Core.CheckInventory(rewards))) || (((HeatTreatmentReward !== HeatTreatmentRewards.All) && Core.CheckInventory(HeatTreatmentReward, false))))) {
        break;
      }
      Core.EnsureAccept(9639);
      this.FlowStress(FlowStressRewards.Lich_King_Fragment, false, 6);
      this.Draftless(DraftlessRewards.Soul_Fragment, false, 24);
      this.LetItBurn.SoulEssence(1);
      this.Legion.FarmLegionToken(10000);
      if (completeOnce) {
        Core.EnsureCompleteChoose(9639, rewards);
        Core.Logger(`Heat Treatment quest completed x${this.HeatTreatmentTurnin++}.`);
        break;
      } else {
        if (((HeatTreatmentReward === HeatTreatmentRewards.All) && !Core.CheckInventory(rewards))) {
          Core.EnsureCompleteChoose(9639, rewards);
          Core.Logger(`Heat Treatment quest completed x${this.HeatTreatmentTurnin++}.`);
        } else {
          if ((HeatTreatmentReward !== HeatTreatmentRewards.All)) {
            Core.EnsureComplete(9639, HeatTreatmentReward);
            Core.Logger(`Heat Treatment quest completed x${this.HeatTreatmentTurnin++}.`);
          }
        }
      }
    }
  }
  Counterblow(rewardSelection, completeOnce = false, quant = 1) {
    if (!Core.isCompletedBefore(9639)) {
      Core.Logger("Quest not unlocked [9640], doing \u0022Heat Treatment\u0022");
      this.HeatTreatment(true);
    }
    let rewards = Core.QuestRewards(9640);
    let CounterblowReward = null;
    (CounterblowReward = rewardSelection);
    let shouldReturnEarly = (((((CounterblowReward === CounterblowRewards.All) && Core.CheckInventory(rewards, quant, false))) || ((CounterblowReward === CounterblowRewards.None))) || ((((CounterblowReward !== CounterblowRewards.All) && Core.CheckInventory(CounterblowReward, quant)) && !completeOnce)));
    if (shouldReturnEarly) {
      Core.Logger("Conditions met to skip Counterblow quest.");
      return;
    }
    Core.Logger(((((quant > 1) || (CounterblowReward !== CounterblowRewards.All))) ? "~~Counterblow~~[Farm Mode]" : "~~Counterblow [Set/Story Mode]~~"));
    Core.AddDrop(rewards);
    Core.Logger(`Reward Chosen: ${CounterblowReward}`);
    this.CheckReqs();
    while (!Bot.ShouldStop()) {
      if ((CounterblowReward === CounterblowRewards.All)) {
        for (const item of __iter(rewards)) {
          Core.Logger((Core.CheckInventory(item, false) ? `${item}: ✅` : `${item} ❌`));
        }
      }
      if (((((CounterblowReward === CounterblowRewards.All) && Core.CheckInventory(rewards))) || (((CounterblowReward !== CounterblowRewards.All) && Core.CheckInventory(CounterblowReward, false))))) {
        break;
      }
      Core.EnsureAccept(9640);
      this.FlowStress(FlowStressRewards.Lich_King_Fragment, false, 12);
      this.Draftless(DraftlessRewards.Soul_Fragment, false, 36);
      this.LetItBurn.SoulEssence(3);
      this.CoreLR.ConquestWreath(4);
      this.CoreLR.ExaltedCrown(4);
      this.CoreLR.RevenantSpellscroll(4);
      if (completeOnce) {
        Core.EnsureCompleteChoose(9640, rewards);
        Core.Logger(`Counterblow quest completed x${this.CounterblowTurnin++}.`);
        break;
      } else {
        if (((CounterblowReward === CounterblowRewards.All) && !Core.CheckInventory(rewards))) {
          Core.EnsureCompleteChoose(9640, rewards);
          Core.Logger(`Counterblow quest completed x${this.CounterblowTurnin++}.`);
        } else {
          if ((CounterblowReward !== CounterblowRewards.All)) {
            Core.EnsureComplete(9640, CounterblowReward);
            Core.Logger(`Counterblow quest completed x${this.CounterblowTurnin++}.`);
          }
        }
      }
    }
  }
  CheckReqs() {
    this.Farm.Experience(95);
    this.Legion.JoinLegion();
    if (!Core.CheckInventory("Undead Champion")) {
      this.Adv.BuyItem("underworld", 216, "Undead Champion");
    }
    if (!Core.CheckInventory("Ultimate Lich King")) {
      this.UndeadLegionMerge.BuyAllMerge("Ultimate Lich King");
    }
    if (!Core.CheckInventory("Ultimate Lich King Helm")) {
      this.UndeadLegionMerge.BuyAllMerge("Ultimate Lich King Helm");
    }
    if (!Core.CheckInventory(55157)) {
      this.HB.HardcoreContract();
    }
  }
};
CoreHollowbornLichKing.DraftlessRewards = DraftlessRewards;
CoreHollowbornLichKing.prototype.DraftlessRewards = DraftlessRewards;
CoreHollowbornLichKing.FlowStressRewards = FlowStressRewards;
CoreHollowbornLichKing.prototype.FlowStressRewards = FlowStressRewards;
CoreHollowbornLichKing.CounterblowRewards = CounterblowRewards;
CoreHollowbornLichKing.prototype.CounterblowRewards = CounterblowRewards;
CoreHollowbornLichKing.HeatTreatmentRewards = HeatTreatmentRewards;
CoreHollowbornLichKing.prototype.HeatTreatmentRewards = HeatTreatmentRewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowbornLichKing();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
