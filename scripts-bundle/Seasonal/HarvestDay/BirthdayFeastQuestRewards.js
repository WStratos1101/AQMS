// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/BirthdayFeastQuestRewards.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var BirthdayFeastQuestRewards = globalThis.BirthdayFeastQuestRewards = class BirthdayFeastQuestRewards {
  constructor() {
    this.OptionsStorage = "BirthdayFeast";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({})];
    this.i = 0;
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreSS() { return __singleton("CoreSepulchure"); }
  set CoreSS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.configure();
    Core.SetOptions(false);
  }
  configure() {
    if (Bot.Config.Get("ArlettesQuests")) {
      this.ArlettesQuests();
      let arlettesQuest = Core.InitializeWithRetries((() => Core.EnsureLoad(8385)));
      if ((arlettesQuest != null)) {
        Core.ToBank(Array.from((arlettesQuest.Rewards || []).map((r => r.Name)) || []));
      }
    }
    if (Bot.Config.Get("InanitasQuests")) {
      this.InanitasQuests();
      let inanitasQuest = Core.InitializeWithRetries((() => Core.EnsureLoad(8384)));
      if ((inanitasQuest != null)) {
        Core.ToBank(Array.from((inanitasQuest.Rewards || []).map((r => r.Name)) || []));
      }
    }
    if (Bot.Config.Get("MemetsQuests")) {
      this.MemetsQuests();
      let memetsQuest = Core.InitializeWithRetries((() => Core.EnsureLoad(8382)));
      if ((memetsQuest != null)) {
        Core.ToBank(Array.from((memetsQuest.Rewards || []).map((r => r.Name)) || []));
      }
    }
    if (Bot.Config.Get("KotarosQuests")) {
      this.KotarosQuests();
      let kotarosQuest = Core.InitializeWithRetries((() => Core.EnsureLoad(8383)));
      if ((kotarosQuest != null)) {
        Core.ToBank(Array.from((kotarosQuest.Rewards || []).map((r => r.Name)) || []));
      }
    }
  }
  ArlettesQuests() {
    let RewardOptions = Core.EnsureLoad(8385).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8385);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("celestialrealm", "Celestial Bird of Paradise", "Celestial Artifact", 6, false);
          Core.HuntMonster("celestialrealm", "Infernal Imp", "Infernal Artifact", 6, false);
          this.i++;
          if (((this.i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
  }
  InanitasQuests() {
    let RewardOptions = Core.EnsureLoad(8384).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8384);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("timeinn", "Ezrajal", "Ezrajal\u0027s Feather", false);
          this.i++;
          if (((this.i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
  }
  KotarosQuests() {
    let RewardOptions = Core.EnsureLoad(8383).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8383);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("shinkansen", "Saint Eta", "Saint Eta\u0027s Gauntlet", false);
          this.i++;
          if (((this.i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
  }
  MemetsQuests() {
    let RewardOptions = Core.EnsureLoad(8382).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.RegisterQuests(8382);
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("byrodax", "Mutated Critter", "Picture of Mutated Critter", 3, false);
          Core.HuntMonster("byrodax", "Byro-Dax Monstrosity", "Picture of Byro-Dax Monstrosity", false);
          this.i++;
          if (((this.i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BirthdayFeastQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
