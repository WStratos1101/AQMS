// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/ElementalDracomancer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ElementalDracomancer = globalThis.ElementalDracomancer = class ElementalDracomancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetED();
    Core.SetOptions(false);
  }
  GetED(rankUpClass = true) {
    if (Core.CheckInventory("Elemental Dracomancer")) {
      Core.Logger("You already own Elemental Dracomancer class.");
      return;
    }
    this.Adv.BuyItem("dragontown", 1285, 11272);
    if (rankUpClass) {
      this.Adv.RankUpClass("Elemental Dracomancer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ElementalDracomancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
