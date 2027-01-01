// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/WorldCup.cs
if (typeof Include === "function") Include("CoreFarms.js");

var WorldCup = globalThis.WorldCup = class WorldCup {
  constructor() {
    this.badge = "World Cup";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasWebBadge(this.badge) || !Core.isSeasonalMapActive("goal"))) {
      Core.Logger(`Already have the ${this.badge} badge, or the map is not available.`);
      return;
    }
    Core.EnsureAccept(10774);
    Core.Join("goal-100000");
    Bot.Map.GetMapItem(15884);
    Bot.Wait.ForTrue((() => Bot.TempInv.Contains(45254)), 20);
    Core.EnsureComplete(10774);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WorldCup();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
