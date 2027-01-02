// Transpiled by AQMS Roslyn AST Transpiler from Other/Materials/DarknessShard.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var DarknessShard = globalThis.DarknessShard = class DarknessShard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetShard();
    Core.SetOptions(false);
  }
  GetShard(quant = 3) {
    if (Core.CheckInventory("Darkness Shard", quant)) {
      return;
    }
    if (!Core.CheckInventory("Crypto Token", 3)) {
      this.Dailies.CryptoToken();
    }
    Core.BuyItem("curio", 1539, "Darkness Shard", 3);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarknessShard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
