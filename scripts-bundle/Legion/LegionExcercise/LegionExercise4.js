// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionExcercise/LegionExercise4.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreStory.js");

var LegionExercise4 = globalThis.LegionExercise4 = class LegionExercise4 {
  constructor() {
    this.Rewards = ["Corrupted Dragon Slayer", "Judgement Scythe", "PainSaw of Eidolon", "Soul Eater Advanced", "Legion Token"];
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
    while ((!Bot.ShouldStop() && !Core.CheckInventory(["Corrupted Dragon Slayer", "Judgement Scythe", "PainSaw of Eidolon", "Soul Eater Advanced"]))) {
      Core.EnsureAccept(824);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("doomhaven", "r4", "Down", "Skeletal Ice Mage", "Frostbit Skull", 15);
      Core.HuntMonster("Marsh2", "Lesser Shadow Serpent", "Potent Viper\u0027s Blood");
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Marsh2", "Soulseeker", "Soul Scythe", false);
      Core.EnsureComplete(824);
      Core.Logger(`Finished Quest ${i++} Times`);
    }
    Core.Logger(`Farming ${item} Took ${i++} Times`);
    if ((i++ > Dice)) {
      Core.Logger(`Perdiction: ${displayPercentage} May have been a bit Low`);
    }
    if ((i++ < Dice)) {
      Core.Logger(`Perdiction: ${displayPercentage} Was waaaay to high... Congratulations!`);
    }
    Core.ToBank(this.Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionExercise4();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
