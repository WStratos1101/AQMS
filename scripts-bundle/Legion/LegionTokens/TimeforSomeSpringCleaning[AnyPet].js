// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionTokens/TimeforSomeSpringCleaning[AnyPet].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var TimeforSomeSpringCleaning_AnyPet_ = globalThis.TimeforSomeSpringCleaning_AnyPet_ = class TimeforSomeSpringCleaning_AnyPet_ {
  constructor() {
    this.OptionsStorage = "FarmerJoePet";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DOthething();
    Core.SetOptions(false);
  }
  DOthething() {
    this.Legion.LTShogunParagon(Bot.Config.Get("DoClearaPath"), Bot.Config.Get("Enable Logger?"));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TimeforSomeSpringCleaning_AnyPet_();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
