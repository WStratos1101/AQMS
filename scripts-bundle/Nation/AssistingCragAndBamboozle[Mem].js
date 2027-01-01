// Transpiled by AQMS Roslyn AST Transpiler from Nation/AssistingCragAndBamboozle[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var Rewards = globalThis.Rewards = { Blood_Gem_of_the_Archfiend: 22332, Gem_of_Nulgath: 6136, Elders_Blood: 5586, Totem_of_Nulgath: 5357, Voucher_of_Nulgath_non_mem: 4862, Voucher_of_Nulgath: 4861, Diamond_of_Nulgath: 4771, Dark_Crystal_Shard: 4770, Tainted_Gem: 4769, Unidentified_19: 4752, Sword_of_Nulgath: 4670, Get_whats_not_maxed: -1 };
var AssistingCragAndBamboozle = globalThis.AssistingCragAndBamboozle = class AssistingCragAndBamboozle {
  constructor() {
    this.ACaBItems = ["Sword of Nulgath", "Gem of Nulgath", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Totem of Nulgath", "Blood Gem of the Archfiend", "Unidentified 19", "Elders\u0027 Blood", "Voucher of Nulgath", "Voucher of Nulgath (non-mem)", "Archfiend\u0027s Favor", "Essence of Nulgath", "Nulgath Larvae", "Gem of Domniation", "Fiend Seal"];
    this.OptionsStorage = "AssistingCragAndBamboozle";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Crag \u0026amp; Bamboozle", "Crag \u0026 Bamboozle", "Gem of Nulgath", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Totem of Nulgath", "Blood Gem of the Archfiend"] || [])));
    Core.SetOptions();
    this.AssistingCandB(Bot.Config.Get("PickReward"));
    Core.SetOptions(false);
  }
  AssistingCandB(reward = Rewards.Get_whats_not_maxed) {
    if (((!Core.IsMember || !Core.CheckInventory(this.Nation.CragName)) || ((!Core.CheckInventory("Sparrow\u0027s Blood") && !this.Daily.CheckDailyv2(803, true, true, "Sparrow\u0027s Blood"))))) {
      return;
    }
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(5817)));
    if (((quest?.Rewards) == null)) {
      Core.Logger("Quest 5817 failed to load.");
      return;
    }
    let targets = Array.from((quest.Rewards || []).filter((r => ((reward === Rewards.Get_whats_not_maxed) ? !Core.CheckInventory(r.ID, r.MaxStack) : ((r.ID === reward) && !Core.CheckInventory(r.ID, r.MaxStack))))) || []);
    if ((targets.length === 0)) {
      Core.Logger("Everything already maxed. No work needed.");
      return;
    }
    Core.AddDrop("Nulgath Larvae", "Sparrow\u0027s Blood", "Sword of Nulgath", "Gem of Nulgath", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Totem of Nulgath", "Blood Gem of the Archfiend", "Unidentified 19", "Elders\u0027 Blood", "Voucher of Nulgath", "Voucher of Nulgath (non-mem)");
    Core.Logger(`AssistingCandB Optimized → Targets: ${targets.length}`);
    while ((!Bot.ShouldStop() && (targets.length > 0))) {
      Core.EnsureAccept(5817);
      if (!Core.CheckInventory("Tendurrr The Assistant")) {
        Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Tendurrr The Assistant", false);
      }
      this.Daily.SparrowsBlood(1);
      Bot.Wait.ForPickup(5584);
      if (!Core.CheckInventory("Sparrow\u0027s Blood")) {
        Core.Logger("Missing Sparrow\u0027s Blood. Stopping.");
        return;
      }
      this.Nation.EssenceofNulgath(20);
      this.Nation.ApprovalAndFavor(100, 100);
      this.Nation.NationRound4Medal();
      Core.EnsureAccept(4748);
      Core.HuntMonster("shadowblast", "Legion Fenrir", "Fiend Seal", 10, false);
      let completedThisCycle = [];
      for (const target of __iter(targets)) {
        if (Core.CheckInventory(target.ID, target.MaxStack)) {
          (completedThisCycle.push(target));
          continue;
        }
        Core.EnsureComplete(5817, target.ID);
        if (Core.CheckInventory(target.ID, target.MaxStack)) {
          (completedThisCycle.push(target));
        }
        if (!Core.CheckInventory("Sparrow\u0027s Blood")) {
          Core.Logger(`Stopped early after completing ${target.Name}`);
          return;
        }
      }
      targets.RemoveAll((t => (completedThisCycle || []).some((c => (c.ID === t.ID)))));
    }
    Core.Logger("AssistingCandB Optimized \u2192 COMPLETE.");
  }
};
AssistingCragAndBamboozle.Rewards = Rewards;
AssistingCragAndBamboozle.prototype.Rewards = Rewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AssistingCragAndBamboozle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
