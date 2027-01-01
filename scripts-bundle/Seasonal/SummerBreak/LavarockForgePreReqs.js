// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/LavarockForgePreReqs.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");

var LavarockForge = globalThis.LavarockForge = class LavarockForge {
  constructor() {
    this.OptionsStorage = "LavarockForge";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Scroll() { return __singleton("BuyScrolls"); }
  set Scroll(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.PreReqs(Bot.Config.Get("FarmAwe"), Bot.Config.Get("FarmBLOD"), Bot.Config.Get("FarmBSOD"));
    Core.SetOptions(false);
  }
  PreReqs(FarmAwe = false, FarmBLOD = false, FarmBSOD = false) {
    if (FarmAwe) {
      Core.Logger("Farming Blaze of Awe Pre Reqs.");
      this.Scroll.BuyScroll(Scrolls.ScorchedSteel, 99);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowstrike", "Sepulchuroth", "Akriloth\u0027s Scale", 500, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("battleundere", "Lava Guard", "Molten Core", 50, false);
    }
    if (FarmBLOD) {
      Core.Logger("Farming Blazing Light of Destiny Pre Reqs.");
      this.Scroll.BuyScroll(Scrolls.ScorchedSteel, 99);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowstrike", "Sepulchuroth", "Akriloth\u0027s Scale", 1000, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("battleundere", "Lava Guard", "Molten Core", 100, false);
    }
    if (FarmBSOD) {
      Core.Logger("Farming Burning Sword of Doom Pre Reqs.");
      this.Scroll.BuyScroll(Scrolls.ScorchedSteel, 99);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowstrike", "Sepulchuroth", "Akriloth\u0027s Scale", 1500, false);
      Core.HuntMonster("ashfallcamp", "Smoldur", "Flame Heart", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("battleundere", "Lava Guard", "Molten Core", 150, false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LavarockForge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
