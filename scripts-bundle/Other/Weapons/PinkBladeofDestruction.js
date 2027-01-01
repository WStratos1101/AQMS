// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/PinkBladeofDestruction.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var PinkBladeOfDestruciton = globalThis.PinkBladeOfDestruciton = class PinkBladeOfDestruciton {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLoD() { return __singleton("CoreBLOD"); }
  set BLoD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get P3() { return __singleton("CoreDoomwood"); }
  set P3(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPBoD();
    Core.SetOptions(false);
  }
  GetPBoD() {
    if (Core.CheckInventory("Pink Blade of Destruction")) {
      return;
    }
    this.P3.DoomwoodPart3();
    Core.AddDrop("Fuchsia Dye", "Zealous Badge", "Pink Blade of Destruction");
    Core.EnsureAccept(7650);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Fuchsia Dye", 50))) {
      Core.EnsureAccept(1487);
      Core.HuntMonster("natatorium", "Anglerfish", "Pink Coral", 3, false);
      Core.HuntMonster("bloodtuskwar", "Chaotic Vulture", "Amaranth Flower", 5, false);
      Core.EnsureComplete(1487);
    }
    this.BLoD.UnlockMineCrafting();
    this.BLoD.SpiritOrb(500);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Zealous Badge", 5))) {
      Core.EnsureAccept(7616);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("techdungeon", "Kalron the Cryptborg", "Immutable Dedication", 7, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("techdungeon", "DoomBorg Guard", "Paladin Armor Scraps", 30, false);
      Core.EnsureComplete(7616);
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("undergroundlabb", "Ultra BrutalCorn", "Unicorn Essence", 5, false, false);
    Core.HuntMonster("undergroundlabb", "Ultra Battle Gem", "Gem Power", 5, false, false);
    Core.EnsureComplete(7650, 55884);
    Bot.Wait.ForPickup("Pink Blade of Destruction");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PinkBladeOfDestruciton();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
