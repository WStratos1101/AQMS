// Transpiled by AQMS Roslyn AST Transpiler from Other/FireAvatarFavorFarm.cs

var FireAvatarFavorFarm = globalThis.FireAvatarFavorFarm = class FireAvatarFavorFarm {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.FAFavor();
    Core.SetOptions(false);
  }
  FAFavor(quant = 300) {
    if (Core.CheckInventory("Fire Avatar\u0027s Favor", quant)) {
      return;
    }
    Core.AddDrop("Fire Avatar\u0027s Favor");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8244);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Fire Avatar\u0027s Favor", quant))) {
      Core.KillMonster("fireavatar", "r4", "Right", "*", "Onslaught Defeated", 6);
      Core.KillMonster("fireavatar", "r6", "Left", "*", "Elemental Defeated", 6);
      Bot.Wait.ForPickup("Fire Avatar\u0027s Favor");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FireAvatarFavorFarm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
