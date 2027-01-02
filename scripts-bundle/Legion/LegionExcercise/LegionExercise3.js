// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionExcercise/LegionExercise3.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreStory.js");

var LegionExercise3 = globalThis.LegionExercise3 = class LegionExercise3 {
  constructor() {
    this.Rewards = ["Judgement Hammer", "Legion Token"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Exercise(this.Rewards);
    Core.SetOptions(false);
  }
  Exercise(item) {
    if (Core.CheckInventory(item)) {
      return;
    }
    Core.AddDrop(item);
    this.Legion.JoinLegion();
    Core.BuyItem("underworld", 216, "Undead Champion");
    Core.Logger("Disclaimer: Percentages are randomized, just made purely for fun. i cba making it an actualy %age");
    let Dice = Bot.Random.Next(1, 101);
    let i = 1;
    let displayPercentage = `${(Dice / 100)}`;
    Core.Logger(`Potato Prediction Inc. Decided: ${displayPercentage} is The Chance for Desired Rewards.`);
    while (!Bot.ShouldStop()) {
      Core.EnsureAccept(823);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("Uppercity", "Chaos Egg", "Chaos Egg", 24, false);
      Core.KillMonster("chaosmarsh", "Forest3", "Left", "Chaos Spider", "Chaorrupted Essence", 50, false, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Underworld", "Dreadfiend Of Nulgath", "Darkness Core", false);
      Core.EnsureComplete(823);
      if (Bot.Drops.Exists("Judgement Hammer")) {
        Bot.Wait.ForPickup("Judgement Hammer");
      }
      if (Core.CheckInventory("Judgement Hammer")) {
        Core.Logger(`${this.Rewards} Aquired`);
        Core.Logger(`Farming Took ${i++} Times`);
      }
    }
    if ((Dice > i++)) {
      Core.Logger(`Perdiction: [${Dice}] was Higher... Congratulations!`);
    }
    Core.Logger(`Perdiction: [${Dice}] was lower... sorry it took so long D:!`);
    Core.ToBank(this.Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionExercise3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
