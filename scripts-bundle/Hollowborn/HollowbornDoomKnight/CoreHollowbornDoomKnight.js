// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornDoomKnight/CoreHollowbornDoomKnight.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var CoreHollowbornDoomKnight = globalThis.CoreHollowbornDoomKnight = class CoreHollowbornDoomKnight {
  constructor() {
    this.OptionsStorage = "HollowbornDoomKnightOptions";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.ADKItems = ["Hollowborn Doom Visage", "Hollowborn DoomKnight Helm", "Hollowborn DoomKnight Hood", "Hollowborn Doom Cloak", "Hollowborn Doom Cape"];
    this.ADKRisesItems = ["Doom Fragment", "Classic Hollowborn DoomKnight"];
    this.ADKFallsItems = ["Hollowborn Empress\u0027 Blade", "Hollowborn DoomBlade"];
    this.ADKReturnsItems = ["Hollowborn DoomKnight", "Hollowborn Sepulchure\u0027s Helm", "Hollowborn Doom Shade", "Hollowborn Sword of Doom"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get HBP() { return __singleton("CoreHollowbornPaladin"); }
  set HBP(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get SOH() { return __singleton("SepulchuresOriginalHelm"); }
  set SOH(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetAll() {
    if ((((Core.CheckInventory(this.ADKItems, false) && Core.CheckInventory("Classic Hollowborn DoomKnight", false)) && Core.CheckInventory(this.ADKFallsItems, false)) && Core.CheckInventory(this.ADKReturnsItems, false))) {
      return;
    }
    if (Bot.Config.Get("PreFarm")) {
      this.ADK(130);
      this.ADKRises();
    }
    this.ADKFalls();
    this.ADKReturns();
  }
  ADK(quant = 300) {
    if (Core.CheckInventory("Dark Fragment", quant)) {
      return;
    }
    Core.AddDrop(this.ADKItems);
    Core.AddDrop("Dark Fragment");
    this.HB.HardcoreContract();
    this.Farm.EvilREP();
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Fragment", quant))) {
      Core.EnsureAccept(8413);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Empowered Essence", 10, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowrealmpast", "Shadow Lord", "Shadowworn", 1, false);
      this.Farm.Gold(100000);
      this.Adv.BuyItem("shadowfall", 89, "Shadowscythe Venom Head");
      Core.HuntMonster("shadowrealm", "Hollowborn Sentinel", "Hollow Soul", 10, false);
      Core.Logger("Bought Shadowscythe Venom Head");
      if (Core.CheckInventory(this.ADKItems)) {
        Core.EnsureComplete(8413);
      } else {
        Core.EnsureCompleteChoose(8413, this.ADKItems);
      }
    }
    Core.ToBank(this.ADKItems);
  }
  ADKRises(quant = 15) {
    if (Core.CheckInventory("Doom Fragment", quant)) {
      return;
    }
    Core.AddDrop(this.ADKRisesItems);
    this.HB.HardcoreContract();
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Doom Fragment", quant))) {
      Core.EnsureAccept(8414);
      this.ADK(5);
      this.Adv.BuyItem("tercessuinotlim", 1951, "Doomatter", 10);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowrealmpast", "Shadow Lord", "Shadow DoomReaver", 1, false);
      Core.HuntMonster("lumafortress", "Corrupted Luma", "Worshipper of Doom", 1, false);
      Bot.Quests.UpdateQuest(3008);
      if (Core.IsMember) {
        Core.HuntMonster("ultravoid", "Ultra Kathool", "Ingredients?", 10, false, false);
      } else {
        Core.KillMonster("doomvault", "r5", "Left", "Binky", "Ingredients?", 10, false, false);
      }
      Core.EnsureComplete(8414);
    }
  }
  ADKFalls(RGRoW = false) {
    if (Core.CheckInventory(this.ADKFallsItems)) {
      return;
    }
    Core.AddDrop(this.ADKFallsItems);
    if (RGRoW) {
      Core.AddDrop(["Hollowborn DoomBlade", "Hollowborn Empress\u0027 Blade"]);
    }
    this.HB.HardcoreContract();
    Core.EnsureAccept(8415);
    this.ADKRises(5);
    this.ADK(20);
    if (!Core.CheckInventory("Unidentified 25")) {
      this.Farm.Gold(15000100);
      Core.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Core.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    }
    if (!Core.CheckInventory("Royal ShadowScythe Blade")) {
      this.Farm.Gold(1000000);
      this.Farm.EvilREP(10);
      Core.BuyItem("shadowfall", 1639, "Royal ShadowScythe Blade");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("epicvordred", "Ultra Vordred", "(Necro) Scroll of Dark Arts", 1, false, true);
    Bot.Quests.UpdateQuest(3008);
    Core.SetAchievement(18);
    Bot.Quests.UpdateQuest(3004);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Weapon Imprint", 1, false);
    Core.EnsureComplete(8415);
  }
  ADKReturns() {
    if (Core.CheckInventory(this.ADKReturnsItems)) {
      return;
    }
    Core.AddDrop(this.ADKReturnsItems);
    Core.EnsureAccept(8416);
    let cantcomplete = (!Core.isCompletedBefore(2090) && !Bot.Player.IsMember());
    if (cantcomplete) {
      Core.Logger("Completion of the quest \u0022Dark Spirit Donation\u0022 is required for the \u0022Dark Energy\u0022 to drop, which is members only, we cannot complete this.");
      return;
    }
    this.SDKA.DoAll();
    this.SOH.DoAll();
    this.NSoD.GetNSOD();
    this.HB.HardcoreContract();
    this.HBP.HBShadowOfFate();
    this.Farm.Experience();
    this.ADKRises(10);
    this.ADK(30);
    Core.EquipClass(ClassType.Farm);
    this.NSoD.BonesVoidRealm(1);
    Core.KillMonster("dwarfhold", "r2", "Left", "Chaos Drow", "Dark Energy", 10000, false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("epicvordred", "Ultra Vordred", "(Necro) Scroll of Dark Arts", 3, false, true);
    Core.HuntMonster("sepulchurebattle", "ULTRA Sepulchure", "Doom Heart", 1, false);
    Bot.Quests.UpdateQuest(3008);
    Core.SetAchievement(18);
    Bot.Quests.UpdateQuest(3004);
    Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Weapon Imprint", 12, false);
    Core.HuntMonster("Desolich", "Desolich", "Desolich\u0027s Dark Horn", 3, false, true);
    Core.EnsureComplete(8416);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowbornDoomKnight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
