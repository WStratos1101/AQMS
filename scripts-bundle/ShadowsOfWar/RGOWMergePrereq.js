// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/RGOWMergePrereq.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Good/BLoD/2UltimateBlindingLightofDestiny.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornDoomKnight/CoreHollowbornDoomKnight.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Other/Classes/DragonslayerGeneral.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Other/FireAvatarFavorFarm.js");
if (typeof Include === "function") Include("Other/WarFuryEmblem.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Other/Armor/FireChampionsArmor.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/BeetleQuests.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiegeMerge.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/ArmorOfAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/HelmOfAwe.js");
if (typeof Include === "function") Include("Good/SilverExaltedPaladin.js");
if (typeof Include === "function") Include("Other/Weapons/FortitudeAndHubris.js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/J6Saga.js");
if (typeof Include === "function") Include("Story/Nation/Bamboozle.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Extra/HatchTheEgg.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");
if (typeof Include === "function") Include("Other/ShadowDragonDefender.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Story/DjinnGate.js");
if (typeof Include === "function") Include("Other/Armor/MalgorsArmorSet.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/DeadLinesMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/ShadowflameFinaleMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/TimekeepMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/StreamwarMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/WorldsCoreMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/ManaCradleMerge.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");
if (typeof Include === "function") Include("Good/GearOfAwe/Awescended.js");
if (typeof Include === "function") Include("Story/Lair.js");
if (typeof Include === "function") Include("Chaos/ChampionDrakathMerge.js");

var UltraSpeakerMergePreReqs = globalThis.UltraSpeakerMergePreReqs = class UltraSpeakerMergePreReqs {
  constructor() {
    this.OptionsStorage = "Rgrow";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.AcquiescenceCount = 0;
    this.ElementalCoreCount = 0;
    this.InsigniasCount = 0;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get ADG() { return __singleton("AscendedDrakathGear"); }
  set ADG(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get HDK() { return __singleton("CoreHollowbornDoomKnight"); }
  set HDK(_v) {}
  get SoC() { return __singleton("CoreSoC"); }
  set SoC(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get SOWM() { return __singleton("CoreSoWMats"); }
  set SOWM(_v) {}
  get DFO() { return __singleton("DragonFableOrigins"); }
  set DFO(_v) {}
  get DSG() { return __singleton("DragonslayerGeneral"); }
  set DSG(_v) {}
  get FAFF() { return __singleton("FireAvatarFavorFarm"); }
  set FAFF(_v) {}
  get UBLOD() { return __singleton("UltimateBLoD"); }
  set UBLOD(_v) {}
  get WFE() { return __singleton("WarfuryEmblem"); }
  set WFE(_v) {}
  get FCA() { return __singleton("FireChampionsArmor"); }
  set FCA(_v) {}
  get BeetleQuests() { return __singleton("BeetleQuests"); }
  set BeetleQuests(_v) {}
  get Awescended() { return __singleton("Awescended"); }
  set Awescended(_v) {}
  get CHBP() { return __singleton("CoreHollowbornPaladin"); }
  set CHBP(_v) {}
  get MalgorsArmorSet() { return __singleton("MalgorsArmorSet"); }
  set MalgorsArmorSet(_v) {}
  get ChampionDrakathMerge() { return __singleton("ChampionDrakathMerge"); }
  set ChampionDrakathMerge(_v) {}
  get DAB() { return __singleton("DrakathArmorBot"); }
  set DAB(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Radiant Goddess of War", "Malgor Insignia", "Elemental Core", "Fire Avatar\u0027s Favor ", "Acquiescence", "Goddess Of War", "Goddess Of War Prestige Cloak", "Goddess Of War Blades", "Goddess of War Cloak", "War Blade of Strength", "War Blade of Courage", "War Blade of Power", "War Blade of Speed", "War Blade of Wisdom"] || [])));
    Core.SetOptions();
    this.GetPrereqs();
    Core.SetOptions(false);
  }
  GetPrereqs() {
    const __self = this;
    this.SoW.CompleteCoreSoW();
    if (Core.CheckInventory("Radiant Goddess of War")) {
      return;
    }
    GoW();
    if (!Core.CheckInventory("Goddess Of War")) {
      return;
    }
    Core.AddDrop("Radiant Goddess of War");
    Core.EnsureAccept(9184);
    this.Farm.Experience();
    this.FCA.GetFireChampsArmor();
    this.BeetleQuests.WarlordRewards("Void Beetle Warlord");
    this.Awescended.GetAwe();
    this.CHBP.GetSpecific("Classic Hollowborn Paladin Armor");
    this.MalgorsArmorSet.GetSet(false, ["Malgor the ShadowLord"]);
    let requiredItems = ["Empowered Drakath Armor", "Fire Champion\u0027s Armor", "Void Beetle Warlord", "Malgor the ShadowLord", "Classic Hollowborn Paladin Armor", "Awescended"];
    if (Core.CheckInventory(requiredItems)) {
      Core.EnsureComplete(9184);
    } else {
      for (const item of __iter(requiredItems)) {
        if (!Core.CheckInventory(item)) {
          Core.Logger(`Missing ${item}`);
        }
      }
      Bot.Wait.ForPickup("Radiant Goddess of War");
      if (Core.CheckInventory("Radiant Goddess of War")) {
        Core.Logger("Congrats!!!!");
      } else {
        Core.Logger("Still missing Goddess Of War prereqs.");
      }
    }
    Core.BuyItem("ultraspeaker", 2248, 72921, 11443);
    function GoddessOfWarBlades() {
      if (Core.CheckInventory("Goddess Of War Blades")) {
        return;
      }
      __self.SoC.LagunaBeach();
      for (const blade of __iter(["War Blade of Courage", "War Blade of Power", "War Blade of Speed", "War Blade of Strength", "War Blade of Wisdom"])) {
        if (Core.CheckInventory(blade)) {
          continue;
        }
        switch (blade) {
          case "War Blade of Courage":
            __self.BLOD.BrilliantAura(50);
            __self.BLOD.BlindingAura(1);
            (__self.InsigniasCount += 7);
            (__self.AcquiescenceCount += 10);
            Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
            break;
          case "War Blade of Power":
            Core.AddDrop(11475);
            while (!Core.CheckInventory(11475, 30)) {
              Core.KillMonster("lair", "Hole", "Center", "*", false, false);
            }
            __self.DSG.EnchantedScaleandClaw(250, 0);
            (__self.InsigniasCount += 7);
            (__self.AcquiescenceCount += 10);
            Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
            break;
          case "War Blade of Speed":
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("shadowfallwar", "Skeletal Fire Mage", "Ultimate Darkness Gem", 75, false);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Death\u0027s Oversight", 5, false);
            (__self.InsigniasCount += 7);
            (__self.AcquiescenceCount += 10);
            Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
            break;
          case "War Blade of Strength":
            __self.SoW.Tyndarius();
            Core.AddDrop("Fire Avatar\u0027s Favor");
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(8244);
            while ((!Bot.ShouldStop() && !Core.CheckInventory("Fire Avatar\u0027s Favor", 25))) {
              Core.KillMonster("fireavatar", "r4", "Right", "*", "Onslaught Defeated", 6);
              Core.KillMonster("fireavatar", "r6", "Left", "*", "Elemental Defeated", 6);
              Bot.Wait.ForPickup("Fire Avatar\u0027s Favor");
            }
            Core.CancelRegisteredQuests();
            (__self.InsigniasCount += 7);
            (__self.AcquiescenceCount += 10);
            (__self.ElementalCoreCount += 25);
            Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
            break;
          case "War Blade of Wisdom":
            Core.AddDrop("Fragment of the Queen", "ShadowChaos Mote");
            Core.EquipClass(ClassType.Solo);
            Bot.Quests.UpdateQuest(8094);
            Core.HuntMonster("transformation", "Queen of Monsters", "Fragment of the Queen", 13, false);
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(7700);
            Core.HuntMonster("lagunabeach", "Flying Fisheye", "ShadowChaos Mote", 250, false);
            Bot.Wait.ForPickup("ShadowChaos Mote");
            Core.CancelRegisteredQuests();
            (__self.InsigniasCount += 7);
            (__self.AcquiescenceCount += 10);
            Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
            break;
        }
      }
    }
    function GoddessOfWarCloak() {
      if (Core.CheckInventory("Goddess of War Cloak")) {
        return;
      }
      (__self.AcquiescenceCount += 10);
      (__self.InsigniasCount += 10);
      Core.Logger(`New totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
    }
    function GoW() {
      if (Core.CheckInventory("Goddess Of War")) {
        return;
      }
      if ((((Bot.Config.Get("UseInsigsonEmpDrkArm") && !Core.CheckInventory("Empowered Drakath Armor")) && Core.CheckInventory("Champion Drakath Insignia", 5)) && Core.CheckInventory(25779))) {
        __self.DAB.DrakathArmorQuest();
        Core.Join("championdrakath");
        Bot.Wait.ForMapLoad("championdrakath");
        while ((!Bot.ShouldStop() && (Bot.Shops.ID !== 2055))) {
          Bot.Shops.Load(2055);
          Bot.Wait.ForActionCooldown(GameActions.LoadShop);
          Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === 2055))), 20);
          Core.Sleep(1000);
        }
        Bot.Shops.BuyItem("Empowered Drakath Armor");
        Bot.Wait.ForItemBuy();
      }
      __self.UBLOD.PurifiedUndeadDragonEssence(3);
      if (!Core.CheckInventory(43712, 50)) {
        Core.EquipClass(ClassType.Solo);
        Core.AddDrop(43712);
        Core.RegisterQuests(6311);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(43712, 50))) {
          Core.KillMonster("northmountain", "r7", "Left", "Izotz");
        }
        Core.CancelRegisteredQuests();
      }
      __self.SOWM.DragonsTear();
      __self.ADG.AscendedGear("Ascended Blade of Awe");
      __self.DFO.DragonFableOriginsAll();
      __self.HDK.ADKFalls(true);
      GoddessOfWarCloak();
      GoddessOfWarBlades();
      Core.Logger(`Final totals: InsigniasCount: ${__self.InsigniasCount}, AcquiescenceCount: ${__self.AcquiescenceCount}, ElementalCoreCount: ${__self.ElementalCoreCount}`, "Update Counts");
      __self.SOWM.Acquiescence(__self.AcquiescenceCount);
      __self.SOWM.ElementalCore(__self.ElementalCoreCount);
      (__self.AcquiescenceCount = 0);
      (__self.ElementalCoreCount = 0);
      if (Core.CheckInventory(["Goddess Of War Blades", "Goddess of War Cloak"])) {
        Core.BuyItem("ultraspeaker", 2248, 72921, 11443);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraSpeakerMergePreReqs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
