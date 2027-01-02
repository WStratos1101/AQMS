// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ArchfiendDragonEgg[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");

var ArchfiendDragonEgg = globalThis.ArchfiendDragonEgg = class ArchfiendDragonEgg {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAFDE();
    Core.SetOptions(false);
  }
  GetAFDE() {
    if (!Core.IsMember) {
      return;
    }
    if (Core.CheckInventory("ArchFiend Baby Dragon Pet")) {
      return;
    }
    Core.AddDrop("ArchFiend Baby Dragon Pet");
    Core.EnsureAccept(7296);
    Core.BuyItem("Airstorm", 357, "Breath of Life");
    Core.HuntMonster("queenspire", "Fire Guardian Dragon", "Fire Guardian Dragon Soul", false);
    this.HB.FreshSouls(1, 10);
    Core.KillArchFiendDragonLord("Fiendish Brimstone", false);
    Core.BuyItem("Ariapet", 12, "ArchFiend Dragon Egg");
    Core.EnsureComplete(7296);
    Bot.Wait.ForPickup("ArchFiend Baby Dragon Pet");
    Core.EquipClass(ClassType.Solo);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchfiendDragonEgg();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
