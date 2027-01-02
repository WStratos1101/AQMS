// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ImpossibleEmpoweredItemsofNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");

var ImpossibleEmpoweredItemsofNulgath = globalThis.ImpossibleEmpoweredItemsofNulgath = class ImpossibleEmpoweredItemsofNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get TLC() { return __singleton("TheLeeryContract"); }
  set TLC(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetWep();
    Core.SetOptions(false);
  }
  GetWep() {
    if ((Core.CheckInventory("SoulReaper of Nulgath") || !Core.IsMember)) {
      return;
    }
    this.Nation.DragonSlayerReward();
    Core.EnsureAccept(571);
    this.Nation.FarmDiamondofNulgath(10);
    this.Nation.FarmDarkCrystalShard(5);
    if ((Core.CheckInventory("Gemstone of Nulgath") && Core.IsMember)) {
      this.Nation.ForgeTaintedGems(5);
    } else {
      this.Nation.FarmTaintedGem(5);
    }
    this.Nation.FarmUni13(1);
    Core.HuntMonster("twilight", "Abaddon", "Abaddon\u0027s Terror", false);
    this.TLC.QuestItems(TheLeeryContract.RewardsSelection.Godly_Golden_Dragon_Axe);
    Core.EnsureComplete(571);
    Bot.Wait.ForDrop("SoulReaper of Nulgath", 20);
    Bot.Wait.ForPickup("SoulReaper of Nulgath", 20);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ImpossibleEmpoweredItemsofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
