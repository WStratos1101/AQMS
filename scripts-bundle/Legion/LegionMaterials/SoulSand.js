// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/SoulSand.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");

var AnotherOneBitesTheDust = globalThis.AnotherOneBitesTheDust = class AnotherOneBitesTheDust {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SeraphicWar() { return __singleton("SeraphicWar_Story"); }
  set SeraphicWar(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SoulSand();
    Core.SetOptions(false);
  }
  SoulSand(quant = 50) {
    if (Core.CheckInventory("Soul Sand", quant)) {
      return;
    }
    this.Farm.Experience(65);
    this.SeraphicWar.SeraphicWar_Questline();
    Core.AddDrop("Soul Sand");
    Core.FarmingLogger("Soul Sand", quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Soul Sand", quant))) {
      Core.EnsureAccept(7991);
      this.Farm.BattleUnderB("Bone Dust", 333);
      this.Legion.ApprovalAndFavor(0, 400);
      this.Legion.DarkToken(80);
      Core.EnsureComplete(7991);
      Bot.Wait.ForPickup("Soul Sand");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AnotherOneBitesTheDust();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
