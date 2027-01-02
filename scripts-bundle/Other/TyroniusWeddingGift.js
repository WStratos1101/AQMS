// Transpiled by AQMS Roslyn AST Transpiler from Other/TyroniusWeddingGift.cs
if (typeof Include === "function") Include("CoreFarms.js");

var TyroniusWeddingGift = globalThis.TyroniusWeddingGift = class TyroniusWeddingGift {
  constructor() {
    this.Loot = ["Wedding Staff of the ShadowFire", "ShadowFire Wedding Guest"];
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
    if (Core.CheckInventory(this.Loot)) {
      return;
    }
    Core.AddDrop(this.Loot);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(10787);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(this.Loot)))) {
      Core.HuntMonster("fireplanewar", "Shadefire Onslaught", "Flame of Passion", 8);
      Core.HuntMonster("skytower", "Sunstone", "Sunlit Warmth", 8);
      Bot.Wait.ForQuestComplete(10787);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TyroniusWeddingGift();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
