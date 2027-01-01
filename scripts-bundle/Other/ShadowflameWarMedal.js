// Transpiled by AQMS Roslyn AST Transpiler from Other/ShadowflameWarMedal.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");

var ShadowflameWarMedal = globalThis.ShadowflameWarMedal = class ShadowflameWarMedal {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get SoC() { return __singleton("CoreSoC"); }
  set SoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Medals();
    Core.SetOptions(false);
  }
  Medals(quant = 300) {
    if (Core.CheckInventory("ShadowFlame War Medal", quant)) {
      return;
    }
    this.SoW.ShadowWar();
    this.SoC.DualPlane();
    Core.FarmingLogger("ShadowFlame War Medal", quant);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7685, 7686);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("ShadowFlame War Medal", quant))) {
      Core.HuntMonster("chaosamulet", "Shadowflame Warrior", "Shadow Medal", 5, false);
      Core.HuntMonster("chaosamulet", "Shadowflame Warrior", "Mega Shadow Medal", 3, false);
      Bot.Wait.ForPickup("ShadowFlame War Medal");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowflameWarMedal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
