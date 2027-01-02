// Transpiled by AQMS Roslyn AST Transpiler from Farm/GoldFarm.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var GoldFarm = globalThis.GoldFarm = class GoldFarm {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.DoFarmGold();
    Core.SetOptions(false);
  }
  DoFarmGold() {
    Core.EquipClass(ClassType.Farm);
    Bot.Drops.Start();
    this.Farm.Gold();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldFarm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
