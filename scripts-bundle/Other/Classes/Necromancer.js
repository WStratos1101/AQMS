// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Necromancer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Necromancer = globalThis.Necromancer = class Necromancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetNecromancer();
    Core.SetOptions(false);
  }
  GetNecromancer(rankUpClass = true) {
    if (Core.CheckInventory("Necromancer")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Necromancer");
      }
      return;
    }
    this.Farm.DoomWoodREP();
    Core.BuyItem("lightguard", 277, "NUE Necronomicon");
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("maul", "r3", "Down", "Creature Creation", "Creature Shard", false, true);
    Core.BuyItem("necrotower", 285, "Necromancer");
    if (rankUpClass) {
      this.Adv.RankUpClass("Necromancer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Necromancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
