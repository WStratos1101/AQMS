// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/BallyhooGenerosityCoins.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/ChillysParticipation.js");

var BallyhooGC = globalThis.BallyhooGC = class BallyhooGC {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Chillys() { return __singleton("ChillysQuest"); }
  set Chillys(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetCoins();
    Core.SetOptions(false);
  }
  GetCoins() {
    if ((Core.isCompletedBefore(10016) || !Core.isSeasonalMapActive("frostvale"))) {
      return;
    }
    this.Chillys.ChillysParticipation();
    Core.AddDrop("Generosity Coin");
    Core.EnsureAccept(10016);
    Core.HuntMonsterMapID("battleontown", 1, "Stolen Bag of Coins");
    Core.EnsureComplete(10016);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BallyhooGC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
