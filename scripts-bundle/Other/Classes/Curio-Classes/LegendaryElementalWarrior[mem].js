// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Curio-Classes/LegendaryElementalWarrior[mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var LegendaryElementalWarrior = globalThis.LegendaryElementalWarrior = class LegendaryElementalWarrior {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get GlaceraStory() { return __singleton("GlaceraStory"); }
  set GlaceraStory(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLEW();
    Core.SetOptions(false);
  }
  GetLEW(rankUpClass = true) {
    if (Core.CheckInventory("Legendary Elemental Warrior")) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("Class requires member to buy without ACs.");
      return;
    }
    this.LOC.Lionfang();
    this.GlaceraStory.DoAll();
    this.Adv.BuyItem("Curio", 807, 22190);
    this.Adv.BuyItem("Curio", 807, 22191);
    this.Adv.BuyItem("Curio", 807, 22192);
    this.Adv.BuyItem("Curio", 807, 22193);
    this.Adv.BuyItem("Curio", 807, 22194);
    this.Adv.BuyItem("Curio", 807, 22187);
    this.Adv.BuyItem("Curio", 807, 22188);
    this.Adv.BuyItem("Curio", 807, 22189);
    Core.BuyItem("Curio", 809, "Legendary Elemental Warrior", 2412);
    if (rankUpClass) {
      this.Adv.RankUpClass("Legendary Elemental Warrior");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegendaryElementalWarrior();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
