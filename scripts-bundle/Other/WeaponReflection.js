// Transpiled by AQMS Roslyn AST Transpiler from Other/WeaponReflection.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DualWield = globalThis.DualWield = class DualWield {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.WeaponReflection();
    Core.SetOptions(false);
  }
  WeaponReflection(quant = 200) {
    if (Core.CheckInventory("Weapon Reflection", quant)) {
      return;
    }
    Core.Logger("Checking if Your Acc is 8 Years Old");
    Core.BuyItem(Bot.Map.Name(), 1317, "Golden 8th Birthday Candle");
    if (!Core.CheckInventory("Golden 8th Birthday Candle")) {
      Core.Logger("your acc isn\u0027t old enough.");
      return;
    }
    Core.AddDrop("Weapon Reflection");
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Weapon Reflection", quant)))) {
      Core.EnsureAccept(5518);
      Core.HuntMonster("nostalgiaquest", "Skeletal Viking", "Reflected Glory", 5);
      Core.HuntMonster("nostalgiaquest", "Skeletal Warrior", "Divided Light", 5);
      Core.EnsureComplete(5518);
      Bot.Wait.ForPickup("Weapon Reflection");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DualWield();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
