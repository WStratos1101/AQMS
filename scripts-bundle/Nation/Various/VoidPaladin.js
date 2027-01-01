// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidPaladin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var VoidPaladin = globalThis.VoidPaladin = class VoidPaladin {
  constructor() {
    this.ADKRewards = ["Void Paladin Helm", "Void Paladin Horns", "Void Paladin Katana Cape", "Void Paladin Cape", "Void Paladin Katana", "Void Paladin Katanas"];
    this.CyberVoidSet = ["Cyber Void Paladin", "Cyber Void Paladin Helm", "Cyber Void Cape", "Cyber Void Light of Destiny"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.ADKRewards || [])));
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    Core.AddDrop(this.Nation.bagDrops);
    this.ADarkTemptation();
    this.DeeperandDeeperintoDarkness();
    this.Sacrifice();
    this.CyberSet();
  }
  ADarkTemptation() {
    if (Core.CheckInventory(this.ADKRewards)) {
      return;
    }
    Core.AddDrop(this.ADKRewards);
    Core.AddDrop("Scroll of Underworld", "Archmage Ink", "Mystic Shards");
    let i = 1;
    Core.Logger("Starting [A Dark Temptation] Quest");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.ADKRewards, false))) {
      Core.EnsureAccept(5826);
      this.Nation.FarmDarkCrystalShard(25);
      this.Nation.FarmDiamondofNulgath(13);
      this.Nation.EmblemofNulgath(2);
      this.Nation.FarmTaintedGem(35);
      this.Nation.FarmTotemofNulgath(1);
      this.Nation.FarmUni13(1);
      if (!Core.CheckInventory("Scroll of Underworld")) {
        if (!Core.CheckInventory("Archmage Ink")) {
          Core.HuntMonster("underworld", "Skull Warrior", "Mystic Shards", 2, false);
          this.Adv.BuyItem("dragonrune", 549, 13289, 1641);
        }
        Core.ChainComplete(2346);
        Bot.Drops.Pickup("Scroll of Underworld");
        Bot.Wait.ForPickup("Scroll of Underworld");
      }
      Core.EnsureCompleteChoose(5826);
      Core.Logger(`Completed x${i++}`);
    }
  }
  DeeperandDeeperintoDarkness() {
    if (Core.CheckInventory("Void Paladin")) {
      return;
    }
    Core.AddDrop("Void Paladin");
    Core.Logger("Farming Void Paladin.");
    Core.EnsureAccept(5827);
    this.Nation.FarmDiamondofNulgath(25);
    this.Nation.FarmTaintedGem(40);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmGemofNulgath(25);
    this.Nation.FarmDarkCrystalShard(40);
    this.Nation.FarmUni13(2);
    if (!Core.CheckInventory("Nulgath Shaped Chocolate")) {
      this.Adv.BuyItem("citadel", 44, 38316, 22367);
    }
    this.NSoD.VoidAuras(2);
    Core.EnsureComplete(5827);
    Bot.Drops.Pickup("Void Paladin");
    Bot.Wait.ForPickup("Void Paladin");
  }
  Sacrifice() {
    if (Core.CheckInventory("Void Light of Destiny")) {
      return;
    }
    Core.AddDrop("Void Light of Destiny");
    Core.Logger("Starting [Sacrifice] Quest");
    this.Nation.FarmDarkCrystalShard(40);
    this.Nation.FarmDiamondofNulgath(40);
    this.Nation.FarmTaintedGem(40);
    this.Nation.FarmGemofNulgath(20);
    this.Nation.EmblemofNulgath(3);
    this.Nation.FarmTotemofNulgath(1);
    this.NSoD.VoidAuras(6);
    if (Core.CheckInventory("Blinding Light of Destiny")) {
      Core.ChainComplete(5828);
    } else {
      if (Core.CheckInventory("Ascended Light of Destiny")) {
        Core.ChainComplete(5829);
      }
    }
  }
  CyberSet() {
    if (Core.CheckInventory(this.CyberVoidSet, false)) {
      return;
    }
    Core.AddDrop(this.CyberVoidSet);
    Core.CheckInventory(["Void Light of Destiny", "Void Paladin", "Void Paladin Helm", "Void Paladin Katana", "Void Paladin Katana Cape"]);
    Core.EnsureAccept(6625);
    Core.HuntMonster("dreadspace", "Undead Space Warrior", "Powerpack", 5);
    Core.EnsureComplete(6625);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidPaladin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
