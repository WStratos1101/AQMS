// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/ObsidianLightofDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var ObsidianLightofDestiny = globalThis.ObsidianLightofDestiny = class ObsidianLightofDestiny {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Axe();
    Core.SetOptions(false);
  }
  Axe() {
    if (Core.CheckInventory("Obsidian Light of Destiny")) {
      return;
    }
    this.DW.DoomwoodPart3();
    Core.AddDrop("Obsidian Light of Destiny");
    if (!Core.CheckInventory("Obsidian Light of Destiny")) {
      Core.EnsureAccept(7648);
      if (!Core.CheckInventory("Blinding Edge of Obsidian")) {
        this.Farm.MysteriousDungeonREP();
        Core.BuyItem("darkthronehub", 1308, "Blinding Edge of Obsidian");
        Bot.Wait.ForPickup("Blinding Edge of Obsidian");
      }
      this.BLOD.GetBlindingWeapon(WeaponOfDestiny.Mace);
      this.BLOD.GetBlindingWeapon(WeaponOfDestiny.Bow);
      this.BLOD.GetBlindingWeapon(WeaponOfDestiny.Blade);
      this.BLOD.BrilliantAura(40);
      this.BLOD.BrightAura(120);
      this.BLOD.BlindingAura(1);
      this.BLOD.LoyalSpiritOrb(750);
      this.BLOD.SpiritOrb(5000);
      Core.EnsureComplete(7648);
      Bot.Wait.ForPickup("Obsidian Light of Destiny");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ObsidianLightofDestiny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
