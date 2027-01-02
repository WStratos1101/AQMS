// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionExcercise/LegionExercise1.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreStory.js");

var LegionExercise1 = globalThis.LegionExercise1 = class LegionExercise1 {
  constructor() {
    this.Rewards = ["Undead Champion Blade", "Legendary Golden Death Blade"];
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
    Core.EquipClass(ClassType.Farm);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(["Undead Champion Blade", "Legendary Golden Death Blade"]))) {
      Core.EnsureAccept(821);
      Core.HuntMonster("lair", "Water Draconian", "Flawless DracoHorn", 40, false, false);
      Core.HuntMonster("lair", "Golden Draconian", "Golden DracoHeart", true, false);
      Core.HuntMonster("lair", "Dark Draconian", "Dark DracoHeart", true, false);
      Core.HuntMonster("lair", "Bronze Draconian", "Mammoth DracoHeart", true, false);
      Core.HuntMonster("lair", "Water Draconian", "Water DracoHeart", true, false);
      Core.HuntMonster("lair", "Venom Draconian", "Venom DracoHeart", true, false);
      Core.HuntMonster("lair", "Purple Draconian", "Iron DracoHeart", true, false);
      Core.EnsureComplete(821);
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
  const __inst = new LegionExercise1();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
