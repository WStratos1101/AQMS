// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornChaosEnvoy/CoreHollowbornChaosEnvoy.cs
if (typeof Include === "function") Include("Chaos/ChaosAvengerPreReqs.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Chaos/EternalDrakathSet.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Story/StarSinc.js");
if (typeof Include === "function") Include("Story/TitanAttack.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Other/MergeShops/TitanStrikeGearMerge.js");
if (typeof Include === "function") Include("Other/Badges/ChaosPuppetMaster.js");

var StirringDiscordRewards = globalThis.StirringDiscordRewards = { Hollowborn_Chaos_Warrior: 74476, Hollowborn_Chaos_Morph: 74477, Hollowborn_Chaotic_Wings: 74478, All: 74479, None: 74480 };
var InTheBeastsShadowRewards = globalThis.InTheBeastsShadowRewards = { Hollowborn_Omega_Blades: 74480, Hollowborn_Omega_Sword: 74481, Hollowborn_Chaos_Unlocker: 74482, All: 74483, None: 74484 };
var UniqueQuarryRewards = globalThis.UniqueQuarryRewards = { Hollowborn_Benevolent_Locks: 74485, Hollowborn_Malignant_Locks: 74488, Hollowborn_Face_of_Chaos: 74491, Hollowborn_Gaze_of_Chaos: 74492, All: 74493, None: 74494 };
var WaveringIllusionsRewards = globalThis.WaveringIllusionsRewards = { Hollowborn_Eye_of_Chaos: 74479, Hollowborn_Wings_of_Chaos: 74493, Hollowborn_Chaotic_Portal: 74499, All: 74500, None: 74501 };
var ShadowsOfDisdainRewards = globalThis.ShadowsOfDisdainRewards = { Hollowborn_Envoy_of_Chaos: 74489, Hollowborn_Alignment_Aspects: 74494, Hollowborn_Blade_of_Chaos_Cape: 74495, Hollowborn_Chaotic_Portal: 74496, Hollowborn_Blade_of_Chaos: 74497, Hollowborn_Claw_of_Chaos: 74498, All: 74499, None: 74500 };
var PersistingMayhemRewards = globalThis.PersistingMayhemRewards = { Hollowborn_Benevolent: 74483, Hollowborn_Benevolent_Morph: 74484, Hollowborn_Malignant: 74486, Hollowborn_Malignant_Morph: 74487, Idle_Hollowborn_Envoy_of_Chaos: 74490, Hollowborn_Blade_of_Chaos_Floor: 74500, Hollowborn_Blades_of_Chaos: 74501, Hollowborn_Omega_Swords: 74502, Hollowborn_Chaos_Unlockers: 74503, All: 74504, None: 74505 };
var CoreHollowbornChaosEnvoy = globalThis.CoreHollowbornChaosEnvoy = class CoreHollowbornChaosEnvoy {
  constructor() {
    this.OptionsStorage = "HollowbornChaosEnvoy";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  get CAV() { return __singleton("ChaosAvengerClass"); }
  set CAV(_v) {}
  get ED() { return __singleton("EternalDrakath"); }
  set ED(_v) {}
  get ADG() { return __singleton("AscendedDrakathGear"); }
  set ADG(_v) {}
  get TGM() { return __singleton("TitanStrikeGearMerge"); }
  set TGM(_v) {}
  get CPM() { return __singleton("ChaosPuppetMaster"); }
  set CPM(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  GetAll() {
    let getAllDrops = Bot.Config.Get("getAll");
    let BankAfter = Bot.Config.Get("BankAfter");
    let optionsLogged = false;
    let questDictionary = ({});
    let questOrder = ["Stirring Discord", "In The Beasts Shadow", "Unique Quarry", "Wavering Illusions", "Shadows Of Disdain", "Persisting Mayhem"];
    for (const quest of __iter(questOrder)) {
      let questConfig = (((__c => __c == null ? null : __c.Get(quest))(Bot.Config)) ?? "");
      if (!(!(questConfig) || String(questConfig).trim().length === 0)) {
        if (!optionsLogged) {
          Core.Logger(`Options Selected:\n${((questOrder || []).map((q => `	${String(q || "").replaceAll("_", " ")}: [${(((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").replaceAll("_", " "))(__c.Get(q))))(Bot.Config)) ?? "")}]`)) || []).join("\n")}`);
          (optionsLogged = true);
        }
        void (questDictionary[quest]);
        action();
        if (BankAfter) {
          Core.ToBank(Core.QuestRewards(order));
        }
      }
      Core.CancelRegisteredQuests();
    }
  }
  StirringDiscord(rewardSelection = StirringDiscordRewards.None, completeOnce = false) {
    let rewards = Core.QuestRewards(8998);
    let discordReward = Bot.Config.Get("Stirring Discord");
    let shouldReturnEarly = (((((discordReward === StirringDiscordRewards.None) && !completeOnce)) || ((((discordReward === StirringDiscordRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(8998)))) || ((((discordReward !== StirringDiscordRewards.None) && Core.CheckInventory(discordReward, false)) && this.Story.QuestProgression(8998))));
    if (shouldReturnEarly) {
      if (((discordReward === StirringDiscordRewards.None) && !completeOnce)) {
        Core.Logger("Conditions met: Reward is None and completeOnce is false. Exiting Stirring Discord quest.");
      } else {
        if ((((discordReward !== StirringDiscordRewards.None) && Core.CheckInventory(discordReward, false)) && this.Story.QuestProgression(8998))) {
          Core.Logger("Conditions met: Reward is present and quest progression is complete. Exiting Stirring Discord quest.");
        }
      }
      return;
    }
    Core.AddDrop(rewards);
    this.HB.HardcoreContract();
    this.Farm.Experience(75);
    Core.Logger(`Reward Chosen: ${String(String(discordReward) || "").replaceAll("_", " ")}`);
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAcceptmultiple([7158, 8998]);
      Core.HuntMonster("lagunabeach", "Heart of Chaos", "Chaos Pirate Crew", false);
      Core.HuntMonster("backroom", "Book Wyrm", "Maledictus Magum", false);
      Core.HuntMonster("wardwarf", "Chaotic Draconian", "Chaotic Draconian Wings", false);
      Core.KillMonster("blindingsnow", "r5", "Spawn", "*", "Shard of Chaos", 100, false);
      Core.HuntMonster("chaosboss", "Ultra Chaos Warlord", "Chaotic War Essence", 15, false);
      this.Adv.BuyItem("crownsreach", 1383, "Chaotic Knight Helm");
      if (completeOnce) {
        Core.EnsureComplete(8998);
        Core.Logger("Stirring Discord quest completed.");
        return;
      }
      if ((rewardSelection === StirringDiscordRewards.All)) {
        Core.EnsureCompleteChoose(8998, Core.QuestRewards(8998));
        if (Core.CheckInventory(Core.QuestRewards(8998), false)) {
          Core.Logger("All rewards present, exiting Stirring Discord quest.");
          return;
        }
      } else {
        if (!Core.CheckInventory(discordReward)) {
          Core.EnsureComplete(8998, discordReward);
          Core.Logger(`Stirring Discord quest completed for reward: ${discordReward}`);
        }
        break;
      }
    }
  }
  InTheBeastsShadow(rewardSelection = InTheBeastsShadowRewards.None, completeOnce = false) {
    if (!this.Story.QuestProgression(8998)) {
      Core.Logger("Quest not unlocked [8999], doing \u0022Stirring Discord\u0022");
      this.StirringDiscord(true);
    }
    let rewards = Core.QuestRewards(8999);
    let beastsShadowReward = Bot.Config.Get("In The Beasts Shadow");
    let shouldReturnEarly = (((((beastsShadowReward === InTheBeastsShadowRewards.None) && !completeOnce)) || ((((beastsShadowReward === InTheBeastsShadowRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(8999)))) || ((((beastsShadowReward !== InTheBeastsShadowRewards.None) && Core.CheckInventory(beastsShadowReward, false)) && this.Story.QuestProgression(8999))));
    if (shouldReturnEarly) {
      if (((beastsShadowReward === InTheBeastsShadowRewards.None) && !completeOnce)) {
        Core.Logger("Conditions met: Reward is None and completeOnce is false. Exiting In The Beasts Shadow quest.");
      } else {
        if ((((beastsShadowReward === InTheBeastsShadowRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(8999))) {
          Core.Logger("Conditions met: All rewards present and quest progression is complete. Exiting In The Beasts Shadow quest.");
        } else {
          if ((((beastsShadowReward !== InTheBeastsShadowRewards.None) && Core.CheckInventory(beastsShadowReward, false)) && this.Story.QuestProgression(8999))) {
            Core.Logger("Conditions met: Specific reward present and quest progression is complete. Exiting In The Beasts Shadow quest.");
          }
        }
      }
      return;
    }
    Core.AddDrop(rewards);
    this.Farm.Experience(75);
    Core.Logger(`Reward Chosen: ${String(String(beastsShadowReward) || "").replaceAll("_", " ")}`);
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAccept(8999);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("hydra", "Hydra Head", "Hydra Armor", false);
      Core.HuntMonster("roc", "Rock Roc", "Mini Rock Roc", false);
      Core.KillMonster("odokuro", "Boss", "Right", "O-dokuro", "O-dokuro on Your Back", false);
      Core.HuntMonster("chaoscave", "DracoWerePyre", "Burning Dragon Mace", false);
      Core.HuntMonster("palooza", "Pony Gary Yellow", "Mini Pony Gary Yellow", false);
      Core.HuntMonster("elemental", "Mana Golem", "Mana Golem", false);
      Core.KillEscherion("Relic of Chaos", 13);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("mountdoomskull", "b1", "Left", "*", "Fragment of Mount Doomskull", 1000, false);
      if (completeOnce) {
        Core.EnsureComplete(8999);
        Core.Logger("In The Beasts Shadow quest completed.");
        return;
      }
      if ((rewardSelection === InTheBeastsShadowRewards.All)) {
        Core.EnsureCompleteChoose(8999, Core.QuestRewards(8999));
        if (Core.CheckInventory(Core.QuestRewards(8999), false)) {
          Core.Logger("All rewards present, exiting In The Beasts Shadow quest.");
          return;
        }
      } else {
        if (!Core.CheckInventory(beastsShadowReward)) {
          Core.EnsureComplete(8999, beastsShadowReward);
          Core.Logger(`In The Beasts Shadow quest completed for reward: ${beastsShadowReward}`);
        }
        break;
      }
    }
  }
  UniqueQuarry(rewardSelection = UniqueQuarryRewards.None, completeOnce = false) {
    if (!Core.isCompletedBefore(8999)) {
      Core.Logger("Quest not unlocked [9000], doing \u0022In The Beasts Shadow\u0022");
      this.InTheBeastsShadow(true);
    }
    let rewards = Core.QuestRewards(9000);
    let quarryReward = Bot.Config.Get("Unique Quarry");
    let shouldReturnEarly = (((((quarryReward === UniqueQuarryRewards.None) && !completeOnce)) || ((((quarryReward === UniqueQuarryRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9000)))) || ((((quarryReward !== UniqueQuarryRewards.None) && Core.CheckInventory(quarryReward, false)) && this.Story.QuestProgression(9000))));
    if (shouldReturnEarly) {
      if (((quarryReward === UniqueQuarryRewards.None) && !completeOnce)) {
        Core.Logger("Conditions met: Reward is None and completeOnce is false. Exiting Unique Quarry quest.");
      } else {
        if ((((quarryReward === UniqueQuarryRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9000))) {
          Core.Logger("Conditions met: All rewards present and quest progression is complete. Exiting Unique Quarry quest.");
        } else {
          if ((((quarryReward !== UniqueQuarryRewards.None) && Core.CheckInventory(quarryReward, false)) && this.Story.QuestProgression(9000))) {
            Core.Logger("Conditions met: Specific reward present and quest progression is complete. Exiting Unique Quarry quest.");
          }
        }
      }
      return;
    }
    Core.AddDrop(rewards);
    this.Farm.Experience(75);
    this.ADG.AscendedGear("Ascended Face of Chaos");
    Core.Logger(`Reward Chosen: ${String(String(quarryReward) || "").replaceAll("_", " ")}`);
    Bot.Quests.UpdateQuest(2804);
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAccept(9000);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("chaoswar", "r13", "Left", "*", "Chaos Tentacle", 300, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("sandcastle", "Chaos Sphinx", "Chaos Sphinx", false);
      Core.HuntMonster("deepchaos", "Kathool", "Kathool Annihilator", false);
      Core.HuntMonster("castleroof", "Chaos Dragon", "Chaos Dragon Slayer", false);
      Core.HuntMonster("mirrorportal", "Chaos Harpy", "HarpyHunter", false);
      Core.HuntMonster("orecavern", "Naga Baas", "Naga Baas Pet", false);
      Core.HuntMonster("venomvaults", "Manticore", "Treasure Vault Key", false);
      this.Adv.BuyItem("venomvaults", 585, "Chaotic Manticore Head");
      if (!Core.CheckInventory("Chaoroot", 30)) {
        this.Farm.Gold(900000);
        Core.BuyItem("tercessuinotlim", 1951, "Receipt of Swindle", 3);
        Core.BuyItem("tercessuinotlim", 1951, "Chaoroot", 30);
      }
      if (completeOnce) {
        Core.EnsureComplete(9000);
        Core.Logger("Unique Quarry quest completed.");
        return;
      }
      if ((rewardSelection === UniqueQuarryRewards.All)) {
        Core.EnsureCompleteChoose(9000, Core.QuestRewards(9000));
        if (Core.CheckInventory(Core.QuestRewards(9000), false)) {
          Core.Logger("All rewards present, exiting Unique Quarry quest.");
          return;
        }
      } else {
        if (!Core.CheckInventory(quarryReward)) {
          Core.EnsureComplete(9000, quarryReward);
          Core.Logger(`Unique Quarry quest completed for reward: ${quarryReward}`);
        }
        break;
      }
    }
  }
  WaveringIllusions(rewardSelection = WaveringIllusionsRewards.None, completeOnce = false) {
    if (!Core.isCompletedBefore(9000)) {
      Core.Logger("Quest not unlocked [9001], doing \u0022Unique Quarry\u0022");
      this.UniqueQuarry(true);
    }
    let rewards = Core.QuestRewards(9001);
    let illusionsReward = Bot.Config.Get("Wavering Illusions");
    let shouldReturnEarly = (((((illusionsReward === WaveringIllusionsRewards.None) && !completeOnce)) || ((((illusionsReward === WaveringIllusionsRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9001)))) || ((((illusionsReward !== WaveringIllusionsRewards.None) && Core.CheckInventory(illusionsReward, false)) && this.Story.QuestProgression(9001))));
    if (shouldReturnEarly) {
      if (((illusionsReward === WaveringIllusionsRewards.None) && !completeOnce)) {
        Core.Logger("Conditions met: Reward is None and completeOnce is false. Exiting Wavering Illusions quest.");
      } else {
        if ((((illusionsReward === WaveringIllusionsRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9001))) {
          Core.Logger("Conditions met: All rewards present and quest progression is complete. Exiting Wavering Illusions quest.");
        } else {
          if ((((illusionsReward !== WaveringIllusionsRewards.None) && Core.CheckInventory(illusionsReward, false)) && this.Story.QuestProgression(9001))) {
            Core.Logger("Conditions met: Specific reward present and quest progression is complete. Exiting Wavering Illusions quest.");
          }
        }
      }
      return;
    }
    Core.AddDrop(rewards);
    this.Farm.Experience(80);
    this.QOM.TheQueensSecrets();
    Core.HuntMonster("finalbattle", "Drakath", "Drakath Wings", false);
    Core.Logger(`Reward Chosen: ${illusionsReward}`);
    if (!Core.CheckInventory("Supreme Arcane Staff of Chaos")) {
      Core.Logger("Hunting for Supreme Arcane Staff of Chaos.");
      Core.HuntMonster("ledgermayne", "Ledgermayne", "The Supreme Arcane Staff", false);
      this.Adv.BuyItem("deepforest", 1999, "Supreme Arcane Staff of Chaos");
    }
    this.CPM.Badge();
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAccept(9001);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("chaoscrypt", "Chaorrupted Knight", "Chaos Gem", 200, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("chaoslab", "Chaos Artix", "Chaorrupted Light of Destiny", false);
      Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
      Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Chaorrupted Hourglass", 30, false, true);
      Core.HuntMonster("chaoskraken", "Chaos Kraken", "Chaotic Invertebrae", 20, false, true);
      Core.BuyItem("downbelow", 2004, "Chaos PuppetMaster");
      if (completeOnce) {
        Core.EnsureComplete(9001);
        Core.Logger("Wavering Illusions quest completed.");
        return;
      }
      if ((rewardSelection === WaveringIllusionsRewards.All)) {
        Core.EnsureCompleteChoose(9001, Core.QuestRewards(9001));
        if (Core.CheckInventory(Core.QuestRewards(9001), false)) {
          Core.Logger("All rewards present, exiting Wavering Illusions quest.");
          return;
        }
      } else {
        if (!Core.CheckInventory(illusionsReward)) {
          Core.EnsureComplete(9001, illusionsReward);
          Core.Logger(`Wavering Illusions quest completed for reward: ${illusionsReward}`);
        }
        break;
      }
    }
  }
  ShadowsOfDisdain(rewardSelection = ShadowsOfDisdainRewards.None, completeOnce = false) {
    if (!Core.isCompletedBefore(9001)) {
      Core.Logger("Quest not unlocked [9002], doing \u0022Wavering Illusions\u0022");
      this.WaveringIllusions(true);
    }
    let rewards = Core.QuestRewards(9002);
    let disdainReward = Bot.Config.Get("Shadows Of Disdain");
    let shouldReturnEarly = (((((disdainReward === ShadowsOfDisdainRewards.None) && !completeOnce)) || ((((disdainReward === ShadowsOfDisdainRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9002)))) || ((((disdainReward !== ShadowsOfDisdainRewards.None) && Core.CheckInventory(disdainReward, false)) && this.Story.QuestProgression(9002))));
    if (shouldReturnEarly) {
      Core.Logger("Skipping Shadows Of Disdain quest due to conditions met.");
      return;
    }
    Core.AddDrop(rewards);
    this.Farm.Experience(95);
    this.ED.getSet();
    if (!Core.CheckInventory("Titan Drakath")) {
      Core.Logger("Hunting for Titan Drakath.");
      this.TGM.BuyAllMerge("Titan Drakath");
    }
    Core.Logger(`Reward Chosen: ${String(String(disdainReward) || "").replaceAll("_", " ")}`);
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAccept(9002);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("mountdoomskull", "Chaos Spider", "Chaos War Medal", 1000, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("finalshowdown", "Prince Drakath", "Drakath Pet", false);
      this.CAV.FragmentsoftheLordsA();
      this.CAV.FragmentsoftheLordsB();
      Core.HuntMonster("ultradrakath", "Champion of Chaos", "Trace of Chaos", 13, false, true);
      this.Adv.BuyItem("transformation", 2002, "Chaorrupted Usurper");
      if (completeOnce) {
        Core.EnsureComplete(9002);
        Core.Logger("Shadows Of Disdain quest completed.");
        return;
      }
      if ((rewardSelection === ShadowsOfDisdainRewards.All)) {
        Core.EnsureCompleteChoose(9002, Core.QuestRewards(9002));
        if (Core.CheckInventory(Core.QuestRewards(9002), false)) {
          Core.Logger("All rewards present, exiting Shadows Of Disdain quest.");
          return;
        }
      } else {
        if (!Core.CheckInventory(disdainReward)) {
          Core.EnsureComplete(9002, disdainReward);
          Core.Logger(`Shadows Of Disdain quest completed for reward: ${disdainReward}`);
        }
        break;
      }
    }
  }
  PersistingMayhem(rewardSelection = PersistingMayhemRewards.None, completeOnce = false) {
    if (!Core.isCompletedBefore(9002)) {
      Core.Logger("Quest not unlocked [9003], doing \u0022Shadows of Disdain\u0022");
      this.ShadowsOfDisdain(true);
    }
    let rewards = Core.QuestRewards(9003);
    let mayhemReward = Bot.Config.Get("Persisting Mayhem");
    Core.Logger(`Reward Chosen: ${String(String(mayhemReward) || "").replaceAll("_", " ")}`);
    let shouldReturnEarly = (((((mayhemReward === PersistingMayhemRewards.None) && !completeOnce)) || ((((mayhemReward === PersistingMayhemRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9003)))) || ((((mayhemReward !== PersistingMayhemRewards.None) && Core.CheckInventory(mayhemReward, false)) && this.Story.QuestProgression(9003))));
    if (shouldReturnEarly) {
      if (((mayhemReward === PersistingMayhemRewards.None) && !completeOnce)) {
        Core.Logger("Conditions met: Reward is None and completeOnce is false. Exiting Persisting Mayhem quest.");
      } else {
        if ((((mayhemReward === PersistingMayhemRewards.All) && Core.CheckInventory(rewards, false)) && this.Story.QuestProgression(9003))) {
          Core.Logger("Conditions met: All rewards present and quest progression is complete. Exiting Persisting Mayhem quest.");
        } else {
          if ((((mayhemReward !== PersistingMayhemRewards.None) && Core.CheckInventory(mayhemReward, false)) && this.Story.QuestProgression(9003))) {
            Core.Logger("Conditions met: Specific reward present and quest progression is complete. Exiting Persisting Mayhem quest.");
          }
        }
      }
      return;
    }
    Core.AddDrop(rewards);
    this.Farm.Experience(95);
    while ((!Bot.ShouldStop() && !shouldReturnEarly)) {
      Core.EnsureAccept(9003);
      Core.HuntMonster("ultradrakath", "Champion of Chaos", "Trace of Chaos", 13, false, true);
      if (completeOnce) {
        Core.EnsureComplete(9003);
        Core.Logger("Persisting Mayhem quest completed.");
        return;
      } else {
        if ((rewardSelection === PersistingMayhemRewards.All)) {
          Core.EnsureCompleteChoose(9003, Core.QuestRewards(9003));
          if (Core.CheckInventory(Core.QuestRewards(9003), false)) {
            Core.Logger("All rewards present, exiting Persisting Mayhem quest.");
            return;
          }
        } else {
          if (!Core.CheckInventory(rewardSelection)) {
            Core.EnsureComplete(9003, rewardSelection);
            Core.Logger(`Persisting Mayhem quest completed for reward: ${rewardSelection}`);
          }
        }
      }
    }
  }
};
CoreHollowbornChaosEnvoy.StirringDiscordRewards = StirringDiscordRewards;
CoreHollowbornChaosEnvoy.prototype.StirringDiscordRewards = StirringDiscordRewards;
CoreHollowbornChaosEnvoy.InTheBeastsShadowRewards = InTheBeastsShadowRewards;
CoreHollowbornChaosEnvoy.prototype.InTheBeastsShadowRewards = InTheBeastsShadowRewards;
CoreHollowbornChaosEnvoy.UniqueQuarryRewards = UniqueQuarryRewards;
CoreHollowbornChaosEnvoy.prototype.UniqueQuarryRewards = UniqueQuarryRewards;
CoreHollowbornChaosEnvoy.WaveringIllusionsRewards = WaveringIllusionsRewards;
CoreHollowbornChaosEnvoy.prototype.WaveringIllusionsRewards = WaveringIllusionsRewards;
CoreHollowbornChaosEnvoy.ShadowsOfDisdainRewards = ShadowsOfDisdainRewards;
CoreHollowbornChaosEnvoy.prototype.ShadowsOfDisdainRewards = ShadowsOfDisdainRewards;
CoreHollowbornChaosEnvoy.PersistingMayhemRewards = PersistingMayhemRewards;
CoreHollowbornChaosEnvoy.prototype.PersistingMayhemRewards = PersistingMayhemRewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowbornChaosEnvoy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
