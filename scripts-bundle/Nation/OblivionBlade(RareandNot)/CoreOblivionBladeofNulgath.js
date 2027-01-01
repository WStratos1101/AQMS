// Transpiled by AQMS Roslyn AST Transpiler from Nation/OblivionBlade(RareandNot)/CoreOblivionBladeofNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CoreOblivionBladeofNulgath = globalThis.CoreOblivionBladeofNulgath = class CoreOblivionBladeofNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  OblivionBladeofFighting() {
    if (Core.CheckInventory("Oblivion Wrath Blade Of Nulgath")) {
      return;
    }
    this.PetCheck(1122, 1109);
    Core.RegisterQuests((Core.CheckInventory("Oblivion Blade of Nulgath Pet") ? 1122 : 1109));
    if (!Core.CheckInventory("Oblivion Wrath Blade Of Nulgath")) {
      this.Nation.FarmGemofNulgath(10);
    }
    Core.ResetQuest(870);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("tercessuinotlim", "Taro Blademaster", "Blade Master Rune");
    Core.CancelRegisteredQuests();
  }
  OblivionNulgath(item, quant) {
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    let rewards = (((__c => __c == null ? null : Array.from(((__c || []).filter((x => (x != null))) || []).map((x => x.Name)) || []))(Core.EnsureLoad((Core.CheckInventory("Oblivion Blade of Nulgath Pet") ? 2557 : 868)).Rewards)) ?? Array.Empty());
    Core.AddDrop(Array.from(rewards.Concat([item]).Concat(["Mana Energy for Nulgath"]) || []));
    this.PetCheck(2557, 868);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonsterMapID("elemental", 7, "Mana Energy for Nulgath", false, false);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("elemental", "r3", "Down", "*", "Charged Mana Energy for Nulgath", 5, false);
      Bot.Wait.ForPickup(item);
      if (Bot.Inventory.IsMaxStack(item)) {
        Core.Logger("Max Stack Hit.");
      } else {
        Core.Logger(`${item}: ${Bot.Inventory.GetQuantity(item)}/${quant}`);
      }
    }
    Core.CancelRegisteredQuests();
  }
  PhoenixBladeofNulgath() {
    if (Core.CheckInventory("Phoenix Blade of Nulgath")) {
      return;
    }
    this.PetCheck(2558, 588);
    this.Nation.FarmDiamondofNulgath(10);
    this.Nation.FarmDarkCrystalShard(5);
    this.Nation.FarmTaintedGem(5);
    this.Nation.FarmUni13(1);
    Core.HuntMonster("lair", "Onyx Lava Dragon", "Phoenix Blade", false);
    Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Sigil");
    Core.CancelRegisteredQuests();
  }
  TheWeaponParasite() {
    if (Core.CheckInventory("Sinister Leech Blade of Nulgath")) {
      return;
    }
    this.PetCheck(2559, 589);
    this.Nation.Supplies("Unidentified 6");
    this.Nation.FarmDarkCrystalShard(10);
    this.Nation.FarmTaintedGem(10);
    Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
    Core.CancelRegisteredQuests();
  }
  DoomWormCreepers() {
    if (Core.CheckInventory("Dread Heads of Nulgath")) {
      return;
    }
    this.PetCheck(2560, 591);
    this.Nation.FarmTaintedGem(10);
    this.Adv.BuyItem("Necropolis", 407, "Doom Worm Creepers");
    Core.HuntMonster("underworld", "Legion Fenrir", "Legion Fenrir Rune");
    Core.CancelRegisteredQuests();
  }
  TheDarkDeal(quant) {
    if (Core.CheckInventory("Relic of Chaos", quant)) {
      return;
    }
    Bot.Drops.Add("Relic of Chaos");
    this.PetCheck(2561, 599);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Relic of Chaos", quant))) {
      Core.HuntMonster("evilmarsh", "Tainted Elemental", "Tainted Soul");
    }
    Core.CancelRegisteredQuests();
  }
  VoucheritemChampionofNulgath() {
    if (!Core.CheckInventory("Warlord")) {
      return;
    }
    if (Core.CheckInventory("Champion Blade of Nulgath")) {
      return;
    }
    this.PetCheck(601, 2562);
    this.Adv.RankUpClass("Warlord");
    Core.AddDrop("Champion Blade of Nulgath");
    this.Nation.Supplies("Voucher of Nulgath");
    this.Nation.Supplies("Voucher of Nulgath (non-mem)");
    this.Nation.FarmUni13(1);
    Core.HuntMonster("Evilmarsh", "Tainte Elemental", "Tainted Rune of Evil");
    Bot.Wait.ForPickup("Champion Blade of Nulgath");
    Core.CancelRegisteredQuests();
  }
  DiamondsofNulgathSale(quant) {
    if (Core.CheckInventory("Diamond of Nulgath", quant)) {
      return;
    }
    this.PetCheck(2563, 603);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Diamond of Nulgath", quant))) {
      this.Nation.FarmVoucher(true, true);
    }
    Core.CancelRegisteredQuests();
  }
  ArchfiendCloak() {
    if (Core.CheckInventory("Archfiend Cloak of Nulgath")) {
      return;
    }
    this.PetCheck(2564, 607);
    this.Adv.BuyItem("tercessuinotlim", 68, "Fiend Cloak of Nulgath");
    this.Nation.FarmVoucher(true);
    this.Nation.FarmTaintedGem(7);
    this.Nation.FarmDarkCrystalShard(7);
    this.Nation.FarmDiamondofNulgath(3);
    Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Rune");
    Core.CancelRegisteredQuests();
  }
  TheMarks() {
    if (Core.CheckInventory("Unholy Reaper of Nulgath")) {
      return;
    }
    this.PetCheck(2565, 610);
    Core.AddDrop("The Secret 1", "The Secret 2", "Unholy Reaper of Nulgath");
    Core.EnsureAccept(623);
    Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
    Core.HuntMonster("Tercessuinotlim", "Ninja Spy", "The Secret 2", false);
    this.EmpoweringStuff();
    this.Nation.FarmDiamondofNulgath(13);
    this.Nation.FarmUni13(1);
    Core.CancelRegisteredQuests();
  }
  EmpoweringStuff() {
    if (Core.CheckInventory("Death Scythe of Nulgath")) {
      return;
    }
    Core.AddDrop("Death Scythe of Nulgath", "Unidentified Item of Nulgath");
    if (!Core.CheckInventory("Unidentified Item of Nulgath")) {
      Core.EnsureAccept(623);
      this.Nation.FarmUni13(1);
      Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
    }
    Core.EnsureAccept(558);
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(10);
    Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Sigil");
    Core.EnsureComplete(558);
    Bot.Wait.ForPickup("Death Scythe of Nulgath");
  }
  PetCheck(OblivionID, OblivionRareID) {
    if ((Core.IsMember && Core.CheckInventory("Oblivion Blade of Nulgath Pet"))) {
      Core.RegisterQuests(OblivionID);
    } else {
      if (Core.CheckInventory("Oblivion Blade of Nulgath Pet (Rare)")) {
        Core.RegisterQuests(OblivionRareID);
      } else {
        Core.Logger("You Dont Own Either of The Required Pets.", true);
      }
    }
    return;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreOblivionBladeofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
