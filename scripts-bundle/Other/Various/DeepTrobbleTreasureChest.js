// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/DeepTrobbleTreasureChest.cs

var DeepTrobbleTreasureChest = globalThis.DeepTrobbleTreasureChest = class DeepTrobbleTreasureChest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    Core.OneTimeMessage("read if u want", ("drops P1 [section 1 on wiki] are random\n" + "drops P2[section 2 on wiki] are guaranteed  1 by 1 till u get them all"), true);
    this.DoQuest();
    Core.SetOptions(true);
  }
  DoQuest() {
    for (const map of __iter(["hiddendepths", "midnightwar", "kaijuwar", "cetoleonwar", "dragoncapital"])) {
      if (!Core.isSeasonalMapActive(map)) {
        return;
      }
    }
    this.RandomReward(9407);
  }
  RandomReward(questID = 0, quant = 1) {
    let i = 1;
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(questID);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, quant, false))) {
          Core.HuntMonster("hiddendepths", "Aquamancer", "Aquamancer\u0027s Key");
          Core.HuntMonster("midnightwar", "Flintfang", "Flintfang\u0027s Key");
          Core.HuntMonster("kaijuwar", "Captain Kraylox", "Kraylox\u0027 Key");
          Core.HuntMonster("cetoleonwar", "Nomura", "Nomura\u0027s Key");
          Core.HuntMonster("dragoncapital", "Leviathanius", "Leviathanius\u0027 Key");
          i++;
          if (((i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeepTrobbleTreasureChest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
