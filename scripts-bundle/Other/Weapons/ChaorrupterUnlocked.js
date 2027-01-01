// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/ChaorrupterUnlocked.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/MergeShops/ChaosWarMerge.js");

var ChaorrupterUnlocked = globalThis.ChaorrupterUnlocked = class ChaorrupterUnlocked {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetYourSword();
    Core.SetOptions(false);
  }
  GetYourSword() {
    if (Core.CheckInventory("Chaorrupter Unlocked")) {
      return;
    }
    Core.AddDrop("Chaos Eye", "Chaos Tentacle");
    Core.EquipClass(ClassType.Farm);
    if (Core.IsMember) {
      Core.Logger("Farming Chaorrupter Unlocked (Legend)");
      Core.KillMonster("chaoswar", "r2", "Spawn", "*", "Chaos Eye", 100, false, false);
      Core.KillMonster("chaoswar", "r13", "Left", "*", "Chaos Tentacle", 100, false, false);
      Core.BuyItem("chaoswar", 642, 17873, 1, 10987);
    } else {
      Core.Logger("Farming Chaorrupter Unlocked (Free Player)");
      Core.KillMonster("chaoswar", "r2", "Spawn", "*", "Chaos Eye", 250, false, false);
      Core.KillMonster("chaoswar", "r13", "Left", "*", "Chaos Tentacle", 250, false, false);
      Core.BuyItem("chaoswar", 642, 17932, 1, 10986);
    }
    this.Adv.EnhanceItem("Chaorrupter Unlocked", EnhancementType.Lucky);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaorrupterUnlocked();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
