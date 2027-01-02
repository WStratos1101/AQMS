// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowHailRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/MergeShops/AcielsGiftsMerge.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");

var HollowHailRewards = globalThis.HollowHailRewards = class HollowHailRewards {
  constructor() {
    this.RequiredForLater = ["The Hollow Hail", "Hollowborn Frost King\u0027s Scepter", "Hollowborn Frost Queen\u0027s Scythe", "Hollowborn Frost King\u0027s Cowl", "Hollowborn Frost Queen\u0027s Tiara", "Hollowborn Frost King", "Hollowborn Frost Queen"];
    this.WithEveryWindQuestID = 10604;
    this.HailToTheKingQuestID = 10605;
    this.ColdColdCOLDQuestID = 10606;
    this.Bot = Bot;
    this.Core = Core;
  }
  get AGM() { return __singleton("AcielsGiftsMerge"); }
  set AGM(_v) {}
  get BS() { return __singleton("BuyScrolls"); }
  set BS(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAllRewards();
    Core.SetOptions(false);
  }
  GetAllRewards() {
    this.AGM.BuyAllMerge("The Hollow Hail");
    this.WithEveryWindQuestRewards();
    this.HailToTheKingQuestRewards();
    this.ColdColdCOLDQuestRewards();
  }
  WithEveryWindQuestRewards() {
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(this.WithEveryWindQuestID)));
    if ((quest == null)) {
      Core.Logger(`Failed to load quest with ID ${this.WithEveryWindQuestID}. Cannot proceed with With Every Wind rewards.`);
      return;
    }
    if ((((__c => __c == null ? null : (__c.AcceptRequirements?.Count))(quest)) > 0)) {
      for (const req of __iter(quest.AcceptRequirements)) {
        Core.Unbank(req.Name);
      }
    }
    let rewardOptions = (quest?.Rewards);
    if (((rewardOptions == null) || (rewardOptions.length === 0))) {
      Core.Logger("No With Every Wind quest rewards found.");
      return;
    }
    for (const item of __iter(rewardOptions)) {
      Core.AddDrop(item.Name);
    }
    let rewardCount = rewardOptions.length;
    for (let i = 0; (i < rewardCount); i++) {
      let reward = rewardOptions[i];
      if (Core.CheckInventory(reward.Name, false)) {
        Core.Logger(`[✓] ${reward.Name} already owned — skipping (${(i + 1)}/${rewardCount})`);
        continue;
      }
      Core.Logger((((`╔═[ WITH EVERY WIND :: ${(i + 1)}/${rewardCount} ]═╗\n` + `║  Target : ${reward.Name}\n`) + `║  ID     : ${reward.ID}\n`) + `╚══════════════════════════════════════════════╝`));
      Core.EnsureAccept(this.WithEveryWindQuestID);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("kingcoal", "Frost King", "Frost King\u0027s Story", false);
      Core.HuntMonster("banished", "Desterrat Moya", "The Scythe of Awe", false);
      Core.HuntMonster("northstar", "Karok the Fallen", "FrozenFear Crystal", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("marsh2", "Soulseeker", "Soulseeker\u0027s Grim Hood", false);
      Core.HuntMonster("noobshire", "Kittarian Mouse Flayer", "Pitchfork", false);
      Core.HuntMonster("doomwood", "Doomwood Soldier", "Cheering Skull Cape", false);
      Core.EnsureComplete(this.WithEveryWindQuestID, reward.ID);
      Core.JumpWait();
      if (!(this.RequiredForLater || []).includes(reward.Name)) {
        Core.ToBank(reward.Name);
        Core.Logger(`[📦 BANKED] ${reward.Name}`);
      } else {
        Core.Logger(`[🔒 KEPT] ${reward.Name} (needed for later quest)`);
      }
      Core.Logger(`[✔ COMPLETED] ${reward.Name} secured.`);
    }
    Core.Logger("All With Every Wind rewards processed.");
  }
  HailToTheKingQuestRewards() {
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(this.HailToTheKingQuestID)));
    if ((quest == null)) {
      Core.Logger(`Failed to load quest with ID ${this.HailToTheKingQuestID}. Cannot proceed with Hail To The King rewards.`);
      return;
    }
    if ((Core.QuestRewardsInt(quest.ID) || []).every((x => Core.CheckInventory(x)))) {
      return;
    }
    if ((((__c => __c == null ? null : (__c.AcceptRequirements?.Count))(quest)) > 0)) {
      for (const req of __iter(quest.AcceptRequirements)) {
        Core.Unbank(req.Name);
      }
    }
    Core.AddDrop((((__c => __c == null ? null : ((__c => __c == null ? null : Array.from((__c || []).map((r => r.Name)) || []))(__c.Rewards)))(quest)) ?? []));
    Core.Logger("\u2554\u2550[ HAIL TO THE KING ]\u2550\u2557");
    Core.EnsureAccept(this.HailToTheKingQuestID);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("icedungeon", "Shade of Kyanos", "Warrior of Kyanos", false);
    Core.HuntMonster("yulgarparty", "Treasure Pile", "Highborn Necromancer", false);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("noxustower", "r13", "Left", "*", "Human Soul", 151, false);
    this.BS.BuyScroll(Scrolls.Frostbite, 9, true);
    Core.EnsureComplete(this.HailToTheKingQuestID);
    Core.JumpWait();
    let rewardName = (((__c => __c == null ? null : ((__c => __c == null ? null : (((__c || [])[0] ?? null)?.Name))(__c.Rewards)))(quest)) ?? "reward");
    if (!(this.RequiredForLater || []).includes(rewardName)) {
      Core.ToBank(rewardName);
      Core.Logger(`[📦 BANKED] ${rewardName}`);
    } else {
      Core.Logger(`[🔒 KEPT] ${rewardName} (needed for later quest)`);
    }
    Core.Logger("Hail to the King complete.");
  }
  ColdColdCOLDQuestRewards() {
    if (!Core.IsMember) {
      Core.Logger("Membership required for \u0022Cold, Cold, COLD!\u0022 quest.");
      return;
    }
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(this.ColdColdCOLDQuestID)));
    if ((quest == null)) {
      Core.Logger(`Failed to load quest with ID ${this.ColdColdCOLDQuestID}. Cannot proceed with Cold, Cold, COLD! rewards.`);
      return;
    }
    if ((Core.QuestRewardsInt(quest.ID) || []).every((x => Core.CheckInventory(x)))) {
      return;
    }
    if ((((__c => __c == null ? null : (__c.AcceptRequirements?.Count))(quest)) > 0)) {
      for (const req of __iter(quest.AcceptRequirements)) {
        Core.Unbank(req.Name);
      }
    }
    Core.AddDrop((((__c => __c == null ? null : ((__c => __c == null ? null : Array.from((__c || []).map((r => r.Name)) || []))(__c.Rewards)))(quest)) ?? []));
    Core.Logger("\u2554\u2550[ COLD COLD COLD ]\u2550\u2557");
    Core.EnsureAccept(this.ColdColdCOLDQuestID);
    Core.EquipClass(ClassType.Solo);
    this.HS.GetYaSoulsHeeeere(3000);
    this.Farm.BattleUnderB("Bone Dust", 206);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("noxustower", "r13", "Left", "*", "Human Soul", false);
    Core.EnsureComplete(this.ColdColdCOLDQuestID);
    Core.JumpWait();
    let rewardName = (((__c => __c == null ? null : ((__c => __c == null ? null : (((__c || [])[0] ?? null)?.Name))(__c.Rewards)))(quest)) ?? "reward");
    if (!(this.RequiredForLater || []).includes(rewardName)) {
      Core.ToBank(rewardName);
      Core.Logger(`[📦 BANKED] ${rewardName}`);
    } else {
      Core.Logger(`[🔒 KEPT] ${rewardName} (needed for later quest)`);
    }
    Core.Logger("Cold, Cold, COLD! complete.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowHailRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
