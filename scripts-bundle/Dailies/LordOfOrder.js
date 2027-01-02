// Transpiled by AQMS Roslyn AST Transpiler from Dailies/LordOfOrder.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Nation/CitadelRuins.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");

var LordOfOrder = globalThis.LordOfOrder = class LordOfOrder {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CR() { return __singleton("CitadelRuins"); }
  set CR(_v) {}
  get DFO() { return __singleton("DragonFableOrigins"); }
  set DFO(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLoO();
    Core.SetOptions(false);
  }
  GetLoO(rankUpClass = true, getExtras = false) {
    if (((((Core.CheckInventory([50741, 50576], true, false) && !getExtras) && Core.isCompletedBefore(7165))) || (((getExtras && Core.CheckInventory(Core.QuestRewards(7165), false)) && Core.isCompletedBefore(7165))))) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Lord of Order");
      }
      if (getExtras) {
        Core.Logger("All desired rewards owned for LOO.");
      }
      return;
    }
    Core.Logger("\u2694\uFE0F Daily: Lord of Order Class");
    Core.Logger("It\u0027s a DAILY quest chain, 10 quests total, up to [7165]. One completes per run, per day. Read the logs below before you file a bug report.");
    this.Farm.Experience(50);
    if ((Bot.Quests.IsAvailable(7156) && !Core.isCompletedBefore(7156))) {
      Core.EnsureAccept(7156);
      Core.AddDrop(Core.QuestRewards(7156));
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("watchtower", "Chaorrupted Knight", "Pristine Blades of Order", false);
      Core.BuyItem("dreadrock", 1221, "Dreadrock Donation Receipt");
      Core.HuntMonster("deadmoor", "Banshee Mallora", "Deadmoor Spirits Helped", false);
      this.CR.MurrysQuests();
      this.CR.PolishsQuestsCitadelRuins();
      if (!Core.CheckInventory("Mage\u0027s Gratitude")) {
        Core.AddDrop("Mage\u0027s Gratitude");
        Core.EnsureAccept(6182);
        Core.HuntMonster("citadelruins", "Enn\u0027tr\u00F6py", "Enn\u0027tr\u00F6py Defeated", true);
        Core.EnsureComplete(6182);
      }
      Core.BuyItem("ravenscar", 614, "Ravenscar\u0027s Truth");
      Core.EnsureComplete(7156);
      Core.ToBank(Core.QuestRewards(7156));
      Core.Logger("\u2705 [1/10] Heart of Servitude [7156] complete. Servitude served. This is a DAILY \u2014 the chain continues tomorrow, not right now, calm down.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7157) && !Core.isCompletedBefore(7157))) {
      Core.EnsureAccept(7157);
      Core.AddDrop(Core.QuestRewards(7157));
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("dwarfprison", "Warden Elfis", "Warden Elfis Detained", false);
      Core.HuntMonster("prison", "Piggy Drake", "Piggy Drake Punished", false);
      Core.HuntMonster("mysteriousdungeon", "Mysterious Stranger", "Mysterious Stranger Foiled", false);
      Core.HuntMonster("dreammaster", "Calico Cobby", "Calico Cobby Crushed", false);
      Core.EnsureComplete(7157);
      Core.ToBank(Core.QuestRewards(7157));
      Core.Logger("\u2705 [2/10] Spirit of Justice [7157] complete. Justice: served, piping hot. DAILY quest \u2014 see you in the next 24h for #3.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7158) && !Core.isCompletedBefore(7158))) {
      Core.EnsureAccept(7158);
      Core.AddDrop(Core.QuestRewards(7158));
      Core.EquipClass(ClassType.Solo);
      this.Adv.BuyItem("tercessuinotlim", 1951, "Chaoroot", 15);
      Core.HuntMonster("chaosboss", "Ultra Chaos Warlord", "Chaotic War Essence", 15, false);
      Core.HuntMonster("shadowgates", "Chaorruption", "Chaorrupting Particles", 15, false);
      Bot.Quests.UpdateQuest(2814);
      Core.HuntMonster("stormtemple", "Chaos Lord Lionfang", "Purified Raindrop", 45, false);
      Core.EnsureComplete(7158);
      Core.ToBank(Core.QuestRewards(7158));
      Core.Logger("\u2705 [3/10] Purification of Chaos [7158] complete. Chaos purified, mildly inconvenienced. It\u0027s a DAILY \u2014 quest #4 unlocks tomorrow, patience.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7159) && !Core.isCompletedBefore(7159))) {
      Core.EnsureAccept(7159);
      Core.AddDrop(Core.QuestRewards(7159));
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("gaiazor", "Gaiazor", "Gaiazor\u0027s Cornerstone", false, Core.PublicDifficult);
      Bot.Quests.UpdateQuest(4361);
      Bot.Sleep(2000);
      Core.HuntMonster("treetitanbattle", "Dakka the Dire Dragon", "Dakka\u0027s Crystal", false);
      Core.HuntMonster("andre", "Giant Necklace", "Andre\u0027s Necklace Fragment", false);
      Core.JumpWait();
      Core.HuntMonster("desolich", "Desolich", "Desolich\u0027s Skull", false, Core.PublicDifficult);
      Core.EnsureComplete(7159);
      Core.ToBank(Core.QuestRewards(7159));
      Core.Logger("\u2705 [4/10] Steadfast Will [7159] complete. Will: steadfast\u0027d. DAILY quest, meaning daily \u2014 quest #5 waits for the sun to reset.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7160) && !Core.isCompletedBefore(7160))) {
      Core.EnsureAccept(7160);
      Core.AddDrop(Core.QuestRewards(7160));
      Core.EquipClass(ClassType.Solo);
      Core.KillKitsune("Hanzamune Dragon Koi Blade");
      Core.HuntMonster("ledgermayne", "Ledgermayne", "The Supreme Arcane Staff", false);
      Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
      if (!Core.CheckInventory("Safiria\u0027s Spirit Orb")) {
        Core.AddDrop("Safiria\u0027s Spirit Orb");
        Core.GetMapItem(5470, 1, "maxius");
        Bot.Wait.ForPickup("Safiria\u0027s Spirit Orb");
      }
      this.DFO.DragonFableOriginsAll();
      if (!Core.CheckInventory("Ice Katana")) {
        Core.AddDrop("Ice Katana");
        Core.EnsureAccept(6319);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("drakonnan", "Living Fire", "Inferno Heart");
        Core.EnsureComplete(6319);
      }
      Core.EnsureComplete(7160);
      Core.ToBank(Core.QuestRewards(7160));
      Core.Logger("\u2705 [5/10] Strike of Order [7160] complete. Halfway there. Still a DAILY. Still resets tomorrow. Still not a bug.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7161) && !Core.isCompletedBefore(7161))) {
      Core.EnsureAccept(7161);
      Core.AddDrop(Core.QuestRewards(7161));
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("elemental", "Tree of Destiny", "Unity of Life", false);
      Core.HuntMonster("orchestra", "Faust", "Harmony of Solace", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("cathedral", "Pactagonal Knight", "Teamwork Observed", 100, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("goose", "Queen\u0027s ArchSage", "Scroll of Enchantment", false);
      Core.EnsureComplete(7161);
      Core.ToBank(Core.QuestRewards(7161));
      Core.Logger("\u2705 [6/10] Harmony [7161] complete. Everyone\u0027s vibing. DAILY quest, quest #7 drops after your next reset \u2014 go touch grass.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7162) && !Core.isCompletedBefore(7162))) {
      Core.EnsureAccept(7162);
      Core.AddDrop(Core.QuestRewards(7162));
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("newfinale", "Alliance Healer", "Acolyte\u0027s Braille", false);
      Core.HuntMonster("wardwarf", "Drow Assassin", "Suppressed Drows", 50, false);
      Core.HuntMonster("warundead", "Skeletal Fire Mage", "Suppressed Undead", 50, false);
      Core.HuntMonster("warhorc", "Horc Warrior", "Suppressed Horcs", 50, false);
      Core.HuntMonster("weaverwar", "Weaver Queen\u0027s Hound", "Suppressed Weavers", 50, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("extriki", "Extriki", "Strength of Resilience", false);
      Core.EnsureComplete(7162);
      Core.ToBank(Core.QuestRewards(7162));
      Core.Logger("\u2705 [7/10] Ordinance [7162] complete. Ordinance ordinanced. DAILY quest \u2014 2 left after this, they\u0027re not going anywhere but neither is the reset timer.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7163) && !Core.isCompletedBefore(7163))) {
      Core.EnsureAccept(7163);
      Core.AddDrop(Core.QuestRewards(7163));
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("elfhame", "Guardian Spirit", "Law of Nature", false);
      Core.HuntMonster("deepchaos", "Kathool", "Law of Time", false);
      Core.HuntMonster("necrocavern", "ShadowStone Support", "Law of Gravity", false);
      Core.HuntMonster("blackholesun", "Reflecteract", "Law of Relativity", false);
      Core.HuntMonster("thunderfang", "Tonitru", "Law of Conservation of Energy", false);
      Core.HuntMonster("lair", "Red Dragon", "Law of Low Drop Rates", 100, false);
      Core.EnsureComplete(7163);
      Core.ToBank(Core.QuestRewards(7163));
      Core.Logger("\u2705 [8/10] Axiom [7163] complete. The Law of Low Drop Rates remains undefeated. DAILY quest \u2014 one more after tomorrow\u0027s reset, hang tight.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7164) && !Core.isCompletedBefore(7164))) {
      Core.EnsureAccept(7164);
      Core.AddDrop(Core.QuestRewards(7164));
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Weapon Imprint", 15, false);
      this.Farm.FishingREP(7);
      Core.BuyItem("greenguardwest", 363, "Lure of Order");
      this.Adv.GearStore(true);
      Core.KillXiang("Quixotic Mana Essence", 10, true);
      this.Adv.GearStore(true, true);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("yasaris", "Serepthys", "Inversion Infusion", 5, false);
      Core.EnsureComplete(7164);
      Core.ToBank(Core.QuestRewards(7164));
      Core.Logger("\u2705 [9/10] Blessing of Order [7164] complete. That\u0027s the last DAILY of the set \u2014 tomorrow\u0027s reset unlocks The Final Challenge. Almost there, don\u0027t rage quit now.");
      return;
    }
    if ((Bot.Quests.IsAvailable(7165) && !Core.isCompletedBefore(7165))) {
      Bot.Drops.Add(Core.QuestRewards(7165));
      Core.EnsureAccept(7165);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ultradrakath", "Champion of Chaos", "Champion of Chaos Confronted", false, Core.PublicDifficult);
      Bot.Drops.Add(50741);
      if (!Core.isCompletedBefore(7165)) {
        Core.EnsureComplete(7165, 50741);
        Bot.Wait.ForPickup(50741);
        Core.EnsureCompleteChoose(7165);
        Core.ToBank(Core.QuestRewards(7165).Except("Lord of Order"));
        Core.Logger("\uD83C\uDFC6 [10/10] The Final Challenge [7165] complete. That\u0027s all 10 LOO dailies down \u2014 Lord of Order is FULLY finished. No more dailies today, no more quests, nothing. Go outside.");
        if (rankUpClass) {
          this.Adv.RankUpClass("Lord of Order");
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LordOfOrder();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
