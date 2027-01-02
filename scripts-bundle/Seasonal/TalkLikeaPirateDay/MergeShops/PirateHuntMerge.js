// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/PirateHuntMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/PirateClass.js");

var PiratePlunder = globalThis.PiratePlunder = class PiratePlunder {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Pirate() { return __singleton("PirateClass"); }
  set Pirate(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Belladonna\u0027s Flag", "Bourgeois\u0027 Flag", "Cutlass of Awe", "Eyepatch", "First Gold Rapier", "J6\u0027s Secret Hideout Map", "Mercurius\u0027 Flag", "Merry Celeste\u0027s Flag", "Novac Sal Eyepatch Morph", "Novac Sal Eyepatch Visage", "Novac Sal Morph", "Novac Sal Visage", "Pirated Tech\u0027s Flag"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("piratehunt", 2621, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Belladonna\u0027s Flag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10390);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("piratehunt", "Captain Bellamy", "Bellamy\u0027s Greasy Beard", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bourgeois\u0027 Flag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10392);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("piratehunt", "Captain Verich", "Captain Verich\u0027s Tricorn", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Cutlass of Awe":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Cutlass of Awe");
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Cutlass of Awe", quant))) {
            if ((!Core.isCompletedBefore(10388) && !Core.CheckInventory("Cutlass of Awe"))) {
              Core.EnsureAccept(10388);
            }
            if (!Core.CheckInventory("Cutlass of Awe Handle")) {
              Core.KillMonster("seakingkurok", "r2", "Left", "Sea King Gravefang", "Cutlass of Awe Handle", 1, false);
            }
            if (!Core.CheckInventory("Cutlass of Awe Hilt")) {
              Core.KillMonster("dragoncapital", "r8", "Left", "Empowered Scalebeard", "Cutlass of Awe Hilt", 1, false);
            }
            if (!Core.CheckInventory("Cutlass of Awe Blade")) {
              Core.KillMonster("kaijuwar", "r9", "Left", "Captain Kraylox", "Cutlass of Awe Blade", 1, false);
            }
            if (!Core.CheckInventory("Awe Binding Spell")) {
              Core.KillMonster("blazingbeach", "r8", "Left", "Magma Blazebeard", "Awe Binding Spell", 1, false);
            }
            if ((((Core.CheckInventory("Cutlass of Awe Handle") && Core.CheckInventory("Cutlass of Awe Hilt")) && Core.CheckInventory("Cutlass of Awe Blade")) && Core.CheckInventory("Awe Binding Spell"))) {
              Core.EnsureComplete(10388);
              Bot.Wait.ForPickup("Cutlass of Awe");
            }
          }
          break;
        case "Eyepatch":
          if (!Core.CheckInventory([22, 252, 31176], true)) {
            Core.Logger(`Pirate class required to buy ${req.Name}, we'll aquire it for you.`);
            __self.Pirate.GetPirate();
          }
          __self.Adv.BuyItem("pirates", 9, req.Name);
          Bot.Wait.ForPickup(req.ID);
          break;
        case "First Gold Rapier":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("piratehunt", "Captain Haines", req.Name, quant, req.Temp);
          break;
        case "J6\u0027s Secret Hideout Map":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.Name);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("j6", "Sketchy Dragon", req.Name, quant, false);
          }
          break;
        case "Mercurius\u0027 Flag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10398);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("piratehunt", "Captain Mercurius", "Mercurius\u0027 Funny Hat", 1);
            Core.HuntMonster("piratehunt", "Dragonsworn Larunda", "Larunda\u0027s Counterfeit Amulet", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Merry Celeste\u0027s Flag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10396);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("piratehunt", "Captain Haines", "Captain Haines\u0027 Soul", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Novac Sal Eyepatch Morph":
        case "Novac Sal Eyepatch Visage":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("piratehunt", "Captain Bellamy", req.Name, quant, req.Temp);
          break;
        case "Novac Sal Morph":
        case "Novac Sal Visage":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("piratehunt", "Captain Verich", req.Name, quant, req.Temp);
          break;
        case "Pirated Tech\u0027s Flag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10394);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("piratehunt", "Captain Chamfer", "Captain Chamfer\u0027s Mods", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PiratePlunder();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
