// Transpiled by AQMS Roslyn AST Transpiler from Other/BloodGuardianSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BloodMoon.js");

var BloodGuardianSet = globalThis.BloodGuardianSet = class BloodGuardianSet {
  constructor() {
    this.Set = ["Ceremonial Assistant Pet", "Blood Guardian Armor", "Blood Guardian Shag", "Blood Guardian\u0027s Sword"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get BloodMoon() { return __singleton("BloodMoon"); }
  set BloodMoon(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    if (Core.CheckInventory(this.Set)) {
      return;
    }
    this.BloodMoon.BloodMoonSaga();
    Core.KillMonster("bloodwarvamp", "r2", "Right", "*", "Mega Lycan Medal", 3);
    Core.ChainComplete(6068);
    Core.KillMonster("bloodwarvamp", "r2", "Right", "*", "Lycan Medal", 5);
    Core.ChainComplete(6069);
    Core.AddDrop(this.Set);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(6072);
    for (const item of __iter(this.Set)) {
      Core.FarmingLogger(item, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item))) {
        Core.HuntMonster("bloodwarvamp", "Lunar Blazebinder", "Blackened Incense", 5);
      }
      Bot.Wait.ForPickup(item);
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(this.Set);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodGuardianSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
