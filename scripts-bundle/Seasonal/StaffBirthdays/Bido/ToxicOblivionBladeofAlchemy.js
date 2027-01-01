// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Bido/ToxicOblivionBladeofAlchemy.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ToxicOblivionBladeofAlchemy = globalThis.ToxicOblivionBladeofAlchemy = class ToxicOblivionBladeofAlchemy {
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
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBlade();
    Core.SetOptions(false);
  }
  GetBlade() {
    if (Core.CheckInventory(49066)) {
      return;
    }
    Core.EnsureAccept(6981);
    this.Nation.FarmUni13(2);
    this.Nation.FarmTaintedGem(100);
    this.Nation.FarmDarkCrystalShard(150);
    this.Nation.FarmTotemofNulgath(3);
    this.Nation.FarmBloodGem(40);
    Core.AddDrop("Concentrated Mana", "Bido\u0027s Appreciation");
    Core.AddDrop(49085, 49066);
    Core.RegisterQuests(6979);
    Core.EquipClass(ClassType.Solo);
    while (((!Bot.ShouldStop() && !Core.CheckInventory("Concentrated Mana", 30)) || !Core.CheckInventory(49085, 30))) {
      Core.HuntMonster("prison", "Piggy Drake", "Broken Piggy Bank", false);
    }
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bido\u0027s Appreciation", 50))) {
      Core.EnsureAccept(6980);
      Core.HuntMonster("well", "Gell Oh No", "Piece of Gell Oh No Perfectly Slushied", false);
      Core.HuntMonster("ashfallcamp", "Smoldur", "Smoldur\u0027s Shedded Scales", 4, false);
      Core.EnsureComplete(6980);
      Bot.Wait.ForPickup("Bido\u0027s Appreciation");
    }
    Core.EnsureComplete(6981);
    Bot.Wait.ForPickup(49066);
    Core.ToBank(49085);
    Core.ToBank("Concentrated Mana", "Bido\u0027s Appreciation");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ToxicOblivionBladeofAlchemy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
