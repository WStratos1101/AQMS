// Transpiled by AQMS Roslyn AST Transpiler from Other/OnePercentDrops/LowDRPets.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Pets = globalThis.Pets = { Akriloth_Pet: 0, All: 1, None: 2 };
var LowDRPets = globalThis.LowDRPets = class LowDRPets {
  constructor() {
    this.OptionsStorage = "1%Pets";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItem();
    Core.SetOptions(false);
  }
  GetItem() {
    let petConfig = ((__c => __c == null ? null : __c.Get("Pets"))(Bot.Config));
    if (((petConfig == null) || (petConfig === Pets.None))) {
      Core.Logger(`"None" Selected, Stopping.`);
      return;
    }
    Core.FarmingLogger(`${petConfig}`, 1);
    if (((((petConfig === Pets.Akriloth_Pet) || (petConfig === Pets.All))) && !Core.CheckInventory("Akriloth Pet"))) {
      Core.HuntMonster("gravestrike", "Ultra Akriloth", "Akriloth Pet", false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowDRPets();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
