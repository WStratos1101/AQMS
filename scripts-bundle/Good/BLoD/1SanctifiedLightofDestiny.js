// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/1SanctifiedLightofDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var SanctifiedLightofDestiny = globalThis.SanctifiedLightofDestiny = class SanctifiedLightofDestiny {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSanctifiedLightofDestiny();
    Core.SetOptions(false);
  }
  GetSanctifiedLightofDestiny() {
    if (Core.CheckInventory("Sanctified Light of Destiny")) {
      return;
    }
    this.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
    Core.AddDrop("Sanctified Light of Destiny", "Pious Platinum");
    Core.EnsureAccept(8112);
    if (!Core.CheckInventory("Glorious Gold of Destiny")) {
      this.BLOD.UpgradeMetal(MineCraftingMetalsEnum.Gold);
    }
    if (!Core.CheckInventory("Pious Platinum of Destiny")) {
      this.BLOD.UpgradeMetal(MineCraftingMetalsEnum.Platinum);
    }
    this.Farm.BattleUnderB("Bone Dust", 300);
    this.BLOD.LoyalSpiritOrb(25);
    Core.HuntMonster("Extinction", "Cyworg", "Refined Metal", 5);
    Core.EnsureComplete(8112);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SanctifiedLightofDestiny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
