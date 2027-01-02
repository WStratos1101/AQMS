// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/GearofAllwe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Good/GearOfAwe/ArmorOfAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/HelmOfAwe.js");
if (typeof Include === "function") Include("Good/SilverExaltedPaladin.js");
if (typeof Include === "function") Include("Other/Weapons/FortitudeAndHubris.js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/J6Saga.js");
if (typeof Include === "function") Include("Story/Nation/Bamboozle.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Extra/HatchTheEgg.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");
if (typeof Include === "function") Include("Other/ShadowDragonDefender.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Story/DjinnGate.js");
if (typeof Include === "function") Include("Good/GearOfAwe/Awescended.js");

var GearofAllwe = globalThis.GearofAllwe = class GearofAllwe {
  constructor() {
    this.OptionsStorage = "GearofAllwe";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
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
  get Awescended() { return __singleton("Awescended"); }
  set Awescended(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAllwe();
    Core.SetOptions(false);
  }
  GetAllwe() {
    this.GetArmor();
    this.GetHoA();
    this.GetCoA();
    this.BoA();
    if (Bot.Config.Get("GetAwescended")) {
      this.Awescended.GetAwe();
    }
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
  GetHoA() {
    if (Core.CheckInventory("Helm of Awe")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Awe.GetAweRelic("Helm", 4175, 10, 5, "doomvaultb", "Undead Raxgore");
    Core.BuyItem("museum", 1129, "Helm of Awe");
    Core.ToBank("Legendary Awe Pass", "Guardian Awe Pass", "Armor of Awe Pass");
  }
  GetCoA() {
    if (Core.CheckInventory("Cape of Awe")) {
      return;
    }
    this.Awe.GetAweRelic("Cape", 4178, 1, 1, "doomvault", "Binky");
    this.Adv.BuyItem("museum", 1129, "Cape of Awe");
    Core.ToBank("Legendary Awe Pass", "Guardian Awe Pass", "Armor of Awe Pass");
  }
  BoA() {
    return this.Farm.BladeofAweREP(6, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GearofAllwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
