// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/GoatedAccessories.cs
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

var GoatedAccessories = globalThis.GoatedAccessories = class GoatedAccessories {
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
    this.GetStuff();
    Core.SetOptions(false);
  }
  GetStuff() {
    let Rewards = Core.QuestRewards(10155);
    if (Core.CheckInventory(Rewards, false)) {
      return;
    }
    Core.AddDrop(Rewards);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(10155);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.KillMonster("j6cruise", "Frame3", "Left", "MEGA-GOAT");
    }
    Core.CancelRegisteredQuests();
    Core.JumpWait();
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoatedAccessories();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
