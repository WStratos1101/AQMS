// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/CyseroItemUpgradeQuests.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Other/Materials/DarknessShard.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");

var CyseroItemUpgrade = globalThis.CyseroItemUpgrade = class CyseroItemUpgrade {
  constructor() {
    this.OptionsStorage = "CyseroItemUpgrade";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DS() { return __singleton("DarknessShard"); }
  set DS(_v) {}
  get Seppy() { return __singleton("SepulchuresOriginalHelm"); }
  set Seppy(_v) {}
  get TarosManslayer() { return __singleton("TarosManslayer"); }
  set TarosManslayer(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ScriptOtions();
    Core.SetOptions(false);
  }
  ScriptOtions() {
    if (Bot.Config.Get("PolishedBlod")) {
      this.GetPolishedBLoD();
    }
    if (Bot.Config.Get("ToxicPlagueSpear")) {
      this.GetToxicPlagueSpear();
    }
    if (Bot.Config.Get("BurningPhoenixBlade")) {
      this.GetBurningPhoenixBlade();
    }
    if (Bot.Config.Get("OdokuroBlight")) {
      this.GetOdokuroBlight();
    }
    if (Bot.Config.Get("PolishedManslayer")) {
      this.GetPolishedManslayer();
    }
    if (Bot.Config.Get("CursedDoomBlade")) {
      this.GetCursedDoomBlade();
    }
    if (Bot.Config.Get("RebornSepulchureHelm")) {
      this.GetRebornSepulchureHelm();
    }
    if (Bot.Config.Get("GetAll")) {
      this.GetAll();
    }
  }
  GetAll() {
    this.GetPolishedBLoD();
    this.GetToxicPlagueSpear();
    this.GetBurningPhoenixBlade();
    this.GetOdokuroBlight();
    this.GetPolishedManslayer();
    this.GetCursedDoomBlade();
    this.GetRebornSepulchureHelm();
  }
  GetPolishedBLoD() {
    if (Core.CheckInventory("Polished Blinding Light of Destiny", false)) {
      return;
    }
    this.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
    Core.AddDrop("Polished Blinding Light of Destiny");
    Bot.Quests.UpdateQuest(5807);
    Core.EnsureAccept(7063);
    this.Farm.BattleUnderB("Undead Energy", 3000);
    this.Adv.BuyItem("alchemyacademy", 2114, "Bright Tonic", 10);
    Core.HuntMonster("doomwood", "Undead Paladin", "Purification Orb", 10, false);
    Core.KillMonster("doomwood", "r7", "Up", "*", "Shoelace of a Fallen Paladin", 3, false);
    Core.KillMonster("charredpath", "r5", "Left", "Plague Spreader", "Slimed Sigil", 75, false);
    Core.HuntMonster("lightguardwar", "Sigrid Sunshield", "Medal of Justice", 150, false);
    Core.EnsureComplete(7063);
    Bot.Wait.ForPickup("Polished Blinding Light of Destiny");
  }
  GetToxicPlagueSpear() {
    if (Core.CheckInventory("Toxic Plague Spear", false)) {
      return;
    }
    if (!Core.CheckInventory("Undead Plague Spear")) {
      Core.HuntMonster("Graveyard", "Big Jack Sprat", "Undead Plague Spear", false);
    }
    Core.AddDrop("Toxic Plague Spear");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Toxic Plague Spear"))) {
      Core.EnsureAccept(7064);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("Swallowed", "Germs", "Botulinum", 6);
      Core.HuntMonster("Artixpointe", "Enchanted Sushi", "Pufferfish Sushi", 3);
      Core.HuntMonster("TowerofDoom10", "Dreadroom", "Dried Dreadroom", 5);
      Core.EnsureComplete(7064);
      Bot.Wait.ForPickup("Toxic Plague Spear");
    }
  }
  GetBurningPhoenixBlade() {
    if (Core.CheckInventory("Burning Phoenix Blade", false)) {
      return;
    }
    if (!Core.CheckInventory("Phoenix Blade")) {
      Core.HuntMonster("lair", "Red Dragon", "Phoenix Blade", false);
    }
    Core.AddDrop("Burning Phoenix Blade");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Burning Phoenix Blade"))) {
      Core.EnsureAccept(7065);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("Lair", "Bronze Draconian", "Wisp of Dragonspirit", 12);
      Core.HuntMonster("Lair", "Dark Draconian", "Crystallized Flame");
      Core.KillArchFiendDragonLord("Void Scale", 13, false);
      Core.EnsureComplete(7065);
      Bot.Wait.ForPickup("Burning Phoenix Blade");
    }
    Core.EquipClass(ClassType.Solo);
  }
  GetOdokuroBlight() {
    if (Core.CheckInventory("O-dokuro\u0027s Blight", false)) {
      return;
    }
    if (!Core.CheckInventory("O-dokuro Blade")) {
      Core.HuntMonster("Odokuro", "O-dokuro", "O-dokuro Blade", false);
    }
    Core.AddDrop("O-dokuro\u0027s Blight");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("O-dokuro\u0027s Blight"))) {
      Core.EnsureAccept(7066);
      Core.EquipClass(ClassType.Farm);
      this.Farm.BattleUnderB("Bone Dust", 25);
      Core.HuntMonster("Embersea", "Storm Scout", "Polish");
      Core.HuntMonster("Embersea", "Flame Soldier", "Cloth");
      Core.EnsureComplete(7066);
      Bot.Wait.ForPickup("O-dokuro\u0027s Blight");
    }
  }
  GetPolishedManslayer() {
    if (Core.CheckInventory("Polished Manslayer", false)) {
      return;
    }
    if (!Core.CheckInventory("Taro\u0027s Manslayer")) {
      this.TarosManslayer.GuardianTaro(true);
    }
    Core.AddDrop("Polished Manslayer");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Polished Manslayer"))) {
      Core.EnsureAccept(7067);
      Core.EquipClass(ClassType.Farm);
      this.Farm.BattleUnderB("Bone Dust", 25);
      Core.HuntMonster("Bloodtusk ", "Crystal-Rock", "Polished Rocks", 3);
      Core.HuntMonster("Bloodtusk ", "Crystal-Rock", "Precious Gemstone", 3);
      Core.HuntMonster("DarkFortress", "Wilhelm", "Ultra Shifting Plane Gem", 15, false);
      Core.EnsureComplete(7067);
      Bot.Wait.ForPickup("Polished Manslayer");
    }
  }
  GetCursedDoomBlade() {
    if (Core.CheckInventory("Cursed DoomBlade", false)) {
      return;
    }
    this.Adv.BuyItem("museum", 580, "Sepulchure\u0027s Undead Blade");
    Core.AddDrop("Cursed DoomBlade");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Cursed DoomBlade"))) {
      Core.EnsureAccept(7068);
      this.DS.GetShard(1);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("shadowfallwar", "Garden1", "Bottom", "Bonemuncher", "Ultimate Darkness Gem", 50, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("frozenlair", "Lich Lord", "Necrotic Orb", 100, false);
      Core.HuntMonster("underworld", "Frozen Pyromancer", "Flaming Skull", 50, false);
      Core.EnsureComplete(7068);
      Bot.Wait.ForPickup("Cursed DoomBlade");
    }
  }
  GetRebornSepulchureHelm() {
    if (Core.CheckInventory("Reborn Sepulchure\u0027s Helm", false)) {
      return;
    }
    this.Seppy.DoAll();
    Core.AddDrop("Reborn Sepulchure\u0027s Helm", "Ultimate Darkness Gem");
    Core.EnsureAccept(7069);
    this.DS.GetShard(1);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("shadowfallwar", "Garden1", "Bottom", "Bonemuncher", "Ultimate Darkness Gem", 75, false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("frozenlair", "Lich Lord", "Necrotic Orb", 150, false);
    Core.HuntMonster("underworld", "Frozen Pyromancer", "Flaming Skull", 100, false);
    Core.EnsureComplete(7069);
    Bot.Wait.ForPickup("Reborn Sepulchure\u0027s Helm");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CyseroItemUpgrade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
