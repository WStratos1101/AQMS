// Transpiled by AQMS Roslyn AST Transpiler from Enhancement/EnhanceEquipped[Selectable].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EnhanceEquippedSelect = globalThis.EnhanceEquippedSelect = class EnhanceEquippedSelect {
  constructor() {
    this.OptionsStorage = "EnhanceEquipSelect";
    this.Options = [({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.DoEnhanceEquippedSelect();
    Core.SetOptions(false);
  }
  DoEnhanceEquippedSelect() {
    let _disableAutoEnhance = null;
    if ((Core.CBOBool("DisableAutoEnhance", null) && _disableAutoEnhance)) {
      Core.Logger("This bot requires you to have Auto-Enhance enabled, please enable it in Options \u003E CoreBots", true, true);
    }
    let type = (((__c => __c == null ? null : __c.Get("type"))(Bot.Config)) ?? null);
    let cSpecial = (((__c => __c == null ? null : __c.Get("cSpecial"))(Bot.Config)) ?? null);
    let hSpecial = (((__c => __c == null ? null : __c.Get("hSpecial"))(Bot.Config)) ?? null);
    let wSpecial = (((__c => __c == null ? null : __c.Get("wSpecial"))(Bot.Config)) ?? null);
    this.Adv.EnhanceEquipped(type, cSpecial, hSpecial, wSpecial);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnhanceEquippedSelect();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
