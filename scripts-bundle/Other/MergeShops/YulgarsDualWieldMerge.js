// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/YulgarsDualWieldMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Other/WeaponReflection.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");
if (typeof Include === "function") Include("Other/Weapons/GoldenBladeOfFate.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/MergeShops/NulgathDiamondMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SpiritHunterMerge[Mem].js");
if (typeof Include === "function") Include("Story/Bludrut.js");

var YulgarsDualWieldMerge = globalThis.YulgarsDualWieldMerge = class YulgarsDualWieldMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DW() { return __singleton("DualWield"); }
  set DW(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  get SRoD() { return __singleton("SRoD"); }
  set SRoD(_v) {}
  get juggernaut() { return __singleton("JuggernautItemsofNulgath"); }
  set juggernaut(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get TLC() { return __singleton("TheLeeryContract"); }
  set TLC(_v) {}
  get GBOF() { return __singleton("GoldenBladeOfFate"); }
  set GBOF(_v) {}
  get HOB() { return __singleton("HollowbornOblivionBlade"); }
  set HOB(_v) {}
  get NDM() { return __singleton("NulgathDiamondMerge"); }
  set NDM(_v) {}
  get SHM() { return __singleton("SpiritHunterMerge"); }
  set SHM(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Weapon Reflection", "Boom Went The Dynamite", "TheWicked", "Oblivion of Nulgath", "Overlord\u0027s DoomBlade", "Blessed Coffee Cup", "Party Slasher Birthday Sword", "Rapier of Skulls", "Unarmed", "Frostbite", "A Rock", "Phoenix Blade of Nulgath", "Shadow Spear of Nulgath", "Guardian of Virtue", "Leviasea Sword", "Iron Dreadsaw", "Blood Axe Of Destruction", "PainSaw of Eidolon", "Hanzamune Dragon Koi Blade", "Ugly Stick", "Balrog Blade", "Legendary Magma Sword", "Dragon Saw", "Overfiend Blade of Nulgath", "Bone Sword", "Honor Guard\u0027s Blade", "Ceremonial Legion Blade", "Alteon\u0027s Pride", "Ddog Sea Serpent Sword", "Eternity Blade", "Blinding Light of Destiny", "Crystal Claymore", "Dark Crystal Claymore", "Soulreaper of Nulgath", "Grumpy Warhammer", "Crystal Phoenix Blade of Nulgath", "Maximillian\u0027s Whip", "Mystic Pencil of Endless Scribbles", "WarpForce War Shovel 20K", "Godly Mace of the Ancients", "Mace of the Grand Inquisitor", "KneeCapper", "Morning Star", "Axe of the Black Knight", "Cruel Axe of Midnight", "Platinum Axe of Destiny", "Star Sword", "Big 100K", "Blister\u0027s Chainsaw 08", "Golden Phoenix Sword", "Hydra Blade", "Crusader Sword", "Bloodriver", "Star Sword Breaker", "ReignBringer", "Balor\u0027s Cruelty", "Default Sword", "Iron Spear", "Undead Plague Spear", "Mighty Sword Of The Dragons", "Necrotic Sword of Doom", "Burning Blade Of Abezeth", "Blade of Awe", "Abaddon\u0027s Terror", "Krom\u0027s Brutality", "Burn it Down", "Shadow Terror Axe", "DragonBlade of Nulgath", "ShadowReaper Of Doom", "Cysero\u0027s Potato", "Kuro\u0027s Wrath", "Lilith Katana", "Mammoth Crusher Blade", "Light Prismatic Katana", "Corpse Maker of Nulgath", "Excavated Glaive: Sword", "Golden Blade of Fate", "Blade of Affliction", "Hex Blade of Nulgath", "Shadowworn", "Bane of Nulgath", "Hollowborn Oblivion Blade", "Loyalty Blade of the Nation", "Katana of Revontheus", "Risoluto", "Soul Terror Sword", "Fiendish Blood Blade", "SpiritHunter Katana"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.CheckInventory("Golden 8th Birthday Candle")) {
      Core.BuyItem(Bot.Map.Name(), 1317, "Golden 8th Birthday Candle");
    }
    Core.Sleep(1500);
    if (!Core.CheckInventory("Golden 8th Birthday Candle")) {
      Core.Logger("Golden Candle not found - stopping bot.", true);
      return;
    }
    this.Adv.StartBuyAllMerge("nostalgiaquest", 1311, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Weapon Reflection":
          Core.AddDrop(req.Name);
          if (!Core.CheckInventory(req.Name)) {
            Core.EnsureAccept(5518);
            Core.HuntMonster("nostalgiaquest", "Skeletal Viking", "Reflected Glory", 5);
            Core.HuntMonster("nostalgiaquest", "Skeletal Warrior", "Divided Light", 5);
            Core.EnsureComplete(5518);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Boom Went The Dynamite":
          if (!Core.IsMember) {
            return;
          }
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("banished", "Desterrat Moya", req.Name, quant, false);
          break;
        case "TheWicked":
          Core.Logger(`You don't own ${req.Name} (Rare)`);
          break;
        case "Oblivion of Nulgath":
          __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Oblivion_of_Nulgath);
          break;
        case "Overlord\u0027s DoomBlade":
          if (Core.HasAchievement(27, "ip0")) {
            Core.BuyItem(Bot.Map.Name(), 340, req.Name);
          } else {
            Core.Logger(`You don't have access to this shop for ${req.Name}`);
          }
          break;
        case "Blessed Coffee Cup":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5405);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("sandsea", "Oasis Monkey", "Pally Luwak Beans", false);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Party Slasher Birthday Sword":
        case "Rapier of Skulls":
          Core.Logger(`You don't own ${req.Name} (Rare)`);
          break;
        case "Unarmed":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to Obtain`);
            return;
          }
          __self.Adv.BuyItem(Bot.Map.Name(), 1536, req.Name);
          break;
        case "Frostbite":
          if ((!Core.IsMember || (!Core.isCompletedBefore(793)))) {
            Core.Logger(`You require Membership for ${req.Name}, or you're not part of the Legion`);
            return;
          }
          if (!Core.CheckInventory("Frosted Falchion")) {
            __self.Adv.BuyItem("blindingsnow", 236, "Frosted Falchion");
          }
          __self.Legion.FarmLegionToken(70);
          __self.Adv.BuyItem("underworld", 238, req.Name);
          break;
        case "A Rock":
          if (!Bot.Inventory.Contains(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Phoenix Blade of Nulgath":
          if ((!Core.IsMember || ((!Core.CheckInventory(5373)) && (!Core.CheckInventory(4809))))) {
            Core.Logger(`You don't own any of the pets/Membership to get ${req.Name}`);
            return;
          }
          if (Core.CheckInventory(5373)) {
            Core.EnsureAccept(2558);
          } else {
            if (Core.CheckInventory(4809)) {
              Core.EnsureAccept(558);
            }
          }
          Core.AddDrop(__self.Nation.bagDrops);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("lair", "Red Dragon", "Phoenix Blade", false);
          __self.Nation.FarmDarkCrystalShard(5);
          __self.Nation.FarmDiamondofNulgath(10);
          __self.Nation.FarmTaintedGem(5);
          __self.Nation.FarmUni13(1);
          Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Sigil");
          Core.AddDrop(req.Name);
          if (Core.CheckInventory(5373)) {
            Core.EnsureComplete(2558);
          } else {
            if (Core.CheckInventory(4809)) {
              Core.EnsureComplete(558);
            }
          }
          Core.RemoveDrop(__self.Nation.bagDrops);
          Core.ToBank(__self.Nation.bagDrops);
          break;
        case "Shadow Spear of Nulgath":
        case "Guardian of Virtue":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Leviasea Sword":
          if ((!Core.CheckInventory(req.Name) && !Core.IsMember)) {
            Core.Logger(`You require Membership for ${req.Name}`);
            return;
          }
          if ((!Core.CheckInventory(req.Name) && Core.IsMember)) {
            __self.Adv.BuyItem("yulgar", 69, req.Name);
          }
          break;
        case "Iron Dreadsaw":
          if (!Core.CheckInventory(req.Name)) {
            if (!Core.CheckInventory("Raw Dreadsaw")) {
              Core.Logger(`You dont own Raw Dreadsaw, getting it first`);
              __self.Nation.ApprovalAndFavor(10, 0);
              __self.Nation.FarmDiamondofNulgath(5);
              __self.Nation.FarmTaintedGem(10);
              __self.Adv.BuyItem("archportal", 1211, "Raw Dreadsaw");
            }
            __self.Nation.ApprovalAndFavor(40, 20);
            __self.Nation.FarmGemofNulgath(10);
            __self.Adv.BuyItem("archportal", 1211, req.Name);
          }
          break;
        case "Blood Axe Of Destruction":
          Core.EquipClass(ClassType.Farm);
          if (!Core.CheckInventory(req.Name)) {
            Core.KillMonster("infernalspire", "r2", "Left", "*", req.Name, false);
          }
          break;
        case "PainSaw of Eidolon":
          if (!Core.CheckInventory("Undead Champion")) {
            Core.Logger(`You don't own Undead Champion - go and complete the Legion intro (requires 1200 AC)`);
            return;
          }
          Core.AddDrop("PainSaw of Eidolon", "Judgement Scythe", "Soul Eater Advanced", "Legion Token");
          Core.RegisterQuests(824);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && (!Core.CheckInventory(req.Name)))) {
            Core.KillMonster("marsh2", "End", "Left", 72, "Soul Scythe", 1, false);
            Core.KillMonster("marsh2", "End", "Left", "Lesser Shadow Serpent", "Potent Viper\u0027s Blood");
            Core.HuntMonster("battleundera", "Skeletal Ice Mage", "Frostbit Skull", 15);
          }
          if (Core.CheckInventory("Judgement Scythe")) {
            Core.ToBank("Judgement Scythe");
          }
          if (Core.CheckInventory("Soul Eater Advanced")) {
            Core.ToBank("Soul Eater Advanced");
          }
          Core.ToBank("Legion Token");
          break;
        case "Hanzamune Dragon Koi Blade":
          Core.EquipClass(ClassType.Solo);
          Core.KillKitsune(req.Name, quant, req.Temp);
          break;
        case "Ugly Stick":
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("newbie", 39, req.Name);
          }
          break;
        case "Balrog Blade":
          if (Core.HasAchievement(5)) {
            __self.Adv.BuyItem(Bot.Map.Name(), 5, req.Name);
          } else {
            Core.Logger(`You don't have access to this shop for ${req.Name}`);
          }
          break;
        case "Legendary Magma Sword":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Dragon Saw":
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("yulgar", 16, req.Name);
          }
          break;
        case "Overfiend Blade of Nulgath":
          if (!Core.CheckInventory(req.Name)) {
            __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Overfiend_Blade_of_Nulgath);
          }
          break;
        case "Bone Sword":
          if (!Core.CheckInventory(req.Name)) {
            Core.EnsureAccept(7);
            Core.RegisterQuests(5);
            Core.AddDrop(req.Name);
            while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Small Skull", 8))) {
              Core.HuntMonster("graveyard", "Big Jack Sprat");
            }
            Core.EnsureComplete(7);
          }
          break;
        case "Honor Guard\u0027s Blade":
        case "Ceremonial Legion Blade":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Alteon\u0027s Pride":
          if (!Core.CheckInventory(req.Name)) {
            if ((__self.Farm.FactionRank("Good") < 7)) {
              __self.Farm.GoodREP(7);
            }
            __self.Adv.BuyItem("castle", 88, req.Name);
          }
          break;
        case "Ddog Sea Serpent Sword":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          Core.EnsureAccept(554);
          __self.Nation.FarmUni13(1);
          Core.HuntMonster("underworld", "Undead Legend", "Undead Legend Rune", false);
          Core.EnsureCompleteChoose(554, ["Ddog Sea Serpent Sword"]);
          break;
        case "Eternity Blade":
          Core.EquipClass(ClassType.Solo);
          Core.EnsureAccept(3485);
          Core.HuntMonster("towerofdoom10", "Slugbutter", "Eternity Blade");
          Core.EnsureComplete(3485);
          break;
        case "Blinding Light of Destiny":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`Go and get ${req.Name} yourself.`);
            return;
          }
          break;
        case "Crystal Claymore":
          __self.Adv.BuyItem("castle", 48, req.Name);
          break;
        case "Dark Crystal Claymore":
          __self.Adv.BuyItem("shadowfall", 47, req.Name);
          break;
        case "Soulreaper of Nulgath":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          Core.AddDrop(req.Name);
          Core.EnsureAccept(571);
          if (!Core.CheckInventory("Godly Golden Dragon Axe")) {
            Core.EnsureAccept(554);
            __self.Nation.FarmUni13(1);
            Core.HuntMonster("underworld", "Undead Legend", "Undead Legend Rune", false);
            Core.EnsureCompleteChoose(554, ["Godly Golden Dragon Axe"]);
          }
          __self.Nation.FarmDiamondofNulgath(10);
          __self.Nation.FarmDarkCrystalShard(5);
          __self.Nation.FarmTaintedGem(5);
          __self.Nation.FarmUni13(1);
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory("Abaddon\u0027s Terror")) {
            Core.HuntMonster("twilight", "Abaddon", "Abaddon\u0027s Terror", false);
          }
          Core.EnsureComplete(571);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Grumpy Warhammer":
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.HuntMonster("boxes", "Sneeviltron", req.Name, false);
          }
          break;
        case "Crystal Phoenix Blade of Nulgath":
          if (!Core.CheckInventory(req.Name)) {
            __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Crystal_Phoenix_Blade_of_Nulgath);
          }
          break;
        case "Maximillian\u0027s Whip":
        case "Mystic Pencil of Endless Scribbles":
        case "WarpForce War Shovel 20K":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Godly Mace of the Ancients":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("citadel", 44, req.Name);
          }
          break;
        case "Mace of the Grand Inquisitor":
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.HuntMonster("citadel", "Grand Inquisitor", req.Name, false);
          }
          break;
        case "KneeCapper":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Morning Star":
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.HuntMonster("forest", "Boss Zardman", req.Name, false);
          }
          break;
        case "Axe of the Black Knight":
        case "Cruel Axe of Midnight":
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.KillMonster("greenguardwest", "BKWest15", "Down", "Black Knight", req.Name, false);
          }
          break;
        case "Platinum Axe of Destiny":
        case "Star Sword":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Big 100K":
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("swordhaven", 3, req.Name);
          }
          break;
        case "Blister\u0027s Chainsaw 08":
        case "Golden Phoenix Sword":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "Hydra Blade":
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("swordhaven", 4, req.Name);
          }
          break;
        case "Crusader Sword":
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.HuntMonster("citadel", "Crusader", req.Name, false);
          }
          break;
        case "Bloodriver":
        case "Star Sword Breaker":
          if (!Core.CheckInventory(req.Name)) {
            Core.Logger(`You don't own ${req.Name} (Rare)`);
            return;
          }
          break;
        case "ReignBringer":
          if (!Core.CheckInventory(req.Name)) {
            __self.Adv.BuyItem("swordhaven", 4, req.Name);
          }
          break;
        case "Balor\u0027s Cruelty":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          Core.EquipClass(ClassType.Solo);
          if (!Core.CheckInventory(req.Name)) {
            Core.HuntMonster("twilight", "Abaddon", req.Name, false);
          }
          break;
        case "Default Sword":
        case "Iron Spear":
          __self.Adv.BuyItem("yulgar", 16, req.Name);
          break;
        case "Undead Plague Spear":
          if (Core.HasAchievement(5)) {
            __self.Adv.BuyItem(Bot.Map.Name(), 5, req.Name);
          } else {
            Core.HuntMonster("graveyard", "Big Jack Sprat", req.Name, false);
          }
          break;
        case "Mighty Sword Of The Dragons":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Zellare\u0027s Death Scale", "Moganth\u0027s Death Scale", "Udaroth\u0027s Death Scale", "Cellot\u0027s Death Scale", "Mighty Sword Of The Dragons");
          Core.RegisterQuests(3343);
          Bot.Quests.UpdateQuest(1416);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name))) {
            Core.HuntMonster("wind", "Cellot", "Cellot\u0027s Death Scale", false);
            Core.HuntMonster("fire", "Zellare", "Zellare\u0027s Death Scale", false);
            Core.HuntMonster("water", "Udaroth", "Udaroth\u0027s Death Scale", false);
            Core.HuntMonster("dragonplane", "Moganth", "Moganth\u0027s Death Scale", false);
          }
          break;
        case "Necrotic Sword of Doom":
          Core.Logger(`Go and get ${req.Name} yourself.`);
          break;
        case "Burning Blade Of Abezeth":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("celestialarenad", "Aranx", "Champion Sash", 20, false);
          __self.Adv.BuyItem("celestialarena", 1474, "Burning Blade Of Abezeth");
          break;
        case "Blade of Awe":
          __self.Farm.BladeofAweREP(6, true);
          break;
        case "Abaddon\u0027s Terror":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("twilight", "Abaddon", req.Name, false);
          break;
        case "Krom\u0027s Brutality":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("forest", "Boss Zardman", req.Name, false);
          break;
        case "Phoenix Blade":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("lair", "Red Dragon", "Phoenix Blade", false);
          break;
        case "Burn it Down":
          if (!__self.Daily.CheckDailyv2(187, true, true, req.Name)) {
            Core.Logger(`${req.Name} owned, or daily unavailable`);
            return;
          }
          Core.AddDrop(req.Name);
          Core.EnsureAccept(187);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("portalundead", "Enter", "Spawn", "*", "Fire Gem");
          Core.EnsureComplete(187);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Shadow Terror Axe":
        case "Soul Terror Sword":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("battleundera", "Bone Terror", req.Name, false);
          break;
        case "DragonBlade of Nulgath":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} requires Membership to obtain`);
            return;
          }
          __self.DBoN.GetDragonBlade(true);
          break;
        case "ShadowReaper Of Doom":
          __self.SRoD.ShadowReaperOfDoom();
          break;
        case "Cysero\u0027s Potato":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5528);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("nostalgiaquest", "Zardman Grunt", "Enchanted Rubber Ducky", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Kuro\u0027s Wrath":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("river", "Kuro", req.Name, quant, false, false);
          break;
        case "Lilith Katana":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("elemental", "Mana Golem", req.Name, quant, false, false);
          break;
        case "Mammoth Crusher Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("lair", "Bronze Draconian", req.Name, quant, false, false);
          break;
        case "Light Prismatic Katana":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("akiba", 131, req.Name, quant);
          break;
        case "Corpse Maker of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.TLC.QuestItems(TheLeeryContract.RewardsSelection.Corpse_Maker_of_Nulgath);
          break;
        case "Excavated Glaive: Sword":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("artistalley", 753, req.Name, quant);
          break;
        case "Golden Blade of Fate":
          Core.FarmingLogger(req.Name, quant);
          __self.GBOF.GetGBoF();
          break;
        case "Blade of Affliction":
          Core.FarmingLogger(req.Name, quant);
          Core.BuyItem("Tercessuinotlim", 68, req.Name, quant);
          break;
        case "Hex Blade of Nulgath":
        case "Bane of Nulgath":
          __self.Nation.NulgathLarvae(req.Name, quant);
          break;
        case "Shadowworn":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("shadowrealmpast", "Shadow Lord", req.Name, quant, false, false);
          break;
        case "Hollowborn Oblivion Blade":
          Core.FarmingLogger(req.Name, quant);
          __self.HOB.GetBlade();
          break;
        case "Loyalty Blade of the Nation":
          __self.NDM.BuyAllMerge(req.Name);
          break;
        case "Katana of Revontheus":
          Core.Logger(`${req.Name} is rare, it can't be farmed.`);
          break;
        case "Risoluto":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("necrocavern", "Chaos Vordred", req.Name, quant, false, false);
          break;
        case "Fiendish Blood Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("bludrut4", "Groglurk", req.Name, quant, false, false);
          break;
        case "SpiritHunter Katana":
          __self.SHM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YulgarsDualWieldMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
