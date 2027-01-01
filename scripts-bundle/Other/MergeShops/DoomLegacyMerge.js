// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DoomLegacyMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var DoomLegacyMerge = globalThis.DoomLegacyMerge = class DoomLegacyMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DWp3() { return __singleton("CoreDoomwood"); }
  set DWp3(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DWp3.DoomwoodPart3();
    this.Adv.StartBuyAllMerge("stonewood", 1899, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Shadowscythe Trooper":
        case "ShadowScythe Trooper\u0027s Helm":
        case "ShadowScythe Trooper\u0027s Cape":
        case "ShadowScythe Blade":
          Core.HuntMonsterMapID("thorngarde", 2, req.Name, false);
          break;
        case "Salvaged Deadtech Node":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(7601);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("thorngarde", "CryptHacker", "Deadtech Power Core", 7);
            Core.HuntMonster("thorngarde", "CryptHacker", "CryptHacker Circuitry", 15);
            Core.HuntMonster("thorngarde", "NecroMech", "NecroMech Targeting Systems", 5);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("thorngarde", "Zyrus the BioKnight", "BioKnight Engine", 3);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "ShadowScythe Rogue":
        case "ShadowScythe Rogue\u0027s Helm":
        case "ShadowScythe Rogue\u0027s Cape":
        case "ShadowScythe Reversed Daggers":
        case "ShadowScythe Daggers":
          Core.HuntMonsterMapID("thorngarde", 3, req.Name, false);
          break;
        case "ShadowScythe Mage":
        case "ShadowScythe Mage\u0027s Hat":
        case "ShadowScythe Mage\u0027s Hat \u002B Locks":
        case "ShadowScythe Mage\u0027s Rune":
        case "ShadowScythe Staff":
          Core.HuntMonsterMapID("thorngarde", 5, req.Name, false);
          break;
        case "Zealous Paladin":
        case "Zealous Veil":
        case "Zealous Cherubs":
        case "Cryptborg":
        case "Cryptborg Wrap":
        case "Cryptborg Torpedo":
        case "Cryptborg Blade":
        case "Cryptborg Helm":
          Core.HuntMonster("techdungeon", "Kalron the Cryptborg", req.Name, quant, false);
          break;
        case "Zealous Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(7616);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("techdungeon", "Kalron the Cryptborg", "Immutable Dedication", 7, false);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("techdungeon", "DoomBorg Guard", "Paladin Armor Scraps", 30, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Zealous Rays Of Light":
        case "Zealous Censer":
          Core.HuntMonster("stonewood", "BioKnight", req.Name, false);
          break;
        case "Deadtech Booster":
          Core.KillMonster("stonewooddeep", "r2", "Left", "*", req.Name, quant, false);
          break;
        case "DoomMaster":
        case "DoomMaster Horns":
        case "DoomMaster\u0027s Wrap":
        case "DoomMaster\u0027s Whip":
          Bot.Quests.UpdateQuest(7635);
          Core.HuntMonster("stonewood", "Sir Kut", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomLegacyMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
