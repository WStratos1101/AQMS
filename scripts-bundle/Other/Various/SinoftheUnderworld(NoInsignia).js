// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/SinoftheUnderworld(NoInsignia).cs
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

var SinoftheSinoftheUnderworldNoInsignia = globalThis.SinoftheSinoftheUnderworldNoInsignia = class SinoftheSinoftheUnderworldNoInsignia {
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
    (Core.BankingBlackList.push(...(["Undead Champion Blade", "Corrupted Dragon Slayer", "Wrath of the Legion Blade", "Fatal Keraunos", "Yami no Ronin Katana", "Dual Legion Soul Devourers", "Dage the Evil Insignia", "Sin Of the Underworld"] || [])));
    this.GetSword();
    Core.SetOptions(false);
  }
  GetSword() {
    Core.AddDrop("Undead Champion Blade", "Corrupted Dragon Slayer", "Wrath of the Legion Blade", "Fatal Keraunos", "Yami no Ronin Katana", "Dual Legion Soul Devourers", "Dage the Evil Insignia", "Sin Of the Underworld");
    this.AtlasFalls.Storyline();
    Core.EnsureAccept(10147);
    this.LR.FarmLegionToken(25000);
    if (!Core.CheckInventory("Undead Champion Blade")) {
      this.Adv.BuyItem("underworld", 216, "Undead Champion");
      Core.FarmingLogger("Undead Champion Blade");
      Core.EquipClass(ClassType.Farm);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Undead Champion Blade"))) {
        Core.EnsureAccept(821);
        Core.HuntMonster("lair", "Water Draconian", "Flawless DracoHorn", 40, false);
        Core.HuntMonster("lair", "Golden Draconian", "Golden DracoHeart");
        Core.HuntMonster("lair", "Dark Draconian", "Dark DracoHeart");
        Core.HuntMonster("lair", "Bronze Draconian", "Mammoth DracoHeart");
        Core.HuntMonster("lair", "Water Draconian", "Water DracoHeart");
        Core.HuntMonster("lair", "Venom Draconian", "Venom DracoHeart");
        Core.HuntMonster("lair", "Purple Draconian", "Iron DracoHeart");
        Core.EnsureComplete(821);
      }
    }
    if (!Core.CheckInventory("Corrupted Dragon Slayer")) {
      Core.FarmingLogger("Corrupted Dragon Slayer");
      Core.RegisterQuests(824);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(["Corrupted Dragon Slayer"]))) {
        Core.EquipClass(ClassType.Farm);
        Core.KillMonster("doomhaven", "r4", "Down", "Skeletal Ice Mage", "Frostbit Skull", 15);
        Core.HuntMonster("Marsh2", "Lesser Shadow Serpent", "Potent Viper\u0027s Blood");
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("Marsh2", "Soulseeker", "Soul Scythe", false);
      }
    }
    if (!Core.CheckInventory("Wrath of the Legion Blade")) {
      this.UnderworldTeamMerge.BuyAllMerge("Wrath of the Legion Blade");
    }
    if (!Core.CheckInventory("Fatal Keraunos")) {
      this.SoulForgeMerge.BuyAllMerge("Fatal Keraunos");
    }
    if (!Core.CheckInventory("Yami no Ronin Katana")) {
      this.YnR.YokaiSwordScroll();
    }
    if (!Core.CheckInventory("Dual Legion Soul Devourers")) {
      this.VulcarsMerge.BuyAllMerge("Dual Legion Soul Devourers");
    }
    if (!Core.CheckInventory("Dage the Evil Insignia", 20)) {
      Core.Logger("Bot **Cannot** get \u0022Dage the Evil Insignia\u0022, please do it manually.");
    } else {
      Core.EnsureComplete(10147);
      Bot.Wait.ForDrop("Sin Of the Underworld");
      Bot.Wait.ForPickup("Sin Of the Underworld");
      if (Core.CheckInventory("Sin Of the Underworld")) {
        Core.Logger("You have successfully obtained the Sin Of the Underworld.");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SinoftheSinoftheUnderworldNoInsignia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
