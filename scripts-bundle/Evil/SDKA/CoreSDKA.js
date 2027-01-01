// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/CoreSDKA.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");

var SDKAQuest = globalThis.SDKAQuest = { APennyforYourFoughts: 2089, DarkSpiritOrbs: 2065 };
var CoreSDKA = globalThis.CoreSDKA = class CoreSDKA {
  constructor() {
    this.OptionsStorage = "SupulchuresDoomKnightArmorOptions";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.SDKAItems = ["Sepulchure\u0027s DoomKnight Armor", "Arsenic", "Accursed Arsenic", "Accursed Arsenic of Doom", "Daggers of Destruction", "Shadow Daggers of Destruction", "Necrotic Daggers of Destruction", "Chromium", "Calamitous Chromium", "Calamitous Chromium of Doom", "Broadsword of Bane", "Shadow Broadsword of Bane", "Necrotic Broadsword of Bane", "Rhodium", "Reprehensible Rhodium", "Reprehensible Rhodium of Doom", "Bow to the Shadows", "ShadowBow of the Shadows", "Necrotic Bow of the Shadow", "Experimental Dark Item", "Dark Energy", "Dark Spirit Orb", "Corrupt Spirit Orb", "Ominous Aura", "Diabolical Aura", "Doom Aura", "DoomSquire Weapon Kit", "DoomSoldier Weapon Kit", "DoomKnight Weapon Kit", "DoomKnight Hood", "Elders\u0027 Blood", "Undead Energy", "Iron Hammer", "War Mummy Wrap", "Stone Hammer", "Grumpy Warhammer", "Shadow Terror Axe", "DoomCoin", "Dark Skull", "Shadow Creeper Enchant", "Shadow Serpent Scythe"];
    this.QuestProgression = false;
    this.Bot = Bot;
    this.Core = Core;
    this.sCore = Core;
  }
  get SelectedQuest() { return __singleton("SDKAQuest"); }
  set SelectedQuest(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    if ((Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor") || !Core.IsMember)) {
      Core.Logger((Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor") ? "Player already owns SDKA" : "Player is non-Member, membership is required for SDKA"));
      return;
    }
    (this.SelectedQuest = this.GetSelectedQuest());
    Core.AddDrop(this.SDKAItems);
    Core.Logger("Step 1/5: Unlock Hard Core Metals");
    this.UnlockHardCoreMetals();
    if (!Core.CheckInventory(["Arsenic", "Accursed Arsenic", "Accursed Arsenic of Doom", "Daggers of Destruction", "Shadow Daggers of Destruction", "Necrotic Daggers of Destruction"], true, false)) {
      this.Daily.HardCoreMetals(["Arsenic"], true);
    } else {
      if (!Core.CheckInventory(["Chromium", "Calamitous Chromium", "Calamitous Chromium of Doom", "Broadsword of Bane", "Shadow Broadsword of Bane", "Necrotic Broadsword of Bane"], true, false)) {
        this.Daily.HardCoreMetals(["Chromium"], true);
      } else {
        if (!Core.CheckInventory(["Rhodium", "Reprehensible Rhodium", "Reprehensible Rhodium of Doom", "Bow to the Shadows", "ShadowBow of the Shadows", "Necrotic Bow of the Shadow"], true, false)) {
          this.Daily.HardCoreMetals(["Rhodium"], true);
        }
      }
    }
    Core.Logger("Step 2/5: Getting Necrotic Daggers");
    this.NecroticDaggers();
    Core.Logger("Step 3/5: Getting Necrotic Broadsword");
    this.NecroticBroadsword();
    Core.Logger("Step 4/5: Getting Necrotic Bow");
    this.NecroticBow();
    Core.Logger("Step 5/5: Doing Quest: Summoning Sepulchure Armor, for SDKA");
    this.SummoningSepulchureArmor();
  }
  UnlockHardCoreMetals() {
    if ((!Core.IsMember || Core.isCompletedBefore(2098))) {
      Core.Logger((!Core.IsMember ? "Not a member, skipping." : "Hard Core Metals already unlocked, skipping."));
      return;
    }
    Core.AddDrop("Dark Energy", "Dark Spirit Orb", "DoomKnight Hood", "Experimental Dark Item", "Shadow Terror Axe", "Elders\u0027 Blood", "DoomCoin", "Shadow Creeper Enchant", "Shadow Serpent Scythe", "Dark Skull", "Corrupt Spirit Orb");
    if (!this.Story.QuestProgression(2069)) {
      Core.EnsureAccept(2069);
      this.DSO(40);
      Core.BuyItem("shadowfall", 100, "DoomKnight Hood");
      Core.AddDrop("Experimental Dark Item");
      Core.EnsureComplete(2069);
      Bot.Wait.ForPickup("Experimental Dark Item");
      Core.ToBank("Experimental Dark Item");
    }
    if (!this.Story.QuestProgression((Core.CheckInventory(8523) ? 2086 : 2087))) {
      Core.EnsureAccept((Core.CheckInventory(8523) ? 2086 : 2087));
      if (((!Core.IsMember && !Core.CheckInventory(2083)) || (Core.IsMember && !Core.CheckInventory([8523, 2083], true)))) {
        Core.Logger("You don\u0027t have the DoomKnight Class, Getting it for you. (\u002BWarrior/Healer if those aren\u0027t R10)");
        Core.BuyItem("trainers", 176, "Healer");
        this.Adv.RankUpClass("Healer");
        Core.BuyItem("trainers", 170, "Warrior");
        this.Adv.RankUpClass("Warrior");
        this.Adv.BuyItem("shadowfall", 100, 2083, 6309);
        Bot.Wait.ForPickup(2083);
        this.Adv.RankUpClass("DoomKnight", 2083);
      }
      this.Adv.RankUpClass("DoomKnight", (Core.IsMember ? ((Core.CheckInventory(8523) ? 8523 : 2083)) : 2083));
      Core.EquipClass(ClassType.Solo);
      Core.EnsureComplete((Core.CheckInventory(8523) ? 2086 : 2087));
      if ((Core.SoloClass !== "DoomKnight")) {
        Core.ToBank((Core.IsMember ? 8523 : 2083));
      }
    }
    if (!this.Story.QuestProgression(2088)) {
      Core.EnsureAccept(2088);
      this.Daily.EldersBlood();
      if (!Core.CheckInventory("Elders\u0027 Blood")) {
        Core.Logger(`Not enough "Elders' Blood", please do the daily upon daily reset.`, true, true);
      }
      Core.HuntMonster("battleundera", "Bone Terror", "Shadow Terror Axe", false);
      Core.EnsureComplete(2088);
      Core.ToBank("Elders\u0027 Blood");
    }
    if (!this.Story.QuestProgression(2089)) {
      this.Penny(true);
    }
    if (!this.Story.QuestProgression(2090)) {
      Core.EnsureAccept(2090);
      this.DSO(100);
      Core.HuntMonster("necrocavern", "Shadow Imp", "Dark Skull", false);
      Core.EnsureComplete(2090);
    }
  }
  FarmDSO(quant = 10500) {
    if (Core.CheckInventory("Dark Spirit Orb", quant)) {
      return;
    }
    (this.SelectedQuest = this.GetSelectedQuest());
    Core.Logger(`Selected farming Quest: ${this.SelectedQuest}`);
    if ((this.SelectedQuest === SDKAQuest.DarkSpiritOrbs)) {
      this.DSO(quant);
    } else {
      this.Penny(quant);
    }
  }
  GetSelectedQuest() {
    let selectedQuest = (((__c => __c == null ? null : __c.Get("SelectedQuest"))(Bot.Config)) ?? null);
    return ((selectedQuest === 0) ? (Core.IsMember ? SDKAQuest.APennyforYourFoughts : SDKAQuest.DarkSpiritOrbs) : selectedQuest);
  }
  Penny(quant = 10500, oneTime = false) {
    if ((Core.CheckInventory("Dark Spirit Orb", quant) && !oneTime)) {
      return;
    }
    Core.Logger((oneTime ? `oneTime set to: ${oneTime}` : `Farming "Dark Spirit Orb" ${Core.dynamicQuant("Dark Spirit Orb", false)} / ${quant}`));
    if (!oneTime) {
      this.UnlockHardCoreMetals();
    }
    Core.AddDrop("DoomCoin", "Dark Spirit Orb", "Shadow Creeper Enchant");
    if (Core.CheckInventory("DoomCoin")) {
      Core.Logger("Selling DoomCoin to ensure we have a fresh start to the quest ( its buggy appearntly)");
      Core.SellItem("DoomCoin", true);
    }
    Core.EquipClass(ClassType.Farm);
    if (oneTime) {
      Core.EnsureAccept(2089);
      Core.KillMonster("maul", "r7", "left", "Shelleton", "DoomCoin", 20, false, false);
      Core.EnsureComplete(2089);
      Bot.Wait.ForPickup("Dark Spirit Orb");
      return;
    } else {
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Spirit Orb", quant))) {
        Core.EnsureAccept(2089);
        Core.KillMonster("maul", "r7", "left", "Shelleton", "DoomCoin", 20, false, false);
        Core.EnsureComplete(2089);
        Bot.Wait.ForPickup("Dark Spirit Orb");
      }
      Core.CancelRegisteredQuests();
      Core.AbandonQuest(2089);
      return;
    }
  }
  DSO(quant = 10500) {
    if (Core.CheckInventory("Dark Spirit Orb", quant)) {
      return;
    }
    Core.AddDrop("Dark Spirit Orb", "Shadow Creeper Enchant", "Shadow Serpent Scythe", "Dark Energy");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Dark Spirit Orb", quant);
    Core.RegisterQuests(2065);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Dark Spirit Orb", quant)))) {
      Core.HuntMonster("bludrut2", "Shadow Creeper", "Shadow Creeper Enchant", false);
      Core.HuntMonster("bludrut4", "Shadow Serpent", "Shadow Serpent Scythe", false);
      Core.HuntMonster("ruins", "Dark Witch", "Shadow Whiskers", 6);
      if (Core.CheckInventory("Dark Energy", 5000)) {
        this.DoomMerge("Dark Spirit Orb", 100);
      }
    }
    Core.CancelRegisteredQuests();
  }
  DoomMerge(item, quant = 1) {
    return Core.BuyItem("necropolis", 423, item, quant);
  }
  DoomSquireWK(quant = 1) {
    let parsed = null;
    if (Core.CheckInventory("DoomSquire Weapon Kit", quant)) {
      return;
    }
    Core.FarmingLogger("DoomSquire Weapon Kit", quant);
    if (!Bot.Quests.IsUnlocked(2164)) {
      Core.Logger("DoomSquire Weapon Kit Quest locked, unlocking via metal upgrade...");
      let Metals = ["Arsenic", "Beryllium", "Chromium", "Palladium", "Rhodium", "Thorium", "Mercury"];
      let allItems = (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((x => ((x != null) && (Metals || []).includes(x.Name))));
      let metalEnum = ((((allItems || []).map((x => (Enum.TryParse(x.Name, true, null) ? parsed : null))) || []).find((x => (x != null))) ?? null) ?? HardCoreMetalsEnum.Arsenic);
      this.UpgradeMetal(metalEnum);
    }
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop("DoomSquire Weapon Kit");
    Core.RegisterQuests(2144);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("DoomSquire Weapon Kit", quant))) {
      if (!Core.CheckInventory("Iron Hammer")) {
        if (Core.CheckInventory(319)) {
          Core.BuyItem("swordhaven", 179, "Iron Hammer");
        } else {
          Core.HuntMonster("battleundera", "Skeletal Warrior", "Iron Hammer", false);
        }
      }
      Core.HuntMonster("sandcastle", "War Mummy", "War Mummy Wrap", false, false);
      Core.HuntMonster("noobshire", "Horc Noob", "Noob Blade Oil", false);
      Core.HuntMonster("farm", "Scarecrow", "Burlap Cloth", 4, false);
      Core.HuntMonster("lair", "Bronze Draconian", "Bronze Brush", false);
      Core.HuntMonster("bludrut", "Rock Elemental", "Elemental Stone Sharpener", false);
      Core.HuntMonster("nulgath", "Dark Makai", "Dark Makai Lacquer Finish", false);
      Bot.Wait.ForPickup("DoomSquire Weapon Kit");
      if (this.QuestProgression) {
        break;
      }
    }
    Core.CancelRegisteredQuests();
  }
  DoomSoldierWK(quant = 1) {
    if (Core.CheckInventory("DoomSoldier Weapon Kit", quant)) {
      return;
    }
    Core.FarmingLogger("DoomSoldier Weapon Kit", quant);
    if (!Bot.Quests.IsUnlocked(2164)) {
      Core.Logger("DoomSoldier Weapon Kit Quest Locked, Doing Previous Quest");
      this.DoomSquireWK(1);
      if (this.QuestProgression) {
        return;
      }
    }
    Core.AddDrop("DoomSoldier Weapon Kit");
    Core.RegisterQuests(2164);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("DoomSoldier Weapon Kit", quant))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("cornelis", "Stone Golem", "Stone Hammer", false);
      Core.HuntMonster("hachiko", "Dai Tengu", "Superior Blade Oil");
      Core.HuntMonster("vordredboss", "Shadow Vordred", "Shadow Lacquer Finish");
      Core.HuntMonster("anders", "Copper Sky Pirate", "Copper Awl");
      Core.HuntMonster("necrocavern", "Shadow Imp", "Shadowstone Sharpener");
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("lycan", "r4", "Left", "Chaos Vampire Knight", "Silver Brush", false);
      Core.KillMonster("sandport", "r3", "Right", "Tomb Robber", "Leather Case", false);
      Core.KillMonster("pines", "Path1", "Left", "LeatherWing", "LeatherWing Hide", 10, false);
      Bot.Wait.ForPickup("DoomSoldier Weapon Kit");
    }
    Core.CancelRegisteredQuests();
  }
  DoomKnightWK(item = "DoomKnight Weapon Kit", quant = 1) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    Core.FarmingLogger(item, quant);
    if (!Bot.Quests.IsUnlocked(2165)) {
      Core.Logger("DoomKnight Weapon Kit Quest Locked, Doing Previous Quest");
      this.DoomSoldierWK(1);
      (this.QuestProgression = false);
    }
    Core.AddDrop("DoomKnight Weapon Kit", "Dark Spirit Orb", "Corrupt Spirit Orb", "Ominous Aura", "Grumpy Warhammer");
    Core.EquipClass(ClassType.Solo);
    Bot.Quests.UpdateQuest(999);
    Core.RegisterQuests(2165);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.KillMonster("boxes", "Boss", "Left", "Sneeviltron", "Grumpy Warhammer", false);
      Core.KillKitsune("No. 1337 Blade Oil");
      Core.KillMonster("sandcastle", "r7", "Left", "Chaos Sphinx", "Gold Brush");
      Core.KillMonster("crashsite", "Boss", "Left", "ProtoSartorium", "Non-abrasive Power Powder");
      Core.KillMonster("necrocavern", "r13", "Left", "Shadow Dragon", "ShadowDragon Hide", 3);
      Core.KillMonster("dragonplane", "r9", "Left", "Moganth", "Moganth\u0027s Stone Sharpener");
      Core.KillMonster("akiba", "cave4boss", "Left", "Shadow Nukemichi", "Doom Lacquer Finish");
      Core.KillMonster("dreamnexus", "r7", "Left", "Dark Wyvern", "Dark Wyvern Hide Travel Case");
      Bot.Wait.ForPickup(item);
    }
    Core.CancelRegisteredQuests();
  }
  NecroticDaggers() {
    if (Core.CheckInventory("Necrotic Daggers of Destruction")) {
      Core.Logger("Daggers found, skipping");
      return;
    }
    if (!Core.CheckInventory(["Necrotic Daggers of Destruction", "Shadow Daggers of Destruction", "Daggers of Destruction"], true)) {
      if ((!Core.CheckInventory(["Accursed Arsenic of Doom", "Accursed Arsenic"], true) && !Core.CheckInventory("Ominous Aura", 2))) {
        let DSOQuantity = ((10500 - ((Bot.Inventory.GetQuantity("Corrupt Spirit Orb") * 100))) - ((Bot.Inventory.GetQuantity("Ominous Aura") * 5000)));
        this.FarmDSO(DSOQuantity);
      }
      if ((!Core.CheckInventory(["Accursed Arsenic of Doom", "Accursed Arsenic"], true) && !Core.CheckInventory("Ominous Aura", 2))) {
        let CSOQuantity = (105 - ((Bot.Inventory.GetQuantity("Ominous Aura") * 50)));
        if ((((CSOQuantity * 100)) > Bot.Inventory.GetQuantity("Dark Spirit Orb"))) {
          this.FarmDSO((CSOQuantity * 100));
        }
        this.DoomMerge("Corrupt Spirit Orb", CSOQuantity);
      }
      if ((!Core.CheckInventory(["Accursed Arsenic of Doom", "Accursed Arsenic"], true) && !Core.CheckInventory("Ominous Aura", 2))) {
        this.DoomMerge("Ominous Aura", 2);
      }
      if (!Core.CheckInventory(12476)) {
        if (!Core.CheckInventory("Accursed Arsenic")) {
          Core.FarmingLogger("Accursed Arsenic");
          Core.EnsureAccept(2110);
          Core.HuntMonster("bludrut4", "Shadow Serpent", "Dark Energy", 26, false);
          this.Daily.HardCoreMetals(["Arsenic"]);
          if (!Core.CheckInventory("Arsenic")) {
            Core.Logger(("Can\u0027t complete Accursed Arsenic Hex (Missing Arsenic).\n" + "This requires a daily, please run the bot again after the daily reset has occurred."));
            return;
          }
          this.FarmDSO(6);
          Core.HuntMonster("arcangrove", "Seed Spitter", "Deadly Knightshade", 16);
          Core.EnsureComplete(2110);
        }
        let CSOQuantity = (105 - ((Bot.Inventory.GetQuantity("Ominous Aura") * 50)));
        if ((((CSOQuantity * 100)) > Bot.Inventory.GetQuantity("Dark Spirit Orb"))) {
          this.FarmDSO((CSOQuantity * 100));
        }
        this.DoomMerge("Corrupt Spirit Orb", CSOQuantity);
        this.DoomMerge("Ominous Aura", 2);
        Core.BuyItem("dwarfhold", 434, 12476, 778);
      }
      Core.FarmingLogger("Daggers of Destruction");
      this.DoomSquireWK();
      this.FarmDSO(50);
      this.DoomMerge("Daggers of Destruction");
    }
    if (Core.CheckInventory("Daggers of Destruction")) {
      Core.FarmingLogger("Shadow Daggers of Destruction");
      this.DoomSoldierWK();
      this.DoomKnightWK("Ominous Aura");
      this.DoomMerge("Shadow Daggers of Destruction");
    }
    if (Core.CheckInventory("Shadow Daggers of Destruction")) {
      Core.FarmingLogger("Necrotic Daggers of Destruction");
      this.DoomKnightWK();
      this.DoomMerge("Necrotic Daggers of Destruction");
    }
  }
  NecroticBroadsword() {
    if (Core.CheckInventory("Necrotic Broadsword of Bane")) {
      Core.Logger("Broadsword found, skipping.");
      return;
    }
    if (!Core.CheckInventory("Necrotic Daggers of Destruction")) {
      this.NecroticDaggers();
    }
    if (!Core.CheckInventory(["Necrotic Broadsword of Bane", "Shadow Broadsword of Bane", "Broadsword of Bane"], true)) {
      if (!Core.CheckInventory("Calamitous Chromium of Doom")) {
        if (!Core.CheckInventory("Calamitous Chromium")) {
          Core.FarmingLogger("Calamitous Chromium", 1);
          Core.AddDrop("Calamitous Chromium");
          Core.EnsureAccept(2112);
          Core.HuntMonster("bludrut4", "Shadow Serpent", "Dark Energy", 26, false);
          this.Daily.HardCoreMetals(["Chromium"]);
          if (!Core.CheckInventory("Chromium")) {
            Core.Logger(("Can\u0027t complete Calamitous Chromium Hex (Missing Chromium).\n" + "This requires a daily, please run the bot again after the daily reset has occurred."));
            return;
          }
          this.FarmDSO(6);
          Core.HuntMonster("arcangrove", "Seed Spitter", "Deadly Knightshade", 16);
          Core.EnsureComplete(2112);
          Bot.Wait.ForPickup("Calamitous Chromium");
        }
        Core.FarmingLogger("Calamitous Chromium of Doom");
        this.OmninousAura();
        this.DoomKnightWK("Corrupt Spirit Orb", 5);
        Core.BuyItem("dwarfhold", 434, "Calamitous Chromium of Doom");
      }
      if (!Core.CheckInventory("Diabolical Aura")) {
        this.OmninousAura(25);
        this.DoomMerge("Diabolical Aura");
      }
      Core.FarmingLogger("Broadsword of Bane");
      this.DoomKnightWK("Corrupt Spirit Orb");
      this.DoomKnightWK("Dark Spirit Orb", 20);
      this.DoomSquireWK();
      this.DoomMerge("Broadsword of Bane");
    }
    if (Core.CheckInventory("Broadsword of Bane")) {
      Core.FarmingLogger("Shadow Broadsword of Bane");
      this.DoomKnightWK("Corrupt Spirit Orb");
      this.OmninousAura(1);
      this.DoomSoldierWK();
      this.DoomMerge("Shadow Broadsword of Bane");
    }
    if (Core.CheckInventory("Shadow Broadsword of Bane")) {
      Core.FarmingLogger("Necrotic Broadsword of Bane");
      this.DoomKnightWK();
      this.DoomMerge("Necrotic Broadsword of Bane");
    }
  }
  NecroticBow() {
    if (Core.CheckInventory("Necrotic Bow of the Shadow")) {
      Core.Logger("Bow found, skipping.");
      return;
    }
    if (!Core.CheckInventory("Necrotic Broadsword of Bane")) {
      this.NecroticBroadsword();
    }
    if (!Core.CheckInventory(["Necrotic Bow of the Shadow", "ShadowBow of the Shadows", "Bow to the Shadows"], true)) {
      if (!Core.CheckInventory("Reprehensible Rhodium of Doom")) {
        if (!Core.CheckInventory("Reprehensible Rhodium")) {
          Core.FarmingLogger("Reprehensible Rhodium");
          Core.AddDrop("Reprehensible Rhodium");
          Core.EnsureAccept(2114);
          Core.HuntMonster("bludrut4", "Shadow Serpent", "Dark Energy", 26, false);
          this.Daily.HardCoreMetals(["Rhodium"]);
          if (!Core.CheckInventory("Rhodium")) {
            Core.Logger(("Can\u0027t complete Reprehensible Rhodium Hex (Missing Rhodium).\n" + "This requires a daily, please run the bot again after the daily reset has occurred."));
            return;
          }
          this.FarmDSO(6);
          Core.HuntMonster("arcangrove", "Seed Spitter", "Deadly Knightshade", 16);
          Core.EnsureComplete(2114);
          Bot.Wait.ForPickup("Reprehensible Rhodium");
        }
        Core.FarmingLogger("Reprehensible Rhodium of Doom");
        this.OmninousAura();
        this.DoomKnightWK("Corrupt Spirit Orb", 5);
        Core.BuyItem("dwarfhold", 434, "Reprehensible Rhodium of Doom");
      }
      Core.FarmingLogger("Bow to the Shadows");
      this.DoomSquireWK();
      this.DoomKnightWK("Corrupt Spirit Orb");
      this.DoomKnightWK("Dark Spirit Orb", 13);
      this.PinpointBroadsword();
      this.Farm.BattleUnderB("Undead Energy", 17);
      this.DoomMerge("Bow to the Shadows");
    }
    if (Core.CheckInventory("Bow to the Shadows")) {
      Core.FarmingLogger("ShadowBow of the Shadows");
      this.DoomSoldierWK();
      this.DoomKnightWK("Corrupt Spirit Orb");
      Core.HuntMonster("bludrut4", "Shadow Serpent", "Dark Energy", 50, false);
      this.DoomMerge("ShadowBow of the Shadows");
    }
    if (Core.CheckInventory("ShadowBow of the Shadows")) {
      Core.FarmingLogger("Necrotic Bow of the Shadow");
      this.DoomKnightWK();
      this.DoomMerge("Necrotic Bow of the Shadow");
    }
  }
  SummoningSepulchureArmor() {
    if (Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
      return;
    }
    this.PinpointBow(500, 250);
    this.OmninousAura(125);
    this.PinpointBroadsword(75);
    Core.Logger((Core.CheckInventory("Doom Aura") ? "Doom Aura found." : "Farming for Doom Aura"));
    this.PinpointthePieces(2181, ["Doom Aura"], [1]);
    if (!Core.CheckInventory("Experimental Dark Item")) {
      Core.AddDrop("Experimental Dark Item");
      this.PinpointBow(50, 0);
      Core.BuyItem("shadowfall", 100, "DoomKnight Hood");
      Core.ChainComplete(2069);
      Bot.Wait.ForPickup("Experimental Dark Item");
    }
    this.DoomKnightWK();
    Core.AddDrop("Sepulchure\u0027s DoomKnight Armor");
    Core.EnsureAccept(2187);
    Core.HuntMonster("ruins", "Dark Elemental", "Heart of Darkness");
    Core.EnsureComplete(2187);
    Bot.Wait.ForDrop("Sepulchure\u0027s DoomKnight Armor");
    Bot.Wait.ForPickup("Sepulchure\u0027s DoomKnight Armor");
  }
  OmninousAura(quant = 5) {
    if (Core.CheckInventory("Ominous Aura", quant)) {
      return;
    }
    let Weapons = ["Necrotic Daggers of Destruction", "Necrotic Mace of Misery", "Necrotic Scythe of Scourge"];
    let Weapon = (((Weapons || []).find((w => Core.CheckInventory(w))) ?? null) ?? "Necrotic Daggers of Destruction");
    switch (Weapon) {
      case "Necrotic Daggers of Destruction":
        if (!Core.CheckInventory("Necrotic Daggers of Destruction")) {
          this.NecroticDaggers();
        }
        this.PinpointthePieces(2181, ["Ominous Aura"], [quant]);
        break;
      case "Necrotic Mace of Misery":
        if (Core.CheckInventory("Necrotic Mace of Misery")) {
          this.PinpointthePieces(2185, ["Ominous Aura"], [quant]);
        }
        break;
      case "Necrotic Scythe of Scourge":
        if (Core.CheckInventory("Necrotic Scythe of Scourge")) {
          this.PinpointthePieces(2184, ["Ominous Aura"], [quant]);
        }
        break;
      default:
        break;
    }
  }
  PinpointBroadsword(quant = 1) {
    if (Core.CheckInventory("Diabolical Aura", quant)) {
      return;
    }
    if (!Core.CheckInventory("Necrotic Broadsword of Bane", 1, false)) {
      this.NecroticBroadsword();
      Core.Logger(" \u0022Necrotic Broadsword of Bane\u0022 still not owned, most likely missing Daily metal stuffs, stopping", true);
    }
    this.PinpointthePieces(2183, ["Diabolical Aura"], [quant]);
  }
  PinpointBow(quantDSO, quantCSO) {
    if ((Core.CheckInventory("Dark Spirit Orb", quantDSO) && Core.CheckInventory("Corrupt Spirit Orb", quantCSO))) {
      return;
    }
    if (!Core.CheckInventory("Necrotic Bow of the Shadow", 1, false)) {
      this.NecroticBow();
      if (!Core.CheckInventory("Necrotic Bow of the Shadow", 1, false)) {
        Core.Logger(" \u0022Necrotic Bow of the Shadow\u0022 still not owned, most likely missing Daily metal stuffs, stopping", true);
      }
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Dark Spirit Orb", quantDSO);
    Core.FarmingLogger("Corrupt Spirit Orb", quantCSO);
    this.PinpointthePieces(2186, ["Dark Spirit Orb", "Corrupt Spirit Orb"], [quantDSO, quantCSO]);
  }
  PinpointthePieces(quest, items = null, quants = null) {
    if ((((items == null) || (quants == null)) || (items.length !== quants.length))) {
      return;
    }
    Core.AddDrop("Dark Energy", "Dark Spirit Orb", "Corrupt Spirit Orb", "Ominous Aura", "Diabolical Aura", "Doom Aura");
    Core.EquipClass(ClassType.Farm);
    for (let i = 0; (i < items.length); i++) {
      let item = items[i];
      let quant = quants[i];
      Core.FarmingLogger(item, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
        Core.EnsureAccept(quest);
        Core.KillMonster("lycan", "r4", "Left", "*", "DoomKnight Armor Piece", 10, false);
        Core.EnsureComplete(quest);
        for (let t = 0; (((t < 10) && !Bot.ShouldStop()) && !Bot.Inventory.Contains(item, quant)); t++) {
          Bot.Sleep(500);
        }
      }
    }
    Core.CancelRegisteredQuests();
    Core.JumpWait();
  }
  UpgradeMetal(metal) {
    let fullMetalName = "";
    let upgradeMetalQuest = 0;
    let forgeKeyQuest = 0;
    let forgekeyitemID = 0;
    switch (metal) {
      case HardCoreMetalsEnum.Arsenic:
        (fullMetalName = "Accursed Arsenic of Doom");
        (upgradeMetalQuest = 2110);
        (forgeKeyQuest = 2137);
        break;
      case HardCoreMetalsEnum.Beryllium:
        (fullMetalName = "Baneful Beryllium of Doom");
        (upgradeMetalQuest = 2111);
        (forgeKeyQuest = 2138);
        break;
      case HardCoreMetalsEnum.Chromium:
        (fullMetalName = "Calamitous Chromium of Doom");
        (upgradeMetalQuest = 2112);
        (forgeKeyQuest = 2139);
        break;
      case HardCoreMetalsEnum.Palladium:
        (fullMetalName = "Pernicious Palladium of Doom");
        (upgradeMetalQuest = 2113);
        (forgeKeyQuest = 2140);
        break;
      case HardCoreMetalsEnum.Rhodium:
        (fullMetalName = "Reprehensible Rhodium of Doom");
        (upgradeMetalQuest = 2114);
        (forgeKeyQuest = 2141);
        break;
      case HardCoreMetalsEnum.Thorium:
        (fullMetalName = "Treacherous Thorium of Doom");
        (upgradeMetalQuest = 2115);
        (forgeKeyQuest = 2142);
        break;
      case HardCoreMetalsEnum.Mercury:
        (fullMetalName = "Malefic Mercury of Doom");
        (upgradeMetalQuest = 2116);
        (forgeKeyQuest = 2143);
        break;
    }
    if (((Core.CheckInventory(fullMetalName) && Bot.Quests.HasBeenCompleted(forgeKeyQuest)) && this.Story.QuestProgression(2144))) {
      Bot.Log(`Required metal (${fullMetalName}) owned, and ForgeKey quest(${forgeKeyQuest}) complete`);
      return;
    }
    let ForgeQuestdata = Core.InitializeWithRetries((() => Core.EnsureLoad(forgeKeyQuest)));
    if ((ForgeQuestdata == null)) {
      Core.Logger(`Failed to load quest data for quest ID ${forgeKeyQuest}. Cannot proceed with metal upgrade.`);
      return;
    }
    (forgekeyitemID = ((((ForgeQuestdata.Requirements || []).find((x => ((x != null) && (x.Name === "Forge Key")))) ?? null)?.ID) ?? 0));
    if ((forgekeyitemID === 0)) {
      Core.Logger(`Failed to find the item ID for 'Forge Key' in quest ID ${forgeKeyQuest}. Cannot proceed with metal upgrade.`);
      return;
    }
    Core.Logger(`forge Key Quest: ${forgeKeyQuest} [Completed? ${Bot.Quests.HasBeenCompleted(forgeKeyQuest)}]\n Full Metal Name ${fullMetalName}\n Forge Key ItemID ${forgekeyitemID}`, "Information");
    if (!Core.CheckInventory(fullMetalName)) {
      let upgradeMetalName = ((String(fullMetalName || "").split(" ") || []).slice(0, 2) || []).join(" ");
      Core.AddDrop(fullMetalName);
      Core.FarmingLogger(fullMetalName, 1);
      if (!Core.CheckInventory(upgradeMetalName)) {
        Core.AddDrop(upgradeMetalName);
        Core.FarmingLogger(upgradeMetalName, 1);
        Core.EnsureAccept(upgradeMetalQuest);
        if (!Core.CheckInventory(metal)) {
          this.Daily.HardCoreMetals([String(metal)]);
        }
        if (!Core.CheckInventory(metal)) {
          Core.Logger((`Can't complete ${(String(fullMetalName || "").split(" ") || []).slice(0, 2).Join(" ")} Enchantment (missing ${metal}).\n` + "This requires a daily, please run the bot again after the daily reset has occurred."));
          return;
        }
        this.FarmDSO(6);
        Core.HuntMonster("arcangrove", "Seed Spitter", "Deadly Knightshade", 16);
        Core.HuntMonster("bludrut4", "Shadow Serpent", "Dark Energy", 26, false);
        Core.EnsureComplete(upgradeMetalQuest);
        Bot.Wait.ForPickup(upgradeMetalName);
        if (!Core.CheckInventory(upgradeMetalName)) {
          Core.Logger(`Failed to obtain ${upgradeMetalName}. Cannot continue the metal upgrade.`, true);
          return;
        }
      }
      if (!Bot.Quests.IsUnlocked(2165)) {
        let missingAuras = 0;
        if (!Core.CheckInventory("Ominous Aura", 2)) {
          (missingAuras = (2 - Bot.Inventory.GetQuantity("Ominous Aura")));
        }
        let requiredOrbs = (5 + ((missingAuras * 50)));
        if (!Core.CheckInventory("Corrupt Spirit Orb", requiredOrbs)) {
          let missingOrbs = (requiredOrbs - Bot.Inventory.GetQuantity("Corrupt Spirit Orb"));
          this.FarmDSO((missingOrbs * 100));
          this.DoomMerge("Corrupt Spirit Orb", missingOrbs);
        }
        if ((missingAuras > 0)) {
          this.DoomMerge("Ominous Aura", missingAuras);
        }
      } else {
        this.DoomKnightWK("Corrupt Spirit Orb", 5);
        this.DoomKnightWK("Ominous Aura", 2);
      }
      Core.BuyItem("dwarfhold", 434, fullMetalName);
    }
    if (!Core.CheckInventory(fullMetalName)) {
      Core.Logger(`Failed to obtain ${fullMetalName}. Cannot continue to the Forge Key quest.`, true);
      return;
    }
    if (!this.Story.QuestProgression(forgeKeyQuest)) {
      Core.AddDrop(fullMetalName);
      Core.AddDrop(forgekeyitemID);
      Core.EnsureAccept(forgeKeyQuest);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(forgekeyitemID))) {
        Core.KillMonster("dwarfhold", "Enter", "Spawn", "Albino Bat");
      }
      Core.EnsureComplete(forgeKeyQuest);
      Bot.Wait.ForPickup(fullMetalName);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSDKA();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
