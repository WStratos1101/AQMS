// Transpiled by AQMS Roslyn AST Transpiler from Tools/NooneAskeforThese/BuyAllGoldVouchers.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var BuyAllGoldVouchers = globalThis.BuyAllGoldVouchers = class BuyAllGoldVouchers {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Getemall();
    Core.SetOptions(false);
  }
  Getemall(TestMode = false) {
    let voucher = null;
    let maxQuant = null;
    Core.Logger("This script is pointless... but was requested to waste gold.");
    let vouchers = ({});
    for (const _item of __iter(vouchers)) {
      this.Farm.Voucher(voucher, maxQuant);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BuyAllGoldVouchers();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
