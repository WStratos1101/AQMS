// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/CoreBLOD.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var WeaponOfDestiny = globalThis.WeaponOfDestiny = { Daggers: 0, Bow: 1, Mace: 2, Scythe: 3, Broadsword: 4, Blade: 5 };
var BLODMethod = globalThis.BLODMethod = { Fewest_Dailies: 0, Optimized: 1, Fewest_Hours: 2 };
var CoreBLOD = globalThis.CoreBLOD = class CoreBLOD {
  constructor() {
    this.BLoDItems = ["Blinding Light of Destiny", "Get Your Blinding Light of Destiny", "Copper", "Celestial Copper", "Celestial Copper of Destiny", "Mace of Destiny", "Bright Mace of Destiny", "Blinding Mace of Destiny", "Silver", "Sanctified Silver", "Sanctified Silver of Destiny", "Bow of Destiny", "Bright Bow of Destiny", "Blinding Bow of Destiny", "Barium", "Blessed Barium", "Blessed Barium of Destiny", "Blade of Destiny", "Bright Blade of Destiny", "Blinding Blade of Destiny", "Basic Weapon Kit", "Advanced Weapon Kit", "Ultimate Weapon Kit", "Bone Dust", "Undead Essence", "Undead Energy", "Blinding Light Fragments", "Spirit Orb", "Loyal Spirit Orb", "Bright Aura", "Brilliant Aura", "Blinding Aura"];
    this.LightMergeShopItems = null;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get BattleUnder() { return __singleton("BattleUnder"); }
  set BattleUnder(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  BlindingLightOfDestiny(method = BLODMethod.Optimized) {
    if (Core.CheckInventory("Blinding Light of Destiny")) {
      return;
    }
    Core.AddDrop(40187);
    if (!Core.CheckInventory(40187)) {
      if (Core.isCompletedBefore(7673)) {
        Core.ChainComplete(7673);
      } else {
        Bot.Drops.Add(this.BLoDItems);
        this.UnlockMineCrafting();
        switch (method) {
          case 0:
            this.GetBlindingWeapon(WeaponOfDestiny.Blade);
            break;
          case 1:
            this.GetBlindingWeapon(WeaponOfDestiny.Daggers);
            this.GetBlindingWeapon(WeaponOfDestiny.Mace);
            break;
          case 2:
            this.GetBlindingWeapon(WeaponOfDestiny.Mace);
            this.GetBlindingWeapon(WeaponOfDestiny.Bow);
            this.GetBlindingWeapon(WeaponOfDestiny.Blade);
            break;
        }
        this.BrilliantAura(75);
        this.BrightAura(125);
        this.LoyalSpiritOrb(250);
        this.SpiritOrb(500);
        this.BlindingAura(1);
        this.UltimateWK();
        Core.ChainComplete(2180);
      }
    }
    Core.BuyItem(Bot.Map.Name(), 1415, "Blinding Light of Destiny");
    Core.ToBank(40187);
  }
  UnlockMineCrafting() {
    if (Core.isCompletedBefore(2084)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.BuyQuest(2066, "doomwood", 276, "Blinding Light of Destiny Handle");
    this.Story.BuyQuest(2067, "doomwood", 276, "Bonegrinder Medal");
    if (!this.Story.QuestProgression(2082)) {
      Core.EnsureAccept(2082);
      Core.HuntMonster("battleunderb", "Skeleton Warrior", "Undead Essence", 25, false);
      Core.EnsureComplete(2082);
    }
    if (!this.Story.QuestProgression(2083)) {
      Core.EnsureAccept(2083);
      Core.HuntMonster("battleunderb", "Skeleton Warrior", "Bone Dust", 40, false);
      Core.EnsureComplete(2083);
    }
    if (!this.Story.QuestProgression(2084)) {
      Core.Logger("Doing Quest: [2084] \u0022A Loyal Follower\u0022");
      Core.EnsureAccept(2084);
      this.SpiritOrb(100);
      Core.HuntMonster("timevoid", "Ephemerite", "Celestial Compass");
      Core.EnsureComplete(2084);
    }
  }
  SpiritOrb(quant = 65000) {
    if (Core.CheckInventory("Spirit Orb", quant)) {
      return;
    }
    this.FarmFindingFrag(WeaponOfDestiny.Blade, "Spirit Orb", ((quant >= 65000) ? 65000 : quant));
    this.FarmFindingFrag(WeaponOfDestiny.Broadsword, "Spirit Orb", ((quant >= 65000) ? 65000 : quant));
    this.SoulSearching("Spirit Orb", ((quant >= 65000) ? 65000 : quant));
  }
  LoyalSpiritOrb(quant) {
    if (Core.CheckInventory("Loyal Spirit Orb", quant)) {
      return;
    }
    this.FarmFindingFrag(WeaponOfDestiny.Blade, "Loyal Spirit Orb", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Daggers, "Loyal Spirit Orb", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Scythe, "Loyal Spirit Orb", quant);
    if (Bot.Quests.IsUnlocked(2163)) {
      this.FarmUltimateWK("Loyal Spirit Orb", quant);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Loyal Spirit Orb", quant))) {
      Core.FarmingLogger("Loyal Spirit Orb", quant);
      this.SpiritOrb((100 * quant));
      this.LightMerge("Loyal Spirit Orb", quant);
    }
  }
  BrightAura(quant) {
    if (Core.CheckInventory("Bright Aura", quant)) {
      return;
    }
    this.FarmFindingFrag(WeaponOfDestiny.Bow, "Bright Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Broadsword, "Bright Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Scythe, "Bright Aura", quant);
    if (Bot.Quests.IsUnlocked(2163)) {
      this.FarmUltimateWK("Bright Aura", quant);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bright Aura", quant))) {
      Core.FarmingLogger("Bright Aura", quant);
      this.LoyalSpiritOrb((50 * quant));
      this.LightMerge("Bright Aura", quant);
    }
  }
  BrilliantAura(quant) {
    if (Core.CheckInventory("Brilliant Aura", quant)) {
      return;
    }
    this.FarmFindingFrag(WeaponOfDestiny.Mace, "Brilliant Aura", quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Brilliant Aura", quant))) {
      Core.FarmingLogger("Brilliant Aura", quant);
      this.BrightAura((25 * quant));
      this.LightMerge("Brilliant Aura", quant);
    }
  }
  BlindingAura(quant) {
    if (Core.CheckInventory("Blinding Aura", quant)) {
      return;
    }
    this.FarmFindingFrag(WeaponOfDestiny.Scythe, "Blinding Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Blade, "Blinding Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Broadsword, "Blinding Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Bow, "Blinding Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Mace, "Blinding Aura", quant);
    this.FarmFindingFrag(WeaponOfDestiny.Daggers, "Blinding Aura", quant);
  }
  SoulSearching(item = "Spirit Orb", quant = 1, farmSpiritOrbs = true) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(939)) {
      this.BattleUnder.BattleUnderC();
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop((farmSpiritOrbs ? ["Bone Dust", "Undead Energy", "Cavern Celestite", "Undead Essence", "Spirit Orb"] : ["Cavern Celestite", "Undead Essence", item]));
    Core.RegisterQuests((farmSpiritOrbs ? [2082, 2083, 939] : [939]));
    Core.FarmingLogger(item, quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.KillMonster("battleunderc", "r5", "Left", "Crystalized Jellyfish", "Jellyfish Soul", false);
      Core.KillMonster("battleundera", "r7", "Left", "Bone Terror", "Bone Terror Soul", false);
      Core.KillMonster("battleunderb", "r3", "Right", "Undead Champion", "Undead Champion Soul", false);
      Bot.Wait.ForPickup(item);
    }
    Core.CancelRegisteredQuests();
  }
  BoneSomeDust(quant = 10500) {
    if (Core.CheckInventory("Spirit Orb", quant)) {
      return;
    }
    Core.AddDrop("Bone Dust", "Undead Essence", "Undead Energy", "Spirit Orb");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Spirit Orb", quant);
    Core.RegisterQuests(2082, 2083);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Spirit Orb", quant))) {
      Core.KillMonster("battleunderb", "Enter", "Spawn", "Skeleton Warrior", false);
    }
    Core.CancelRegisteredQuests();
  }
  FindingFragments(weapon, item, quant = 1) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    this.GetBlindingWeapon(weapon);
    let quest = ((weapon === WeaponOfDestiny.Bow) ? 2174 : ((weapon === WeaponOfDestiny.Daggers) ? 2175 : ((weapon === WeaponOfDestiny.Mace) ? 2176 : ((weapon === WeaponOfDestiny.Scythe) ? 2177 : ((weapon === WeaponOfDestiny.Broadsword) ? 2178 : ((weapon === WeaponOfDestiny.Blade) ? 2179 : 0))))));
    Core.Logger("Selling \u0022Blinding Light Fragments\u0022 before starting this as it can bug out and just stay at 1/1 forever.. ( blame ae).");
    Core.Unbank("Blinding Light Fragments");
    Core.SellItem("Blinding Light Fragments", true);
    Core.AddDrop("Blinding Light Fragments");
    Core.AddDrop(Core.QuestRewards(quest));
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger(item, quant);
    if ((item === "Spirit Orb")) {
      if (Bot.Quests.IsUnlocked(2082)) {
        Core.AddDrop("Undead Essence");
        Core.RegisterQuests(2082);
      }
      if (Bot.Quests.IsUnlocked(2083)) {
        Core.AddDrop("Bone Dust");
        Core.RegisterQuests(2083);
      }
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.EnsureAccept(quest);
      Core.KillMonster("battleunderb", "Enter", "Spawn", "*", "Blinding Light Fragments", 10, false, false);
      Core.EnsureComplete(quest);
    }
    Core.CancelRegisteredQuests();
  }
  FarmFindingFrag(weapon, item, quant) {
    if (((!Core.CheckInventory(item, quant) && Core.isCompletedBefore(2163)) && ((Core.CheckInventory(`Blinding ${weapon} of Destiny`) || Core.CheckInventory(40187))))) {
      this.FindingFragments(weapon, item, quant);
    }
  }
  FarmUltimateWK(item, quant) {
    if (!Core.CheckInventory(item, quant)) {
      this.UltimateWK(item, quant);
    }
  }
  BasicWK(quant = 1) {
    if (Core.CheckInventory("Basic Weapon Kit", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Basic Wepon Kit", quant);
    Core.AddDrop("Basic Weapon Kit");
    if (!Bot.Quests.IsUnlocked(2136)) {
      Core.Logger("Unlocking \u0022Basic Weapon Kit\u0022 Quest!");
      let validMetals = [MineCraftingMetalsEnum.Aluminum, MineCraftingMetalsEnum.Barium, MineCraftingMetalsEnum.Gold, MineCraftingMetalsEnum.Iron, MineCraftingMetalsEnum.Copper, MineCraftingMetalsEnum.Silver, MineCraftingMetalsEnum.Platinum];
      let itemToUpgrade = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((i => Enum.TryParse(i.Name, null))) ?? null);
      this.UpgradeMetal(((itemToUpgrade != null) ? Enum.Parse(itemToUpgrade.Name) : MineCraftingMetalsEnum.Aluminum));
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Basic Weapon Kit", quant))) {
      Core.EnsureAccept(2136);
      Core.KillMonster("forest", "Forest3", "Left", "*", "Zardman\u0027s StoneHammer", 1, false);
      Core.KillMonster("noobshire", "North", "Left", "Horc Noob", "Noob Blade Oil");
      Core.KillMonster("farm", "Crop1", "Right", "Scarecrow", "Burlap Cloth", 4);
      if (!Bot.Quests.IsUnlocked(4614)) {
        Bot.Quests.UpdateQuest(4614);
      }
      Core.HuntMonster("pyramid", "Mummy", "Triple Ply Mummy Wrap", 7);
      Core.HuntMonster("pyramid", "Golden Scarab", "Golden Lacquer Finish");
      Core.HuntMonster("lair", "Bronze Draconian", "Bronze Brush");
      Core.HuntMonster("bloodtusk", "Rock", "Rocky Stone Sharpener");
      Core.EnsureComplete(2136);
      Bot.Wait.ForPickup("Basic Weapon Kit");
    }
  }
  AdvancedWK(quant = 1) {
    if (Core.CheckInventory("Advanced Weapon Kit", quant)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(2162)) {
      Core.Logger("Unlocking \u0022Advanced Weapon Kit\u0022 Quest!");
      this.BasicWK();
    }
    Core.FarmingLogger("Advanced Weapon Kit", quant);
    Core.AddDrop("Advanced Weapon Kit");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Advanced Weapon Kit", quant))) {
      Core.EnsureAccept(2162);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("hachiko", "Dai Tengu", "Superior Blade Oil");
      Core.HuntMonster("airstorm", "Lightning Ball", "Shining Lacquer Finish");
      Core.HuntMonster("faerie", "Cyclops Warlord", "Brass Awl");
      Core.HuntMonster("darkoviaforest", "Lich of the Stone", "Slate Stone Sharpener");
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("safiria", "c3", "Left", "Chaos Lycan", "WolfClaw Hammer", 1, false);
      Core.KillMonster("lycan", "r4", "Left", "Chaos Vampire Knight", "Silver Brush");
      Core.KillMonster("sandport", "r3", "Right", "Tomb Robber", "Leather Case");
      Core.KillMonster("pines", "Path1", "Left", "LeatherWing", "Leatherwing Hide", 10);
      Core.EnsureComplete(2162);
      Bot.Wait.ForPickup("Advanced Weapon Kit");
    }
  }
  UltimateWK(item = "Ultimate Weapon Kit", quant = 1) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    if (!Bot.Quests.IsUnlocked(2163)) {
      Core.Logger("Unlocking \u0022Ultimate Weapon Kit\u0022 Quest!");
      this.AdvancedWK();
    }
    Core.AddDrop("Ultimate Weapon Kit", "Blinding Light Fragments", "Bright Aura", "Spirit Orb", "Loyal Spirit Orb");
    Core.FarmingLogger(item, quant);
    Bot.Quests.UpdateQuest(999);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.EnsureAccept(2163);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("dragonplane", "r2", "Right", "Earth Elemental", "Great Ornate Warhammer", 1, false, false);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("greendragon", "Boss", "Left", "Greenguard Dragon", "Greenguard Dragon Hide", 3, false);
      Core.KillMonster("sandcastle", "r7", "Left", "Chaos Sphinx", "Gold Brush", false);
      Core.KillMonster("crashsite", "Boss", "Left", "ProtoSartorium", "Non-abrasive Power Powder", false);
      Core.JumpWait();
      Core.KillKitsune("No. 1337 Blade Oil", false);
      Core.KillMonster("citadel", "m14", "Left", "Grand Inquisitor", "Blinding Lacquer Finish", false);
      Core.HuntMonster("djinn", "Harpy", "Suede Travel Case", false);
      Core.KillMonster("roc", "Enter", "Spawn", "Rock Roc", "Sharp Stone Sharpener", false);
      Core.EnsureComplete(2163);
      Bot.Wait.ForPickup(item);
    }
  }
  GetBlindingWeapon(weapon) {
    let weaponName = `Blinding ${weapon} of Destiny`;
    if (Core.CheckInventory(weaponName)) {
      return;
    }
    if (Core.CheckInventory(40187)) {
      Core.BuyItem(Bot.Map.Name(), 1415, weaponName);
      Core.ToBank(40187);
      return;
    }
    this.GetBrightWeapon(weapon);
    this.UltimateWK();
    this.LightMerge(weaponName);
  }
  GetBrightWeapon(weapon) {
    let weaponName = `Bright ${weapon} of Destiny`;
    if (Core.CheckInventory(weaponName)) {
      return;
    }
    this.GetBaseWeapon(weapon);
    let weaponReqs = ((((this.LightMergeShopItems = this.LightMergeShopItems ?? Core.GetShopItems("necropolis", 422))) || []).find((item => (item.Name === weaponName))) ?? null).Requirements;
    this.GetMergeRequirements(weaponReqs, ((weaponReqs || []).find((item => (item.Name === (weapon + " of Destiny")))) ?? null).ID);
    this.LightMerge(weaponName);
  }
  GetBaseWeapon(weapon) {
    let weaponName = (weapon + " of Destiny");
    if (Core.CheckInventory(weaponName)) {
      return;
    }
    let weaponReqs = ((((this.LightMergeShopItems = this.LightMergeShopItems ?? Core.GetShopItems("necropolis", 422))) || []).find((item => (item.Name === weaponName))) ?? null).Requirements;
    let metal = ((weaponReqs || []).find((req => String(req.Name || "").toLowerCase().endsWith(String("of Destiny" || "").toLowerCase()))) ?? null);
    this.UpgradeMetal(Enum.Parse("MineCraftingMetalsEnum", String(metal.Name || "").split(" ")[1]));
    this.GetMergeRequirements(weaponReqs, metal.ID);
    this.LightMerge(weaponName);
  }
  GetMergeRequirements(requirements, exceptions) {
    for (const req of __iter((requirements || []).filter((r => !(exceptions || []).includes(r.ID))))) {
      switch (req.ID) {
        case 12503:
          this.BasicWK(req.Quantity);
          break;
        case 12544:
          this.AdvancedWK(req.Quantity);
          break;
        case 12184:
          this.SpiritOrb(req.Quantity);
          break;
        case 12311:
          this.LoyalSpiritOrb(req.Quantity);
          break;
        case 6537:
          this.BrilliantAura(req.Quantity);
          break;
        case 6535:
          this.BrightAura(req.Quantity);
          break;
        case 11285:
          this.Farm.BattleUnderB("Undead Energy", req.Quantity);
          break;
      }
    }
  }
  UpgradeMetal(metal) {
    let fullMetalName = "";
    let upgradeMetalQuest = 0;
    let forgeKeyQuest = 0;
    let forgekeyitemID = 0;
    switch (metal) {
      case MineCraftingMetalsEnum.Aluminum:
        (fullMetalName = "Almighty Aluminum of Destiny");
        (upgradeMetalQuest = 2103);
        (forgeKeyQuest = 2129);
        break;
      case MineCraftingMetalsEnum.Barium:
        (fullMetalName = "Blessed Barium of Destiny");
        (upgradeMetalQuest = 2104);
        (forgeKeyQuest = 2130);
        break;
      case MineCraftingMetalsEnum.Gold:
        (fullMetalName = "Glorious Gold of Destiny");
        (upgradeMetalQuest = 2105);
        (forgeKeyQuest = 2131);
        break;
      case MineCraftingMetalsEnum.Iron:
        (fullMetalName = "Immortal Iron of Destiny");
        (upgradeMetalQuest = 2106);
        (forgeKeyQuest = 2132);
        break;
      case MineCraftingMetalsEnum.Copper:
        (fullMetalName = "Celestial Copper of Destiny");
        (upgradeMetalQuest = 2107);
        (forgeKeyQuest = 2133);
        break;
      case MineCraftingMetalsEnum.Silver:
        (fullMetalName = "Sanctified Silver of Destiny");
        (upgradeMetalQuest = 2108);
        (forgeKeyQuest = 2134);
        break;
      case MineCraftingMetalsEnum.Platinum:
        (fullMetalName = "Pious Platinum of Destiny");
        (upgradeMetalQuest = 2109);
        (forgeKeyQuest = 2135);
        break;
    }
    let ForgeQuestdata = Core.InitializeWithRetries((() => Core.EnsureLoad(forgeKeyQuest)));
    if ((ForgeQuestdata == null)) {
      Core.Logger(`Failed to load the quest ID ${forgeKeyQuest} for the Forge Key`);
      return;
    }
    (forgekeyitemID = ((((ForgeQuestdata.Requirements || []).find((x => ((x != null) && (x.Name === "Forge Key")))) ?? null)?.ID) ?? 0));
    if ((forgekeyitemID === 0)) {
      Core.Logger(`Failed to find the item ID for the Forge Key from the quest ID ${forgeKeyQuest}`);
      return;
    }
    let upgradeMetalName = (String(fullMetalName || "").split(" ") || []).slice(0, 2).Join(" ");
    if (!Core.CheckInventory(fullMetalName)) {
      Core.FarmingLogger(fullMetalName, 1);
      if (!Core.CheckInventory(upgradeMetalName)) {
        Core.AddDrop(upgradeMetalName);
        Core.FarmingLogger(upgradeMetalName, 1);
        Core.EnsureAccept(upgradeMetalQuest);
        if (!Core.CheckInventory(metal)) {
          this.Daily.MineCrafting([String(metal)]);
        }
        if (!Core.CheckInventory(metal)) {
          Core.Logger((`Can't complete ${(String(fullMetalName || "").split(" ") || []).slice(0, 2).Join(" ")} Enchantment (missing ${metal}).\n` + "This requires a daily, please run the bot again after the daily reset has occurred."), true, true);
        }
        this.Farm.BattleUnderB("Undead Energy", 25);
        this.SpiritOrb(5);
        Core.HuntMonster("arcangrove", "Seed Spitter", "Paladaffodil", 25);
        Core.EnsureComplete(upgradeMetalQuest);
        Bot.Wait.ForPickup(upgradeMetalName);
      }
      this.BrightAura(2);
      this.LoyalSpiritOrb(5);
      Core.BuyItem("dwarfhold", 434, fullMetalName);
    }
    if (!Bot.Quests.IsUnlocked(2136)) {
      Bot.Log("Doing Quest to Unlock Basic Weapon Kit (hopefully...)");
      Core.AddDrop(fullMetalName);
      Core.EnsureAccept(forgeKeyQuest);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(forgekeyitemID))) {
        Core.KillMonster("dwarfhold", "Enter", "Spawn", "Albino Bat");
      }
      Core.EnsureComplete(forgeKeyQuest);
      Bot.Wait.ForPickup(fullMetalName);
    }
  }
  LightMerge(item, quant = 1) {
    return Core.BuyItem("necropolis", 422, item, quant);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreBLOD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
