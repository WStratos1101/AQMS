// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/AccsForAll.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Other/FreeAcGifts[Yearly]/202xFreeAcs.js");

var ArmyFreeAcs = globalThis.ArmyFreeAcs = class ArmyFreeAcs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get ACs() { return __singleton("FreeAcs"); }
  set ACs(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Doit();
    Core.SetOptions(false);
  }
  Doit() {
    Core.OneTimeMessage("Only for army", "This is intended for use with an army, not for solo players.");
    (Bot.Options.ReloginServer = (((Bot.Options.ReloginServer ?? "Twilly")) ?? ["Twilly", "Twig"][new Random().Next(2)]));
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      this.ACs.GetYourAcsHere();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyFreeAcs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
