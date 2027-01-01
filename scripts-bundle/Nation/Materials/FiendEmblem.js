// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/FiendEmblem.cs

var FiendEmblem = globalThis.FiendEmblem = class FiendEmblem {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.FiendEmblemFarm();
    Core.SetOptions(false);
  }
  FiendEmblemFarm() {
    if (Core.CheckInventory("Fiend Emblem", 300)) {
      Core.Logger("You already have 300 (Max Quantity) Fiend Emblem");
      return;
    }
    Core.AddDrop("Fiend Emblem");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Fiend Emblem", 300))) {
      Core.EnsureAccept(7890);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("originul", "r5", "Right", "*", "Essence of The Citadel", 30);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("originul", "Fiend Champion", "Champion\u0027s Essence");
      Core.EnsureComplete(7890);
      Bot.Wait.ForPickup("Fiend Emblem");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendEmblem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
