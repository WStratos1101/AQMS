// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/CarveTheUnidentifiedGemStone[Member].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ChooseReward = globalThis.ChooseReward = { Dark_Crystal_Shard: 0, Diamond_of_Nulgath: 1, Gem_of_Nulgath: 2, Blood_Gem_of_the_Archfiend: 3, All: 4 };
var CarveTheUnidentifiedGemStone = globalThis.CarveTheUnidentifiedGemStone = class CarveTheUnidentifiedGemStone {
  constructor() {
    this.OptionsStorage = "CarveTheUnidentifiedGemStone";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoCarveTheUnidentifiedGemStone();
    Core.SetOptions(false);
  }
  DoCarveTheUnidentifiedGemStone() {
    let reward = (((__c => __c == null ? null : __c.Get("ChooseReward"))(Bot.Config)) ?? null);
    if ((reward === ChooseReward.All)) {
      this.Nation.CarveUniGemStone();
    } else {
      this.Nation.CarveUniGemStone(String(reward));
    }
  }
};
CarveTheUnidentifiedGemStone.ChooseReward = ChooseReward;
CarveTheUnidentifiedGemStone.prototype.ChooseReward = ChooseReward;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CarveTheUnidentifiedGemStone();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
