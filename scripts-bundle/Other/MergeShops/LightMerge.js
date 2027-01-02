// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/LightMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");

var LightMerge = globalThis.LightMerge = class LightMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CoreBLOD() { return __singleton("CoreBLOD"); }
  set CoreBLOD(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Daimyo Armor", "Undead Energy", "Basic Weapon Kit", "Almighty Aluminum of Destiny", "Blessed Barium of Destiny", "Glorious Gold of Destiny", "Immortal Iron of Destiny", "Celestial Copper of Destiny", "Sanctified Silver of Destiny", "Advanced Weapon Kit", "Ultimate Weapon Kit", "Twilly Puppy Saddle", "Twig Puppy Saddle", "Zorbak Puppy Saddle"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("necropolis", 422, findIngredients, buyOnlyThis, buyMode);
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
        case "Advanced Weapon Kit":
          __self.CoreBLOD.AdvancedWK(quant);
          break;
        case "Ultimate Weapon Kit":
          __self.CoreBLOD.UltimateWK(quant);
          break;
        case "Basic Weapon Kit":
          __self.CoreBLOD.BasicWK(quant);
          break;
        case "Golden Daimyo Armor":
          if (!Core.IsMember) {
            Core.Logger("Membership Required to start the \u0060Golden Armored Daimyo [2079] Quest.");
            break;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(2079);
            Core.HuntMonster("mafic", "Living Fire", "Heart of Flame ", 15);
            Core.HuntMonster("greenguardwest", "Black Knight", "Black Metal Armor");
            Core.EnsureComplete(2079);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Undead Energy":
          __self.Farm.BattleUnderB("Undead Energy", quant);
          break;
        case "Sanctified Silver of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Silver);
          break;
        case "Immortal Iron of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Iron);
          break;
        case "Glorious Gold of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Gold);
          break;
        case "Celestial Copper of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Copper);
          break;
        case "Blessed Barium of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Barium);
          break;
        case "Almighty Aluminum of Destiny":
          __self.CoreBLOD.UpgradeMetal(MineCraftingMetalsEnum.Aluminum);
          break;
        case "Twilly Puppy Saddle":
        case "Twig Puppy Saddle":
        case "Zorbak Puppy Saddle":
          if (!Core.IsMember) {
            Core.Logger("Membership Required to buy \u0022daimyo (pet)\u0022 for this item.");
            break;
          } else {
            __self.Adv.BuyItem("necropolis", 422, 152);
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(5132);
            Core.KillMonster("castleundead", "Enter", "Left", "Skeletal Warrior", "Undead Head", 10);
            Core.EnsureComplete(5132, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LightMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
