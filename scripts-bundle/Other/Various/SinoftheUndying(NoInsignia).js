// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/SinoftheUndying(NoInsignia).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasKingdom.js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");
if (typeof Include === "function") Include("Story/Legion/AtlasFalls.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");
if (typeof Include === "function") Include("Legion/Various/VulcarsMerge.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/LetitBurn(SoulEssence).js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/UnderworldTeamMerge.js");
if (typeof Include === "function") Include("Legion/MergeShops/SoulForgeMerge.js");

var SinoftheSinoftheUndyingNoInsignia = globalThis.SinoftheSinoftheUndyingNoInsignia = class SinoftheSinoftheUndyingNoInsignia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LR() { return __singleton("CoreLegion"); }
  set LR(_v) {}
  get HotLB() { return __singleton("HeadoftheLegionBeast"); }
  set HotLB(_v) {}
  get AtlasFalls() { return __singleton("AtlasFalls"); }
  set AtlasFalls(_v) {}
  get YnR() { return __singleton("CoreYnR"); }
  set YnR(_v) {}
  get VulcarsMerge() { return __singleton("VulcarsMerge"); }
  set VulcarsMerge(_v) {}
  get UnderworldTeamMerge() { return __singleton("UnderworldTeamMerge"); }
  set UnderworldTeamMerge(_v) {}
  get SoulForgeMerge() { return __singleton("SoulForgeMerge"); }
  set SoulForgeMerge(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(["Sin of the Undying", "Atlas Lion Pelt", "Beast Soul", "Broken Chain", "Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Atlas Regalia"] || [])));
    this.GetSword();
    Core.SetOptions(false);
  }
  GetSword() {
    Core.AddDrop("Sin of the Undying", "Atlas Lion Pelt", "Beast Soul", "Broken Chain", "Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Atlas Regalia");
    this.AtlasFalls.Storyline();
    Core.EnsureAccept(10146);
    if (!Core.CheckInventory("Atlas Lion Pelt", 20)) {
      Core.FarmingLogger("Atlas Lion Pelt", 20);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Atlas Lion Pelt", 20))) {
        Core.EnsureAccept(10126);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("atlaskingdom", "Atlas Leo", "Leo\u0027s Fang", 6);
        Core.HuntMonster("atlaskingdom", "Atlas Elite", "Elite Pedigree", 6);
        Core.HuntMonster("atlaskingdom", "Executioner Ladon", "Ladon\u0027s Golden Apple");
        Core.EnsureComplete(10126);
        Bot.Wait.ForPickup("Atlas Lion Pelt");
      }
    }
    if (!Core.CheckInventory("Beast Soul", 20)) {
      this.Adv.GearStore(false);
      if (Core.CheckInventory("ArchPaladin")) {
        Core.Equip("ArchPaladin");
      } else {
        Core.EquipClass(ClassType.Solo);
      }
      Core.FarmingLogger("Beast Soul", 20);
      Core.HuntMonster("sevencircleswar", "The Beast", "Beast Soul", 20, false, true);
      this.Adv.GearStore(true, true);
    }
    if (!Core.CheckInventory("Broken Chain", 150)) {
      Core.FarmingLogger("Broken Chain", 150);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Broken Chain", 150))) {
        Core.EnsureAccept(10115);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("atlaspromenade", "Atlas Light Magus", "Atlas Citizenship", 6);
        Core.HuntMonster("atlaspromenade", "Wrath Guard", "Wrath Scar", 12);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("atlaspromenade", "Usurper Lord Slaine", "Slaine\u0027s Barbed Chain");
        Core.EnsureComplete(10115);
        Bot.Wait.ForPickup("Broken Chain");
      }
    }
    this.LR.FarmLegionToken(5000);
    let requiredItems = ({});
    for (const [item, farmAction] of __iter(requiredItems)) {
      if (!Core.CheckInventory(item, 20)) {
        farmAction(20);
      }
    }
    if (!Core.CheckInventory("Atlas Regalia", 20)) {
      if (Core.CheckInventory("Chaos Avenger")) {
        Core.UseBossClass();
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Atlas Regalia", 20))) {
          Core.HuntMonsterQuest(10137, "atlasfalls", "King Zedek");
          Bot.Wait.ForPickup("Atlas Regalia");
        }
      } else {
        Core.Logger("Atlas Regalia requires Chaos Avenger class.");
      }
    } else {
      Core.EnsureComplete(10146);
      Bot.Wait.ForDrop("Sin of the Undying");
      Bot.Wait.ForPickup("Sin of the Undying");
      if (Core.CheckInventory("Sin of the Undying")) {
        Core.Logger("You have successfully obtained the Sin of the Undying.");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SinoftheSinoftheUndyingNoInsignia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
