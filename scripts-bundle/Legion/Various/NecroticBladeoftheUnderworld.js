// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/NecroticBladeoftheUnderworld.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/DageChallengeStory.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");

var NecroticBladeoftheUnderworld = globalThis.NecroticBladeoftheUnderworld = class NecroticBladeoftheUnderworld {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get DageChallenge() { return __singleton("DageChallengeStory"); }
  set DageChallenge(_v) {}
  get SoulSand() { return __singleton("AnotherOneBitesTheDust"); }
  set SoulSand(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Beast Soul", "Soul Sand", "Dage the Evil Insignia"] || [])));
    Core.SetOptions();
    this.GetNBoU();
    Core.SetOptions(false);
  }
  GetNBoU() {
    const __self = this;
    if (Core.CheckInventory("Necrotic Blade of the Underworld")) {
      return;
    }
    Core.AddDrop(["Necrotic Blade of the Underworld", "Underworld Blade of DOOM", "Necrotic Sword of Doom", "Legion Token", "Beast Soul", "Soul Sand", "Dage the Evil Insignia"]);
    this.Farm.Experience(95);
    this.DageChallenge.DageChallengeQuests();
    Core.EnsureAccept(8548);
    if (!Core.CheckInventory("Necrotic Sword of Doom")) {
      Core.Logger("Getting Necrotic Sword of Doom (This Will Take a LONG Time");
      this.NSoD.GetNSOD();
    }
    if (!Core.CheckInventory("Underworld Blade of DOOM")) {
      Core.HuntMonster("Dage", "Dage the Evil", "Underworld Blade of DOOM", false, false);
      Bot.Wait.ForPickup("Underworld Blade of DOOM");
    }
    this.Legion.FarmLegionToken(25000);
    this.Adv.GearStore(false);
    if (Core.CheckInventory("ArchPaladin")) {
      Core.Equip("ArchPaladin");
    } else {
      Core.EquipClass(ClassType.Solo);
    }
    this.Adv.BoostKillMonster("SevenCirclesWar", "r17", "Left", "The Beast", "Beast Soul", 25, false, false);
    this.Adv.GearStore(true, true);
    this.SoulSand.SoulSand(7);
    (Bot.Events.RunToArea += Event_RunToArea);
    if (!Core.CheckInventory("Dage the Evil Insignia", 5)) {
      if (Bot.Quests.IsDailyComplete(8547)) {
        Core.Logger("Can\u0027t accept quest 8547 because the weekly is complete", true);
        return;
      }
      Core.EnsureAccept(8547);
      Core.EquipClass(ClassType.Solo);
      this.Adv.BoostKillMonster("UltraDage", "Boss", "Right", "Dage the Dark Lord", "Dage the Dark Lord Defeated", false, false);
      Core.EnsureComplete(8547);
      Bot.Wait.ForPickup("Dage the Evil Insignia");
    }
    (Bot.Events.RunToArea -= Event_RunToArea);
    Core.EnsureComplete(8548);
    Bot.Wait.ForPickup("Necrotic Blade of the Underworld");
    function Event_RunToArea(zone) {
      switch (String(zone || "").toLowerCase()) {
        case "a":
          Bot.Player.WalkTo(Bot.Random.Next(40, 175), Bot.Random.Next(400, 410), 8);
          break;
        case "b":
          Bot.Player.WalkTo(Bot.Random.Next(760, 930), Bot.Random.Next(410, 415), 8);
          break;
        default:
          Bot.Player.WalkTo(Bot.Random.Next(480, 500), Bot.Random.Next(300, 420), 8);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecroticBladeoftheUnderworld();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
