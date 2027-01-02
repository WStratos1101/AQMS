// Transpiled by AQMS Roslyn AST Transpiler from Darkon/MergeShops/ArcanaInvokerResourceMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Other/MergeShops/TerminaTempleMerge.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Other/MergeShops/GooseMerge.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Other/MergeShops/BrightForestMerge.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalArena.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Other/MergeShops/DoomLegacyMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialChallengerMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SpoilsofLightMerge.js");
if (typeof Include === "function") Include("Seasonal/NewYear/ArchiveofTimeMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/CrocriverMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SuperSlayinMerge.js");
if (typeof Include === "function") Include("Story/DreamPalace.js");
if (typeof Include === "function") Include("Other/MergeShops/DreampalaceMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/BonecastleMerge.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialRealmMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/3LittleWolvesHousesMerge.js");
if (typeof Include === "function") Include("Other/Various/Potions.js");
if (typeof Include === "function") Include("Story/CruxShip.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MoonlightKhopeshMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ThirdspellMerge.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/MergeShops/ShadowMerge.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");
if (typeof Include === "function") Include("Story/FableForest.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var ArcanaInvokerResourceMerge = globalThis.ArcanaInvokerResourceMerge = class ArcanaInvokerResourceMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get GooseMerge() { return __singleton("GooseMerge"); }
  set GooseMerge(_v) {}
  get BrightForestMerge() { return __singleton("BrightForestMerge"); }
  set BrightForestMerge(_v) {}
  get TerminaTempleMerge() { return __singleton("TerminaTempleMerge"); }
  set TerminaTempleMerge(_v) {}
  get InfernalArena() { return __singleton("InfernalArena"); }
  set InfernalArena(_v) {}
  get DLM() { return __singleton("DoomLegacyMerge"); }
  set DLM(_v) {}
  get CCM() { return __singleton("CelestialChallengerMerge"); }
  set CCM(_v) {}
  get SOLM() { return __singleton("SpoilsofLightMerge"); }
  set SOLM(_v) {}
  get AOTM() { return __singleton("ArchiveofTimeMerge"); }
  set AOTM(_v) {}
  get CM() { return __singleton("CrocriverMerge"); }
  set CM(_v) {}
  get SSM() { return __singleton("SuperSlayinMerge"); }
  set SSM(_v) {}
  get DPM() { return __singleton("DreampalaceMerge"); }
  set DPM(_v) {}
  get BCM() { return __singleton("BonecastleMerge"); }
  set BCM(_v) {}
  get CRM() { return __singleton("CelestialRealmMerge"); }
  set CRM(_v) {}
  get TLWHM() { return __singleton("ThreeLittleWolvesHousesMerge"); }
  set TLWHM(_v) {}
  get PotionBuyer() { return __singleton("PotionBuyer"); }
  set PotionBuyer(_v) {}
  get MoonlightKhopeshMerge() { return __singleton("MoonlightKhopeshMerge"); }
  set MoonlightKhopeshMerge(_v) {}
  get ShadowMerge() { return __singleton("ShadowMerge"); }
  set ShadowMerge(_v) {}
  get ThirdspellMerge() { return __singleton("ThirdspellMerge"); }
  set ThirdspellMerge(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get CoreShadowofDoom() { return __singleton("CoreShadowofDoom"); }
  set CoreShadowofDoom(_v) {}
  get FableForest() { return __singleton("FableForest"); }
  set FableForest(_v) {}
  get VR() { return __singleton("VoidRefuge"); }
  set VR(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get CoreSS() { return __singleton("CoreSepulchure"); }
  set CoreSS(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Staff of Inversion", "BattleMage Armor", "Nightlocke War Staff", "Calamitous Warlic\u0027s Tome", "Dishpan Cleric Costume", "Chaotic Healer", "Battle Cleric of the Dragon", "Amia\u0027s Cult Secret", "Queen\u0027s Sage Scythe", "ShadowFlame Empress", "Fragment of the Queen", "Empress\u0027 Finger\u0027s Ring", "King Klunk\u0027s Crown", "Crowned Skull of Na\u0027al", "Zealous Crown", "Lich Emperor\u0027s Catalyst", "Blessed Abezeth", "Inquisitor of the Light", "Divine Guardian Of Aegis", "Chaos Weaver Cleric\u0027s Doctrine", "Love Token", "Time Heart", "Storm Heart", "Mercutio\u0027s Heart", "Racing Trophy", "Sphinx Sentinel", "Dread Deadmoor BattleAxe", "SMU Brutalcorn\u0027s Horn", "Ouroboros Scale", "Libran Scales", "Akriloth\u0027s Scale", "ArchFiend DragonKnight\u0027s Scale", "Fa\u0027s Gamer Fuel", "ARTX 3090 Controller", "Soulseeker\u0027s Grim Hood", "Nothing\u0027s Solus", "Lucky Pet", "Second Chance Coin", "Treasure Chest", "Ultra Lobthulu\u0027s Fortune", "Enchanted Martial Artist\u0027s Gi", "Strong Axe of Golmoth", "Fortitude Tonic", "Strong Drag\u0027s Intact Wing", "Chained Rune Bonebreaker", "Noble Sacrifice", "The Answer", "Astero\u0027s Insight", "Death\u0027s Oversight", "Death Pit Arena Medal", "Enchanted DeathKnight", "Super Death\u0027s Scythe Fragment", "Celestial Wings of Guiding", "Blessed Coffee Cup", "Northern Crown", "Azkorath\u0027s Wing", "Fiendish Outlaw", "Fiendish Remains", "Glass Horns", "Fiend Champion\u0027s Spike", "Earth Stone", "Dragon Runestone", "Arcangrove Tower House", "Nevanna\u0027s Revelation", "Star Scrap", "Rising Star Token", "Dark Stars", "Star Sapphire Fragment", "Moon Rock Fragments", "Blood Moon Warrior", "Celestial Khopesh", "The Moon\u0027s Reflection", "Golden Sun Seal", "Sun Zone Chit", "Armor of the Sun", "The Sun\u0027s Enlightenment", "Trumpet", "Judgment Tonic", "Enchanted Lance of Doom Reborn", "Minos\u0027 Sentence", "Darkon\u0027s Receipt", "Teeth", "La\u0027s Gratitude", "Astravian Medal", "A Melody", "Bandit\u0027s Correspondence", "Suki\u0027s Prestige", "Ancient Remnant", "Mourning Flower", "Unfinished Musical Score"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreShadowofDoom.DoAll();
    this.FableForest.StoryLine();
    this.AOR.SunlightZone();
    this.CoreSS.CompleteSS();
    this.Adv.StartBuyAllMerge("arcana", 2434, findIngredients, buyOnlyThis, buyMode);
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
        case "Staff of Inversion":
          Core.KillEscherion(req.Name, req.Temp);
          break;
        case "BattleMage Armor":
          __self.Adv.BuyItem("castleroof", 749, req.Name, 1, 12773);
          break;
        case "Nightlocke War Staff":
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("aqw3d", "r13", "Left", "Nightlocke Staff", req.Name, quant, req.Temp);
          break;
        case "Calamitous Warlic\u0027s Tome":
          Core.KillMonster("ruinedcrown", "r10", "Left", "Calamitous Warlic", req.Name, quant, req.Temp);
          break;
        case "Dishpan Cleric Costume":
          Core.KillMonster("cleric", "Frame3", "Left", "Chaos Dragon", req.Name, quant, req.Temp);
          break;
        case "Chaotic Healer":
          Core.FarmingLogger(req.Name, quant);
          __self.LOC.Hero();
          __self.Adv.BuyItem("newfinale", 891, req.Name);
          break;
        case "Battle Cleric of the Dragon":
          __self.TerminaTempleMerge.BuyAllMerge(req.Name);
          break;
        case "Amia\u0027s Cult Secret":
          Core.KillMonster("fotia", "r6", "Left", "Amia the Cult Leader", req.Name, quant, req.Temp);
          break;
        case "Queen\u0027s Sage Scythe":
          __self.GooseMerge.BuyAllMerge(req.Name);
          break;
        case "ShadowFlame Empress":
          __self.BrightForestMerge.BuyAllMerge(req.Name);
          break;
        case "Fragment of the Queen":
          Core.EquipClass(ClassType.Solo);
          Bot.Quests.UpdateQuest(8094);
          Core.HuntMonster("transformation", "Queen of Monsters", req.Name, quant, req.Temp);
          break;
        case "Empress\u0027 Finger\u0027s Ring":
          Core.HuntMonsterMapID("firstobservatory", 13, req.Name, quant, req.Temp);
          break;
        case "King Klunk\u0027s Crown":
          Core.HuntMonster("evilwarnul", "Laken", req.Name, quant, req.Temp);
          break;
        case "Crowned Skull of Na\u0027al":
          Core.FarmingLogger(req.Name, quant);
          Core.UseDodgeClass();
          Core.Logger(`Doing story first: ${!Core.isCompletedBefore(9373)}`);
          if (!Core.isCompletedBefore(9377)) {
            Core.Logger("Boss: [Na\u0027al]\n this may take an hr or 2... or u may first try it so good luck (a kill has been gotten with VHL) so its confirmd able to be done...)");
            __self.InfernalArena.DoStory();
          }
          __self.Adv.BuyItem(Bot.Map.Name(), 2336, req.Name, quant);
          break;
        case "Zealous Crown":
          __self.DLM.BuyAllMerge(req.Name);
          break;
        case "Judgment Tonic":
          __self.PotionBuyer.INeedYourStrongestPotions(["Judgment Tonic"], [true], quant, true, true);
          break;
        case "Lich Emperor\u0027s Catalyst":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("warundead", "Lich Emperor", req.Name, quant, req.Temp, false);
          break;
        case "Blessed Abezeth":
          __self.CCM.BuyAllMerge(req.Name);
          break;
        case "Inquisitor of the Light":
          __self.SOLM.BuyAllMerge(req.Name);
          break;
        case "Divine Guardian Of Aegis":
          __self.AOTM.BuyAllMerge(req.Name);
          break;
        case "Chaos Weaver Cleric\u0027s Doctrine":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("chaosweb", "ChaosWeaver Cleric", req.Name, quant, req.Temp);
          break;
        case "Love Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("battlewedding", "Platinum Mech Dragon", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Time Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("portalmazec", "Vorefax ", req.Name, quant, req.Temp);
          break;
        case "Storm Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("pride", "Valsarian", req.Name, quant, req.Temp);
          break;
        case "Mercutio\u0027s Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mercutio", "Mercutio", req.Name, quant, req.Temp);
          break;
        case "Racing Trophy":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop("Racing Trophy");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.ChainComplete(746);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Sphinx Sentinel":
          __self.CM.BuyAllMerge(req.Name);
          break;
        case "Dread Deadmoor BattleAxe":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deadmoor", "Lucid Nightmare", req.Name, quant, req.Temp);
          break;
        case "SMU Brutalcorn\u0027s Horn":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ultrabrutalcorn", "SMU BrutalCorn", req.Name, quant, req.Temp);
          break;
        case "Ouroboros Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          let bellona = null;
          let sleih = null;
          Core.RegisterQuests(9443);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, req.Quantity))) {
            if ((Bot.Map.Name() !== "camlan")) {
              Core.Join("camlan");
            }
            if ((Bot.Player.Cell() !== "r9")) {
              Core.Jump("r9", "Let");
            }
            (bellona = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 22)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            (sleih = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 23)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            if ((Bot.TempInv.Contains("Bellona\u0027s Edict of War") && (bellona != null))) {
              Bot.Combat.Attack(22);
            } else {
              if ((Bot.TempInv.Contains("Sleih\u0027s Changeling Records") && (sleih != null))) {
                Bot.Combat.Attack(23);
              } else {
                if ((bellona != null)) {
                  Bot.Combat.Attack(22);
                } else {
                  if ((sleih != null)) {
                    Bot.Combat.Attack(23);
                  }
                }
              }
            }
            Bot.Sleep(200);
            if ((Bot.TempInv.Contains("Bellona\u0027s Edict of War") && Bot.TempInv.Contains("Sleih\u0027s Changeling Records"))) {
              Core.HuntMonster("camlan", "Metamorphosis Maw", "Alchemic Snake Scale", false);
            }
            Bot.Wait.ForQuestComplete(9443);
            Bot.Wait.ForPickup(req.ID);
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Libran Scales":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("lightoviacave", "Imbalanced Mage", req.Name, quant, req.Temp);
          break;
        case "Akriloth\u0027s Scale":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("shadowstrike", "Sepulchuroth", req.Name, quant, req.Temp);
          break;
        case "ArchFiend DragonKnight\u0027s Scale":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("underlair", "ArchFiend DragonKnight", req.Name, quant, req.Temp);
          break;
        case "Fa\u0027s Gamer Fuel":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("garden", "Fa", req.Name, quant, req.Temp);
          break;
        case "ARTX 3090 Controller":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mverse", "Major Mushroom", req.Name, quant, req.Temp);
          break;
        case "Soulseeker\u0027s Grim Hood":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("marsh2", "Soulseeker", req.Name, quant, req.Temp);
          break;
        case "Nothing\u0027s Solus":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("pocketdimension", "Nothing", req.Name, quant, req.Temp);
          break;
        case "Lucky Pet":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("pilgrimage", "Lucky", req.Name, quant, req.Temp);
          break;
        case "Second Chance Coin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7781);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Adv.BuyItem("onsen", 1926, "Gachapon Coin", false);
            Core.HuntMonster("yokaigrave", "Skello Kitty", "Skello Kitty Bone", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Treasure Chest":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("finalbattle", "r2", "Left", "*", req.Name, quant, req.Temp);
          break;
        case "Divine Elixir":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("poisonforest", "Xavier Lionfang", req.Name, quant, req.Temp);
          break;
        case "Ultra Lobthulu\u0027s Fortune":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ultralob", "Ultra Lobthulhu", req.Name, quant, req.Temp);
          break;
        case "Enchanted Martial Artist\u0027s Gi":
          __self.SSM.BuyAllMerge(req.Name);
          break;
        case "Strong Axe of Golmoth":
          __self.DPM.BuyAllMerge(req.Name);
          break;
        case "Fortitude Tonic":
          __self.PotionBuyer.INeedYourStrongestPotions(["Fortitude Tonic"], [true], quant, true, true);
          break;
        case "Strong Drag\u0027s Intact Wing":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dracocon", "Strong Drag", req.Name, quant, req.Temp);
          break;
        case "Chained Rune Bonebreaker":
        case "Chained Rune Bonebreakers":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("archportal", "High Legion Inquisitor", req.Name, quant, req.Temp);
          break;
        case "Noble Sacrifice":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("necrodungeon", 48, req.Name, quant, req.Temp);
          break;
        case "The Answer":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("battlefowl", "Zeuster Projection", req.Name, quant, req.Temp);
          break;
        case "Astero\u0027s Insight":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("fortressdelve", "Astero", req.Name, quant, req.Temp);
          break;
        case "Death\u0027s Oversight":
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("shadowattack", "Boss", "Left", "Death", req.Name, quant, req.Temp);
          break;
        case "Death Pit Arena Medal":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("deathpit", "Training Dummy", req.Name, quant, req.Temp);
          break;
        case "Enchanted DeathKnight":
          __self.BCM.BuyAllMerge(req.Name);
          break;
        case "Super Death\u0027s Scythe Fragment":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("superdeath", "Super Death", req.Name, quant, req.Temp);
          break;
        case "Celestial Wings of Guiding":
          __self.CRM.BuyAllMerge(req.Name);
          break;
        case "Blessed Coffee Cup":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5405);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("sandsea", "Oasis Monkey", "Pally Luwak Beans", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Northern Crown":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("snowmore", "Jon S\u0027NOOOOOOO", req.Name, quant, req.Temp);
          break;
        case "Azkorath\u0027s Wing":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("infernalspire", "Azkorath", req.Name, quant, req.Temp);
          break;
        case "Fiendish Outlaw":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("fiendpast", "Dage the Lich", req.Name, quant, req.Temp);
          break;
        case "Fiendish Remains":
          __self.VR.Storyline();
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9532);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("voidrefuge", "Paladin Ascendant", "Sussurating Helm", 3, false);
            Core.HuntMonster("voidrefuge", "Nation Outrider", "Scarred Coin", 8, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("voidrefuge", "Carnage", "Carnage\u0027s Ichor", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Glass Horns":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ashfallcamp", "Blackrawk", req.Name, quant, req.Temp);
          break;
        case "Fiend Champion\u0027s Spike":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("originul", "Fiend Champion", req.Name, quant, req.Temp);
          break;
        case "Earth Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3317);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Earth Elemental", "Earth Aura", 5, false);
            Core.HuntMonster("fableforest", "Undead Satyr", "Satyr Hoof", 5, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dragon Runestone":
          __self.Farm.DragonRunestone(quant);
          break;
        case "Arcangrove Tower House":
          __self.TLWHM.BuyAllMerge(req.Name);
          break;
        case "Nevanna\u0027s Revelation":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("gaiazor", "Nevanna", req.Name, quant, req.Temp);
          break;
        case "Star Scrap":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("starsinc", "Star Sprites", req.Name, quant, req.Temp);
          break;
        case "Rising Star Token":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("herolobby", "Training Partner", req.Name, quant, req.Temp);
          break;
        case "Dark Stars":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deadlines", "Eternal Dragon", req.Name, quant, req.Temp);
          break;
        case "Star Sapphire Fragment":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("skytower", "Star Sapphire", req.Name, quant, req.Temp);
          break;
        case "Moon Rock Fragments":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("lunacove", "r2", "Right", "*", req.Name, quant, req.Temp);
          break;
        case "Blood Moon Warrior":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("marchosiasfight", "Marchosias", req.Name, quant, req.Temp);
          break;
        case "Celestial Khopesh":
          __self.MoonlightKhopeshMerge.BuyAllMerge(req.Name);
          break;
        case "The Moon\u0027s Reflection":
          Bot.Quests.UpdateQuest(8000);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("Astravia", "The Moon", req.Name, quant, req.Temp);
          break;
        case "Golden Sun Seal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Paladin", req.Name, quant, req.Temp);
          break;
        case "Sun Zone Chit":
          let remainingQuant = (quant - Bot.Inventory.GetQuantity(req.Name));
          let maxRewardPerTurnIn = 35;
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.FarmingLogger(req.Name, quant);
            Core.EnsureAccept(9252);
            let infernalQty = ((remainingQuant < maxRewardPerTurnIn) ? 10 : 50);
            let seraphicQty = ((remainingQuant < maxRewardPerTurnIn) ? 10 : 50);
            let marineQty = ((remainingQuant < maxRewardPerTurnIn) ? 1 : 5);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("sunlightzone", "Marine Snow", "Marine Sample", marineQty);
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("sunlightzone", "r9", "left", "*", "seraphic sample", seraphicQty);
            Core.KillMonster("sunlightzone", "r8", "left", "*", "infernal sample", infernalQty);
            Core.EnsureCompleteMulti(9252);
            Bot.Wait.ForPickup(req.Name);
            (remainingQuant = (quant - Bot.Inventory.GetQuantity(req.Name)));
          }
          break;
        case "Armor of the Sun":
          __self.ThirdspellMerge.BuyAllMerge(req.Name);
          break;
        case "The Sun\u0027s Enlightenment":
          Bot.Quests.UpdateQuest(8256);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("astraviacastle", "The Sun", req.Name, quant, req.Temp);
          break;
        case "Trumpet":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("astraviajudge", "Trumpeter", req.Name, quant, req.Temp);
          break;
        case "Enchanted Lance of Doom Reborn":
          __self.ShadowMerge.BuyAllMerge(req.Name);
          break;
        case "Minos\u0027 Sentence":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("judgement", "Minos", req.Name, quant, req.Temp);
          break;
        case "Darkon\u0027s Receipt":
          __self.Darkon.FarmReceipt(quant);
          break;
        case "Teeth":
          __self.Darkon.Teeth(quant);
          break;
        case "La\u0027s Gratitude":
          __self.Darkon.LasGratitude(quant);
          break;
        case "Astravian Medal":
          __self.Darkon.AstravianMedal(quant);
          break;
        case "A Melody":
          __self.Darkon.AMelody(quant);
          break;
        case "Bandit\u0027s Correspondence":
          __self.Darkon.BanditsCorrespondence(quant);
          break;
        case "Suki\u0027s Prestige":
          __self.Darkon.SukisPrestiege(quant);
          break;
        case "Ancient Remnant":
          __self.Darkon.AncientRemnant(quant);
          break;
        case "Mourning Flower":
          __self.Darkon.WheelofFortune(quant, 0);
          break;
        case "Unfinished Musical Score":
          __self.Darkon.UnfinishedMusicalScore(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArcanaInvokerResourceMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
