// Transpiled by AQMS Roslyn AST Transpiler from Nation/DirtyDeedsDoneDirtCheap.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var Reward = globalThis.Reward = { All: 0, BloodGemOfTheArchfiend: 1, DarkCrystalShard: 2, GemOfNulgath: 3, TaintedGem: 4, TotemofNulgath: 5 };
var DirtyDeedsDoneDirtCheap = globalThis.DirtyDeedsDoneDirtCheap = class DirtyDeedsDoneDirtCheap {
  constructor() {
    this.OptionsStorage = "DDDDC_SwindlesRipoffEmporiumItem";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    let chosenReward = bot.Config.Get("RewardChoice");
    let itemsToBuy = this.GetSRoEItemNames(chosenReward);
    this.Nation.DirtyDeedsDoneDirtCheap(bot.Config.Get("DoSRoE"), itemsToBuy);
    Core.SetOptions(false);
  }
  GetSRoEItemNames(reward) {
    return ((reward === Reward.BloodGemOfTheArchfiend) ? ["Blood Gem of the Archfiend"] : ((reward === Reward.DarkCrystalShard) ? ["Dark Crystal Shard"] : ((reward === Reward.GemOfNulgath) ? ["Gem of Nulgath"] : ((reward === Reward.TaintedGem) ? ["Tainted Gem"] : ((reward === Reward.TotemofNulgath) ? ["Totem of Nulgath"] : ((reward === Reward.All) ? ["All"] : (() => { throw __singleton("ArgumentOutOfRangeException"); })()))))));
  }
};
DirtyDeedsDoneDirtCheap.Reward = Reward;
DirtyDeedsDoneDirtCheap.prototype.Reward = Reward;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DirtyDeedsDoneDirtCheap();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
