// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/BurningBladeOfAbezeth.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialChampMerge.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");

var BurningBladeOfAbezeth = globalThis.BurningBladeOfAbezeth = class BurningBladeOfAbezeth {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CAQ() { return __singleton("CelestialArenaQuests"); }
  set CAQ(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBBoA();
    Core.SetOptions(false);
  }
  GetBBoA() {
    if (Core.CheckInventory("Burning Blade Of Abezeth")) {
      return;
    }
    this.CAQ.DoAll();
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("celestialarenad", "Aranx", "Champion Sash", 20, false);
    this.Adv.BuyItem("celestialarena", 1474, "Burning Blade Of Abezeth");
    this.Adv.EnhanceItem("Burning Blade Of Abezeth", EnhancementType.Lucky);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BurningBladeOfAbezeth();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
