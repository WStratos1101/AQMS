// Transpiled by AQMS Roslyn AST Transpiler from Other/Armor/FireChampionsArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/Classes/DragonslayerGeneral.js");
if (typeof Include === "function") Include("Other/WarFuryEmblem.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/Lair.js");

var FireChampionsArmor = globalThis.FireChampionsArmor = class FireChampionsArmor {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DSG() { return __singleton("DragonslayerGeneral"); }
  set DSG(_v) {}
  get WFE() { return __singleton("WarfuryEmblem"); }
  set WFE(_v) {}
  get Lair() { return __singleton("Lair"); }
  set Lair(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetFireChampsArmor();
    Core.SetOptions(false);
  }
  GetFireChampsArmor() {
    if (Core.CheckInventory(62570)) {
      return;
    }
    this.PolishedDragonSlayer();
    this.DSG.EnchantedScaleandClaw(125, 0);
    this.WFE.WarfuryEmblemFarm(60);
    this.FlameForgedMetal(10);
    this.VoidScale(13);
    this.Adv.BuyItem("wartraining", 2035, "Fire Champion\u0027s Armor", 8759);
  }
  PolishedDragonSlayer() {
    if (Core.CheckInventory(58462)) {
      return;
    }
    if (!Core.isCompletedBefore(168)) {
      this.Lair.Galanoth();
    }
    if (!Core.CheckInventory(582)) {
      Core.BuyItem("lair", 38, "Dragonslayer");
    }
    this.Adv.RankUpClass("Dragonslayer");
    this.WFE.WarfuryEmblemFarm(30);
    this.DSG.EnchantedScaleandClaw(30, 0);
    Core.AddDrop(11475);
    Core.FarmingLogger("Dragon Scale", 30);
    Core.EquipClass(ClassType.Farm);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(11475, 30))) {
      Core.KillMonster("lair", "Hole", "Center", "*", false, false);
    }
    this.Adv.BuyItem("wartraining", 2035, "Polished DragonSlayer");
  }
  FlameForgedMetal(Metalquant = 10) {
    if (Core.CheckInventory("Flame-Forged Metal", Metalquant)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Flame-Forged Metal");
    Core.FarmingLogger("Flame-Forged Metal", Metalquant);
    Core.RegisterQuests(6975);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Flame-Forged Metal", Metalquant))) {
      Core.HuntMonster("underworld", "Frozen Pyromancer", "Stolen Flame", false);
    }
    Core.CancelRegisteredQuests();
  }
  VoidScale(VoidScaleQuant = 13) {
    if (Core.CheckInventory("Void Scale", VoidScaleQuant)) {
      return;
    }
    Core.KillArchFiendDragonLord("Void Scale", VoidScaleQuant, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FireChampionsArmor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
