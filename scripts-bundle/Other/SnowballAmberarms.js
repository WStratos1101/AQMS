// Transpiled by AQMS Roslyn AST Transpiler from Other/SnowballAmberarms.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SnowballAmberarms = globalThis.SnowballAmberarms = class SnowballAmberarms {
  constructor() {
    this.Loot = ["TundraWyrm Hunter", "WyrmHunter\u0027s Cowl", "WyrmHunter\u0027s Claymore", "WyrmHunter Back Claymore"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Snowball();
    Core.SetOptions(false);
  }
  Snowball() {
    if ((Core.CheckInventory(this.Loot) || (!Core.CheckInventory("Snowball Amberarms")))) {
      return;
    }
    Core.AddDrop(this.Loot);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(3508);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(this.Loot)))) {
      Core.HuntMonster("bosschallenge", "Mutated Void Dragon", "Dread Talon", false);
      Core.HuntMonster("towerofdoom6", "Dread Terror", "Dread Tooth", 20, false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SnowballAmberarms();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
