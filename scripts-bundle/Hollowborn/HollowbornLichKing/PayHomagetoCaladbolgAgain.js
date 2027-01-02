// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornLichKing/PayHomagetoCaladbolgAgain.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornLichKing/CoreHollowbornLichKing.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Legion/MergeShops/UndeadLegionMerge.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Legion/Various/Caladbolg.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/LetitBurn(SoulEssence).js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");

var PayHomagetoCaladbolgAgain = globalThis.PayHomagetoCaladbolgAgain = class PayHomagetoCaladbolgAgain {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get CoreHollowbornLichKing() { return __singleton("CoreHollowbornLichKing"); }
  set CoreHollowbornLichKing(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  get Caladbolg() { return __singleton("Caladbolg"); }
  set Caladbolg(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if (((Core.EnsureLoad(9641).Rewards || []).every((reward => Core.CheckInventory(reward.Name, false))) || !Core.CheckInventory("Altar Of the Hollowborn Caladbolg"))) {
      Core.Logger((!Core.CheckInventory("Altar Of the Hollowborn Caladbolg") ? "This bot requires you to have a \u0022Altar Of the Hollowborn Caladbolg\u0022. Stopping the bot." : "All rewards owned, stopping the bot"));
      return;
    }
    let RewardOptions = Core.EnsureLoad(9641).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    this.Caladbolg.GetCaladbolg(false);
    if (!Core.CheckInventory("Caladbolg")) {
      Core.Logger("Caladbolg could not be obtained. Stopping the bot.");
      return;
    }
    this.CoreHollowbornLichKing.Counterblow(this.CoreHollowbornLichKing.CounterblowRewards.Altar_Of_the_Hollowborn_Caladbolg);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.Logger((Core.CheckInventory(Reward.ID, false) ? `${Reward.Name}: ✅` : `${Reward.Name} ❌`));
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
        Core.EnsureAccept(9641);
        this.Legion.FarmLegionToken(5);
        this.HS.GetYaSoulsHeeeere(1);
        Core.EnsureCompleteMulti(9641);
      }
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PayHomagetoCaladbolgAgain();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
