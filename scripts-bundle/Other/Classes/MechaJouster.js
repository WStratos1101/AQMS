// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/MechaJouster.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MechaJouster = globalThis.MechaJouster = class MechaJouster {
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
    this.GetMJ();
    Core.SetOptions(false);
  }
  GetMJ(rankUpClass = true) {
    if (Core.CheckInventory("MechaJouster")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("MechaJouster");
      }
      return;
    }
    if (!Core.CheckInventory("Jouster")) {
      Core.Logger("In order to get MechaJouster class you need to have Jouster armor in your inventory, buy it from Doom Merge.");
      return;
    }
    Core.AddDrop("MechaJouster");
    Core.EnsureAccept(3355);
    Core.HuntMonster("airstorm", "Lightning Ball", "Energy Orb");
    Core.EnsureComplete(3355);
    if (rankUpClass) {
      this.Adv.RankUpClass("MechaJouster");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MechaJouster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
