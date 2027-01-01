// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/DragonslayerGeneral.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var DragonslayerGeneral = globalThis.DragonslayerGeneral = class DragonslayerGeneral {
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
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDSGeneral();
    Core.SetOptions(false);
  }
  GetDSGeneral(rankUpClass = true) {
    this.Adv.GearStore(true);
    if (Core.CheckInventory(35996)) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Dragonslayer General");
      }
      return;
    }
    this.Farm.Gold(30000);
    this.EnchantedScaleandClaw(75, 100);
    Core.BuyItem("dragontown", 1286, 35996, 3937);
    if (rankUpClass) {
      this.Adv.RankUpClass("Dragonslayer General");
    }
  }
  EnchantedScaleandClaw(scaleQuant, clawQuant) {
    const __self = this;
    LairStory();
    this.Adv.GearStore(true);
    if ((!Core.CheckInventory(582) && (Core.CheckClassRank(false, "Dragonslayer") < 10))) {
      Core.BuyItem("lair", 38, "Dragonslayer");
      this.Adv.RankUpClass("Dragonslayer");
    }
    this.Adv.GearStore(true, true);
    if (((scaleQuant > 0) || (clawQuant > 0))) {
      Core.AddDrop("Enchanted Scale", "Dragon Claw");
      Core.Logger(`Farming ${scaleQuant} Scale / ${clawQuant} Claw`);
      if ((scaleQuant > 0)) {
        Core.RegisterQuests(5294);
      }
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("dragontown", "r4", "Right", "Tempest Dracolich", "Enchanted Scale", scaleQuant, false);
      Core.KillMonster("dragontown", "r4", "Right", "Tempest Dracolich", "Dragon Claw", clawQuant, false);
      Core.CancelRegisteredQuests();
    }
    function LairStory() {
      __self.Story.KillQuest(165, "lair", "Wyvern");
      __self.Story.KillQuest(166, "lair", "Bronze Draconian");
      __self.Story.KillQuest(167, "lair", "Dark Draconian");
      __self.Story.KillQuest(168, "lair", "Red Dragon");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonslayerGeneral();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
