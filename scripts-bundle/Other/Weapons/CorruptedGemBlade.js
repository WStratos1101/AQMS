// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/CorruptedGemBlade.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var CorruptedGemBlade = globalThis.CorruptedGemBlade = class CorruptedGemBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DrudgentheSalesman();
    Core.SetOptions(false);
  }
  DrudgentheSalesman() {
    if ((Core.CheckInventory("Corrupted Gem Blade") || !Core.CheckInventory("Drudgen the Assistant"))) {
      return;
    }
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop("Corrupted Gem Blade");
    Core.RegisterQuests(605, 2857);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Corrupted Gem Blade"))) {
      this.Nation.Supplies("Voucher of Nulgath (non-mem)");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("cloister", "Acornent", "Diamonds of Time", false, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("evilmarsh", "Tainted Elemental", "Tainted Rune of Evil", false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CorruptedGemBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
