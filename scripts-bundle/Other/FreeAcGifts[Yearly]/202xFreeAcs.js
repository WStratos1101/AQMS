// Transpiled by AQMS Roslyn AST Transpiler from Other/FreeAcGifts[Yearly]/202xFreeAcs.cs
if (typeof Include === "function") Include("CoreFarms.js");

var FreeAcs = globalThis.FreeAcs = class FreeAcs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions(true);
    this.GetYourAcsHere();
    Core.SetOptions(false);
  }
  GetYourAcsHere() {
    if (Core.isCompletedBefore(10894)) {
      Core.Logger("Quest Already Complete");
      return;
    }
    Core.OneTimeMessage("WARNING", "This Quest is a ONE-TIME quest (per account).", true, true);
    if ((!Bot.Flash.CallGameFunction("world.myAvatar.isEmailVerified") || (Bot.Player.Level() < 20))) {
      Core.Logger("You need to be level 20 and have a verified email!");
      return;
    }
    Core.EnsureAccept(10894);
    Core.HuntMonster("eventhub", "Agitated Orb", "Free ACs...");
    Core.EnsureComplete(10894);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FreeAcs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
