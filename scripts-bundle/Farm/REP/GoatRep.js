// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/GoatRep.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Other/Weapons/GoldenBladeOfFate.js");
if (typeof Include === "function") Include("Other/Weapons/PinkBladeofDestruction.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");
if (typeof Include === "function") Include("Story/Borgars.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Other/Classes/DragonOfTime.js");

var GoatREP = globalThis.GoatREP = class GoatREP {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get DoT() { return __singleton("DragonOfTime"); }
  set DoT(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GoatRep();
    Core.SetOptions(false);
  }
  GoatRep() {
    if ((this.Farm.FactionRank("Goat") >= 10)) {
      Core.Logger("You already have rank 10 Goat reputation.");
      return;
    }
    let drops = Array.from(Core.QuestRewards(10143).Concat(Core.QuestRewards(10139)) || []);
    Core.AddDrop(drops);
    this.Farm.Experience(50);
    if (!this.Story.QuestProgression(10139)) {
      Core.AddDrop(92935);
      Core.EnsureAccept(10139);
      if (!(Bot.House.Items.Concat(Bot.Bank.Items) || []).some((i => (i.ID === 1286)))) {
        Core.BuyItem("buyhouse", 71, 1286, 1, 1401);
      }
      if (!Core.CheckInventory(17585)) {
        this.Farm.BladeofAweREP(1, true);
      }
      if (!Core.CheckInventory(56723)) {
        Core.FarmingLogger("Dragon of Time Armor");
        this.DoT.DotArmor();
      }
      if (!Core.CheckInventory("Gold Voucher 500k", 2)) {
        this.Farm.Voucher("Gold Voucher 500k", 2);
      }
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("j6cruise", "Frame1", "Left", "Chaos Goat", "Goat Bone", 189, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("warundead", "Lich King", "Necronomnomicon", false);
      Core.EnsureComplete(10139);
      Bot.Wait.ForPickup(92935);
    }
    this.Story.MapItemQuest(10143, "goatfield", 14325);
    this.Story.MapItemQuest(10144, "goatfield", 14326);
    Core.ToBank(drops);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoatREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
