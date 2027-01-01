// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/ArmorOfAwe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("CoreDailies.js");

var ArmorOfAwe = globalThis.ArmorOfAwe = class ArmorOfAwe {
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
  get Awe() { return __singleton("CoreAwe"); }
  set Awe(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArmor();
    Core.SetOptions(false);
  }
  GetArmor() {
    if (Core.CheckInventory("Armor of Awe")) {
      return;
    }
    if (Core.IsMember) {
      if (!Core.CheckInventory("Pauldron Relic")) {
        this.Farm.BladeofAweREP(10, false);
        this.Farm.Experience(55);
        Core.BuyItem("museum", 1130, "Armor of Awe Pass");
        Core.AddDrop("Pauldron Fragment");
        Core.EquipClass(ClassType.Solo);
        Core.RegisterQuests(4162);
        Core.HuntMonster("gravestrike", "Ultra Akriloth", "Pauldron Fragment", 15, false);
        Bot.Wait.ForPickup("Pauldron Fragment");
        Core.CancelRegisteredQuests();
        Core.BuyItem("museum", 1129, "Pauldron Relic");
      }
    } else {
      this.Awe.GetAweRelic("Pauldron", 4160, 15, 15, "gravestrike", "Ultra Akriloth");
    }
    this.Awe.GetAweRelic("Breastplate", 4163, 10, 10, "aqlesson", "Carnax");
    this.Awe.GetAweRelic("Vambrace", 4166, 15, 15, "bloodtitan", "Ultra Blood Titan");
    this.Awe.GetAweRelic("Gauntlet", 4169, 25, 5, "alteonbattle", "ULTRA Alteon");
    this.Awe.GetAweRelic("Greaves", 4172, 10, 15, "bosschallenge", "Mutated Void Dragon");
    Core.BuyItem("museum", 1129, "Armor of Awe");
    Core.ToBank("Legendary Awe Pass", "Guardian Awe Pass", "Armor of Awe Pass");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmorOfAwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
