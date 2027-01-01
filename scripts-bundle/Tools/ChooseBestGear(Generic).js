// Transpiled by AQMS Roslyn AST Transpiler from Tools/ChooseBestGear(Generic).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ChooseGenericBestGear = globalThis.ChooseGenericBestGear = class ChooseGenericBestGear {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ChooseBestGenericGear";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ChooseItem(Bot.Config.Get("GenericGearBoost"), Bot.Config.Get("EnhanceEquipment"));
    Core.SetOptions(false);
  }
  ChooseItem(gearBoost = GenericGearBoost.dmgAll, EnhanceEquipment = true) {
    let _DisableBestGear = null;
    let _disableAutoEnhance = null;
    if ((Core.CBOBool("DisableBestGear", null) && _DisableBestGear)) {
      Core.Logger("This bot requires you to have Best Gear enabled, please enable it in Options \u003E CoreBots", true, true);
    }
    if (((EnhanceEquipment && Core.CBOBool("DisableAutoEnhance", null)) && _disableAutoEnhance)) {
      Core.Logger("This bot requires you to have Auto-Enhance enabled, please enable it in Options \u003E CoreBots", true, true);
    }
    if ((EnhanceEquipment && (Bot.Player.CurrentClass != null))) {
      this.Adv.SmartEnhance(Bot.Player.CurrentClass.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChooseGenericBestGear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
