// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BackToSchool/ExtraCreditACItems.cs
if (typeof Include === "function") Include("CoreFarms.js");

var ExtraCreditAC = globalThis.ExtraCreditAC = class ExtraCreditAC {
  constructor() {
    this.Dogear = ["Book of Lore", "Casual Black Backpack", "Casual Light Backpack", "Dogged Professor"];
    this.Bully = ["Meanest Bully", "Burning Book"];
    this.Locker = ["Bagged Lunch", "Car Pencil Case Blue", "Car Pencil Case Orange", "Chair Mace", "Green Backpack", "Number 2 Pencil", "Sleek Chic Locks", "Slick Spikes Hair", "Weekend Fun Pigtails Locks", "Winter Uniform"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ExtraFunAC();
    Core.SetOptions(false);
  }
  ExtraFunAC() {
    if (!Core.isSeasonalMapActive("extracredit")) {
      return;
    }
    if (((Core.CheckInventory(this.Dogear) && Core.CheckInventory(this.Bully)) && Core.CheckInventory(this.Locker))) {
      return;
    }
    Core.AddDrop(this.Dogear);
    Core.AddDrop(this.Bully);
    Core.AddDrop(this.Locker);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(this.Dogear)))) {
      Core.HuntMonster("extracredit", "Dogear");
    }
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(this.Bully)))) {
      Core.HuntMonster("extracredit", "Meanest Girl");
    }
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(this.Locker)))) {
      Core.HuntMonster("extracredit", "Supply Locker");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExtraCreditAC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
