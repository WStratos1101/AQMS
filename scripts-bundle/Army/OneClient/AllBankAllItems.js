// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/AllBankAllItems.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Tools/BankAllItems.js");

var ArmyBankAllItems = globalThis.ArmyBankAllItems = class ArmyBankAllItems {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get BAI() { return __singleton("BankAllItems"); }
  set BAI(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.AllBankAll();
    Core.SetOptions(false);
  }
  AllBankAll() {
    (Bot.Options.ReloginServer = (((Bot.Options.ReloginServer ?? "Twilly")) ?? ["Twilly", "Twig"][new Random().Next(2)]));
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      this.BAI.BankAll(true, true, false, "");
      Core.Logger("All \u0022Allowed\u0022 items banked, onto the next Acc");
      if ((Core.FarmGearOn && (Core.FarmGear.length > 0))) {
        (Core.FarmGear = []);
      }
      if ((Core.SoloGearOn && (Core.SoloGear.length > 0))) {
        (Core.SoloGear = []);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyBankAllItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
