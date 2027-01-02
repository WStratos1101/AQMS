// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/2UltimateBlindingLightofDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltimateBLoD = globalThis.UltimateBLoD = class UltimateBLoD {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.UltimateBlindingLightofDestiny();
    Core.SetOptions(false);
  }
  UltimateBlindingLightofDestiny() {
    if (Core.CheckInventory("Ultimate Blinding Light of Destiny")) {
      return;
    }
    this.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
    this.OverwhelmedAxe();
    this.ShardOfAnOrb();
    this.PurifiedUndeadDragonEssence();
    Core.BuyItem("techfortress", 1902, "Ultimate Blinding Light of Destiny", 6296);
  }
  OverwhelmedAxe() {
    if (Core.CheckInventory("Overwhelmed Axe")) {
      return;
    }
    Core.AddDrop("Overwhelmed Axe");
    Core.FarmingLogger("Overwhelmed Axe", 1);
    this.BLOD.SpiritOrb(250);
    this.BLOD.LoyalSpiritOrb(100);
    this.BLOD.BrilliantAura(10);
    this.BLOD.BlindingAura(1);
    Core.BuyItem("techfortress", 1902, "Overwhelmed Axe", 7588);
  }
  ShardOfAnOrb(quant = 5) {
    if (Core.CheckInventory("Shard of An Orb", quant)) {
      return;
    }
    Core.AddDrop("Shard of An Orb");
    Core.FarmingLogger("Shard of An Orb", quant);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(7654);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Shard of An Orb", quant))) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(55903, 10))) {
        Core.KillMonster("dflesson", "r12", "Right", "Fluffy the Dracolich", false);
      }
      Core.KillMonster("dflesson", "r3", "Right", "Fire Elemental", "Fire Elemental\u0027s Bracer", 5, false);
      Core.KillMonster("dflesson", "r6", "Right", "Tog", "Tog Claw", 5, false);
      Bot.Wait.ForPickup("Shard of An Orb");
    }
    Core.CancelRegisteredQuests();
  }
  PurifiedUndeadDragonEssence(quant = 1) {
    if (Core.CheckInventory("Purified Undead Dragon Essence", quant)) {
      return;
    }
    this.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
    this.OverwhelmedAxe();
    Core.AddDrop("Purified Undead Dragon Essence");
    Core.FarmingLogger("Purified Undead Dragon Essence", quant);
    while (!Core.CheckInventory("Purified Undead Dragon Essence", quant)) {
      Core.EnsureAccept(7655);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("doomwood", "r10", "Right", "Undead Paladin", "Purification Orb", 10, false);
      Core.AddDrop("Rainbow Moonstone");
      Core.RegisterQuests(7291);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Rainbow Moonstone", 5))) {
        Core.HuntMonster("earthstorm", "Diamond Golem", "Chip of Diamond");
        Core.HuntMonster("earthstorm", "Emerald Golem", "Chip of Emerald");
        Core.HuntMonster("earthstorm", "Ruby Golem", "Chip of Ruby");
        Core.HuntMonster("earthstorm", "Sapphire Golem", "Chip of Sapphire");
        Bot.Wait.ForPickup("Rainbow Moonstone");
      }
      Core.CancelRegisteredQuests();
      Core.KillMonster("desolich", "r3", "Left", "Desolich", "Desolich\u0027s Dark Horn", 3, false);
      Core.EnsureComplete(7655);
      Bot.Wait.ForPickup("Purified Undead Dragon Essence");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltimateBLoD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
