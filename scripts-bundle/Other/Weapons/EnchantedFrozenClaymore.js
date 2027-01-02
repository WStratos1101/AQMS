// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/EnchantedFrozenClaymore.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");

var EnchantedFrozenClaymore = globalThis.EnchantedFrozenClaymore = class EnchantedFrozenClaymore {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get DFO() { return __singleton("DragonFableOrigins"); }
  set DFO(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSword();
    Core.SetOptions(false);
  }
  GetSword() {
    if (Core.CheckInventory("Enchanted Frozen Claymore")) {
      return;
    }
    this.DFO.DragonFableOriginsAll();
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Ice Shard");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(43712, 50))) {
      Core.EnsureAccept(6311);
      Core.HuntMonster("northmountain", "Izotz", "Ice Crystal");
      Core.EnsureComplete(6311);
      Bot.Wait.ForPickup("Ice Shard");
    }
    Core.BuyItem("northmountain", 1595, "Enchanted Frozen Claymore");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnchantedFrozenClaymore();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
