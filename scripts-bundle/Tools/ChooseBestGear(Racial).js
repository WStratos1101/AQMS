// Transpiled by AQMS Roslyn AST Transpiler from Tools/ChooseBestGear(Racial).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ChooseRacialBestGear = globalThis.ChooseRacialBestGear = class ChooseRacialBestGear {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ChooseBestRacialGear";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.ChooseItem(Bot.Config.Get("RacialGearBoost"), Bot.Config.Get("EnhanceEquipment"));
    Core.SetOptions(false);
  }
  ChooseItem(gearBoost = RacialGearBoost.None, EnhanceEquipment = true) {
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
  const __inst = new ChooseRacialBestGear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
