// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/ChaosSlayer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var CSvariant = globalThis.CSvariant = { Berserker: 15402, Cleric: 15459, Mystic: 15401, Thief: 15403 };
var ChaosSlayer = globalThis.ChaosSlayer = class ChaosSlayer {
  constructor() {
    this.Variants = ["Chaos Slayer", "Chaos Slayer Cleric", "Chaos Slayer Berserker", "Chaos Slayer Mystic", "Chaos Slayer Thief"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCS();
    Core.SetOptions(false);
  }
  GetCS(variant = CSvariant.Mystic, rankUpClass = true) {
    if (Core.CheckInventory(this.Variants, false)) {
      if (rankUpClass) {
        this.Adv.RankUpClass(`Chaos Slayer ${variant}`);
      }
      return;
    }
    this.LOC.Hero();
    this.Adv.BuyItem("newfinale", 891, `Chaos Slayer ${variant}`, variant);
    if (rankUpClass) {
      this.Adv.RankUpClass(`Chaos Slayer ${variant}`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosSlayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
