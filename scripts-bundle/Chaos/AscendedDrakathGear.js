// Transpiled by AQMS Roslyn AST Transpiler from Chaos/AscendedDrakathGear.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var AscendedDrakathGear = globalThis.AscendedDrakathGear = class AscendedDrakathGear {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get DA() { return __singleton("DrakathArmorBot"); }
  set DA(_v) {}
  get TOD() { return __singleton("TowerOfDoom"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    if (Core.CheckInventory(["Ascended Blade of Awe", "Ascended Light of Destiny", "Ascended Face of Chaos"])) {
      return;
    }
    Core.AddDrop("Ascended Blade of Awe", "Ascended Light of Destiny", "Ascended Face of Chaos");
    this.AscendedGear("Ascended Blade of Awe");
    this.AscendedGear("Ascended Light of Destiny");
    this.AscendedGear("Ascended Face of Chaos");
  }
  AscendedGear(Target) {
    if (Core.CheckInventory(Target)) {
      return;
    }
    this.DA.DrakathOriginalArmor();
    if (!Core.CheckInventory("Original Drakath Armor")) {
      Core.Logger(("Missing \u0022Original Drakath Armor\u0022, which is required to accept and turnin this quest. returning to previous script/stopping script.\n" + `Probably Missing "Dage's Scroll fragments" [${(Core.dynamicQuant("Dage\u0027s Scroll Fragment", false) / 13)}], try again tomarrow when the dailys available.`));
      return;
    }
    Core.AddDrop(Target);
    Core.RegisterQuests(3767);
    Core.HuntMonster("towerofdoom4", "Dread Stranglerfish", Target, false, false);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AscendedDrakathGear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
