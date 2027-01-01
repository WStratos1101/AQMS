// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/BloodSorceress.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BloodSorceress = globalThis.BloodSorceress = class BloodSorceress {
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
    this.GetBSorc();
    Core.SetOptions(false);
  }
  GetBSorc(rankUpClass = true) {
    if (Core.CheckInventory(36298)) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Blood Sorceress", 36298);
      }
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("towerofmirrors", "r16", "Top", 32, 36298, 1, false, false, false);
    Core.JumpWait();
    Bot.Wait.ForPickup(36298);
    if (rankUpClass) {
      this.Adv.RankUpClass("Blood Sorceress", 36298);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodSorceress();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
