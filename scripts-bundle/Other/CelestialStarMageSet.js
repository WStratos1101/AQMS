// Transpiled by AQMS Roslyn AST Transpiler from Other/CelestialStarMageSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var CelestialStarMageSet = globalThis.CelestialStarMageSet = class CelestialStarMageSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreSS() { return __singleton("CoreSepulchure"); }
  set CoreSS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    this.CoreSS.ShadowfallRise();
    let RewardOptions = Core.EnsureLoad(6592).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.EnsureAccept(6592);
      Core.HuntMonster("lumafortress", "Light Elemental", "Light Particles", 5, false);
      Core.EnsureComplete(6592, Reward.ID);
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialStarMageSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
