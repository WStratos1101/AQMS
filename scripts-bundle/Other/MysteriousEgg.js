// Transpiled by AQMS Roslyn AST Transpiler from Other/MysteriousEgg.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var MysteriousEgg = globalThis.MysteriousEgg = class MysteriousEgg {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetMysteriousEgg();
    Core.SetOptions(false);
  }
  GetMysteriousEgg() {
    if (Core.CheckInventory("Mysterious Egg")) {
      return;
    }
    if ((Core.CheckInventory("Manticore Cub Pet") && !Core.CheckInventory("Mysterious Egg"))) {
      Core.Logger(((("You own the \u0022Manticore Cub Pet\u0022 and thus dont need to farm for the \u0022Mysterious Egg\u0022.\n" + "It\u0027s a lot quicker to use AQW\u0027s BuyBack function for the \u0022Mysterious Egg\u0022. Please do so now\n") + "https://www.aq.com \u003E Account \u003E Manage Account \u003E left hand side, \u0022Buy Back\u0022\n") + "Relogin and restart the script"));
    }
    Core.AddDrop("Mysterious Egg");
    Core.EnsureAccept(6171);
    Core.KillMonster("pride", "r13", "Left", "Valsarian", "Key of Pride", false);
    Core.KillMonster("gluttony", "Enter2", "Top", "Deflated Glutus", "Key of Gluttony", false);
    Core.KillMonster("greed", "r16", "Left", "Goregold", "Key of Greed", false);
    if (!Core.CheckInventory("Key of Sloth")) {
      this.DD.HazMatSuit();
      Core.HuntMonster("sloth", "Phlegnn", "Key of Sloth", false);
    }
    Core.HuntMonster("lust", "Lascivia", "Key of Lust", false);
    Bot.Quests.UpdateQuest(6000);
    Core.HuntMonster("maloth", "Maloth", "Key of Envy", false);
    Core.HuntMonster("wrath", "Gorgorath", "Key of Wrath", false);
    Core.EnsureComplete(6171, 42497);
    Bot.Wait.ForPickup("Mysterious Egg");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MysteriousEgg();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
