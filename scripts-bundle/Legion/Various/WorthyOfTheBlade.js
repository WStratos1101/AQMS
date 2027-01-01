// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/WorthyOfTheBlade.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var WorthyBlade = globalThis.WorthyBlade = class WorthyBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.WorthyOfTheBlade();
    Core.SetOptions(false);
  }
  WorthyOfTheBlade() {
    if (Core.CheckInventory("SoulKeeper Blade")) {
      return;
    }
    Core.AddDrop("SoulKeeper Blade", "SoulKeeper On your Back", "SoulKeeper Sword Pet");
    Core.EnsureAccept(6738);
    this.Nation.EssenceofNulgath(100);
    Core.AddDrop("Undead Essence", "Undead Energy");
    this.Farm.BattleUnderB("Undead Essence", 500);
    this.Farm.BattleUnderB("Undead Energy", 500);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Essence of Blade Master")))) {
      Core.EquipClass(ClassType.Farm);
      Core.AddDrop("Essence of Blade Master");
      Core.HuntMonster("underworld", "Blade Master", "Essence of Blade Master", 1, false);
    }
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Binky\u0027s Uni-horn")))) {
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("doomvault", "r5", "Left", "Binky", "Binky\u0027s Uni-horn", false, true);
    }
    Core.Sleep(1500);
    Core.EnsureComplete(6738);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WorthyBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
