// Transpiled by AQMS Roslyn AST Transpiler from Other/Pets/CursedWazikashi.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var CursedWazikashi = globalThis.CursedWazikashi = class CursedWazikashi {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CursedWakizashiPet();
    Core.SetOptions(false);
  }
  CursedWakizashiPet() {
    if (Core.CheckInventory("Cursed Wakizashi Pet", false)) {
      return;
    }
    Core.AddDrop(79316, 79317, 79318, 79319, 79320);
    if (!Core.CheckInventory(79316)) {
      Core.GetMapItem(12046, 1, "museum");
    }
    this.Adv.GearStore(true);
    Core.KillDoomKitten("Crescent\u0027s Confession");
    this.Adv.GearStore(true, true);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("moonyardb", "r28", "Left", "*", "Steel Amulet");
    if (!Core.CheckInventory(79320)) {
      Core.GetMapItem(12047, 1, "superslayin");
    }
    Core.HuntMonster("shogunwar", "Bamboo Treeant", "Broken Bamboo Chunk", false);
    Core.BuyItem("yokairiver", 2326, "Cursed Wakizashi Pet", 12048);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CursedWazikashi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
