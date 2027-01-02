// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Bido/BidoBirthdayMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BidoBirthdayMerge = globalThis.BidoBirthdayMerge = class BidoBirthdayMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("akiba", 1735, findIngredients, buyOnlyThis, buyMode);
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
        case "Concentrated Mana":
        case "Bits of Cloth":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(6979);
            Core.HuntMonster("prison", "Piggy Drake", "Broken Piggy Bank");
            Core.EnsureComplete(6979);
          }
          Core.Join("akiba", "r1", "Right", false);
          break;
        case "Green Scrap":
        case "Scrap Metal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(6978);
            Core.HuntMonster("newbie", "Slime", "Hidden Giftbox", 5);
            Core.HuntMonster("noobshire", "Kittarian Mouse Eater", "Decorated Box", 5);
            Core.EnsureComplete(6978);
          }
          Core.Join("akiba", "r1", "Right", false);
          break;
        case "Bido\u0027s Appreciation":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(6980);
            Core.HuntMonster("well", "Gell Oh No", "Piece of Gell Oh No Perfectly Slushied");
            Core.HuntMonster("ashfallcamp", "Smoldur", "Smoldur\u0027s Shedded Scales", 4);
            Core.EnsureComplete(6980);
          }
          Core.Join("akiba", "r1", "Right", false);
          break;
        case "Unknown Alloy":
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Adv.BuyItem("alchemyacademy", 2036, 62749, quant, 1, 8777, false);
            __self.Adv.BuyItem("alchemyacademy", 2114, req.Name, quant, false);
          }
          Core.Join("akiba", "r1", "Right", false);
          break;
        case "Monster Trophy":
          Core.HuntMonster("towerofdoom", "Dread Klunk", req.Name, quant, false);
          Core.Join("akiba", "r1", "Right", false);
          break;
        case "Alteon the Imbalanced":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("brightfortress", "Imbalanced Alteon", req.Name, quant, false);
          Core.Join("akiba", "r1", "Right", false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BidoBirthdayMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
