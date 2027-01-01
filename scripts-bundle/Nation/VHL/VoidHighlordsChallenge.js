// Transpiled by AQMS Roslyn AST Transpiler from Nation/VHL/VoidHighlordsChallenge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AssistingCragAndBamboozle[Mem].js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");

var VoidHighlordsChallenge = globalThis.VoidHighlordsChallenge = class VoidHighlordsChallenge {
  constructor() {
    this.OptionsStorage = this.sVHL.OptionsStorage;
    this.DontPreconfigure = true;
    this.Options = this.sVHL.Options;
    this.Bot = Bot;
    this.Core = Core;
  }
  get VHL() { return __singleton("CoreVHL"); }
  set VHL(_v) {}
  get sVHL() { return __singleton("CoreVHL"); }
  set sVHL(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.VHL.VHLChallenge(25);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidHighlordsChallenge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
