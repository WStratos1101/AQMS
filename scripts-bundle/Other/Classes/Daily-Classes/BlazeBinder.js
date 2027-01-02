// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Daily-Classes/BlazeBinder.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BlazeBinder = globalThis.BlazeBinder = class BlazeBinder {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory("Blaze Binder")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Blaze Binder");
      }
      return;
    }
    this.Dailies.Pyromancer();
    let itemInv = ((Bot.Inventory.Items || []).find((i => ((String(i.Name || "").toLowerCase() === String(("Pyromancer") || "").toLowerCase()) && (i.Category === ItemCategory.Class)))) ?? null);
    if ((itemInv.Quantity < 1)) {
      this.Adv.GearStore(true);
      Core.Equip("Pyromancer");
      Core.Logger("Getting *1* point in Pyro for Blaze Binder");
      Core.Join("Noobshire");
      Bot.Combat.Kill("*");
      this.Adv.GearStore(true, true);
    }
    this.Adv.BuyItem("fireforge", 1142, "Darkness Sigil");
    this.Adv.BuyItem("fireforge", 1142, "Flame Sigil");
    this.Adv.BuyItem("fireforge", 1140, "Blaze Binder");
    Core.Sleep();
    this.Adv.RankUpClass("Blaze Binder");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlazeBinder();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
