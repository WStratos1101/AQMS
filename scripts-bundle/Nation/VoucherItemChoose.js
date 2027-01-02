// Transpiled by AQMS Roslyn AST Transpiler from Nation/VoucherItemChoose.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoucherItem = globalThis.VoucherItem = class VoucherItem {
  constructor() {
    this.OptionsStorage = "VoucherItem";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Choose();
    Core.SetOptions(false);
  }
  Choose() {
    this.Nation.VoucherItemTotemofNulgath(Bot.Config.Get("VoucherItem"));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoucherItem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
