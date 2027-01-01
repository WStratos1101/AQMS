// Transpiled by AQMS Roslyn AST Transpiler from Other/MasterofYourCraft.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MasterofYourCraft = globalThis.MasterofYourCraft = class MasterofYourCraft {
  constructor() {
    this.Rewards = ["Master Trainer", "GrandMaster Trainer", "Master Trainer\u0027s Helm \u002B Locks", "Master Trainer\u0027s Helm", "Master Trainer\u0027s Minion", "Master Trainer\u0027s Sword"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.Moyc();
    Core.SetOptions(false);
  }
  Moyc() {
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(3051)));
    if ((quest == null)) {
      Core.Logger("Quest \u0022Master of Your Craft\u0022 not found", true);
      return;
    }
    let rewards = Array.from(quest.Rewards || []);
    if (!Core.CheckInventory("Dragon of Time")) {
      Core.Logger("Missing \u0022Dragon of Time\u0022, to continue", true);
    }
    Core.Unbank("Dragon of Time");
    Core.Equip("Dragon of Time");
    this.Adv.SmartEnhance("Dragon of Time");
    for (const reward of __iter(rewards)) {
      if (Core.CheckInventory(reward.ID, false)) {
        continue;
      }
      Core.AddDrop(reward.ID);
    }
    Core.RegisterQuests(quest.ID);
    while ((!Bot.ShouldStop() && (rewards || []).some((reward => !Core.CheckInventory(reward.ID))))) {
      Core.HuntMonster("chchallenge", "Training Golem", "Rounds Won");
      for (const reward of __iter(rewards)) {
        if (Bot.Inventory.Contains(reward.ID)) {
          Core.ToBank(reward.ID);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MasterofYourCraft();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
