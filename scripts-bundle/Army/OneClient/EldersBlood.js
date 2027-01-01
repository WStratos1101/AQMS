// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/EldersBlood.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("CoreFarms.js");

var ArmyEldersBlood = globalThis.ArmyEldersBlood = class ArmyEldersBlood {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.EldersBlood();
    Core.SetOptions(false);
  }
  EldersBlood() {
    (Bot.Options.ReloginServer = (((Bot.Options.ReloginServer ?? "Twilly")) ?? ["Twilly", "Twig"][new Random().Next(2)]));
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      if ((Core.InventoryBagFreeSlots <= 0)) {
        continue;
      }
      this.Dailies.EldersBlood();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyEldersBlood();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
