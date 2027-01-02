// Transpiled by AQMS Roslyn AST Transpiler from Other/CoinCollectorSet[Member].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CoinCollectorSet = globalThis.CoinCollectorSet = class CoinCollectorSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    this.Armor();
    this.Weapon();
    this.Helm();
  }
  Armor() {
    if (Core.CheckInventory("Coin Collector", false)) {
      return;
    }
    this.Adv.BuyItem("hyperspace", 194, "Le Chocolat");
    Core.BuyItem("hollowhalls", 335, "Coin Collector");
    Core.ToBank("Coin Collector");
  }
  Weapon() {
    if (Core.CheckInventory("Coin Collector Gun", false)) {
      return;
    }
    this.Adv.BuyItem("hyperspace", 194, "Chocolate Doubloon");
    Core.BuyItem("hollowhalls", 335, "Coin Collector Gun");
    Core.ToBank("Coin Collector Gun");
  }
  Helm() {
    if (Core.CheckInventory("Coin Collector Helmet", false)) {
      return;
    }
    this.Adv.BuyItem("hyperspace", 194, "Chocolate Loonie");
    Core.BuyItem("hollowhalls", 335, "Coin Collector Helmet");
    Core.ToBank("Coin Collector Helmet");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoinCollectorSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
