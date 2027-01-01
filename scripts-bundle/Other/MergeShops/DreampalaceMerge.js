// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DreampalaceMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DreamPalace.js");

var DreampalaceMerge = globalThis.DreampalaceMerge = class DreampalaceMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get dreamPalace() { return __singleton("DreamPalace"); }
  set dreamPalace(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Axe of Golmoth", "Scales of Golmoth", "Token of Fire", "Zahad\u0027s Ancient Gem", "Scythe of Gazeroth", "Souls of Gazeroth", "Token of Earth", "Bow of Zelkur", "Claws of Zelkur", "Token of Water", "Scimitar of Zal", "Feathers of Zal", "Token of Air"] || [])));
    Core.SetOptions();
    this.dreamPalace.StoryLine();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("dreampalace", 1961, findIngredients, buyOnlyThis, buyMode);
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
        case "Axe of Golmoth":
        case "Scales of Golmoth":
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("DreamPalace", "Golmoth", req.Name, quant, false);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Token of Water":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("DreamPalace", "Mote of Mana", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Token of Fire":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("DreamPalace", "Mote of Power", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Token of Earth":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("DreamPalace", "Mote of Earth", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Token of Air":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("DreamPalace", "Mote of Air", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Zahad\u0027s Ancient Gem":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DreamPalace", "Zahad", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Scythe of Gazeroth":
        case "Souls of Gazeroth":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DreamPalace", "Gazeroth", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Claws of Zelkur":
        case "Bow of Zelkur":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DreamPalace", "Zelkur", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Feathers of Zal":
        case "Scimitar of Zal":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DreamPalace", "Zal", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreampalaceMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
