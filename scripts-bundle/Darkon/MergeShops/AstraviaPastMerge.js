// Transpiled by AQMS Roslyn AST Transpiler from Darkon/MergeShops/AstraviaPastMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var AstraviaPastMerge = globalThis.AstraviaPastMerge = class AstraviaPastMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get CoreAstravia() { return __singleton("CoreAstravia"); }
  set CoreAstravia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("astraviapast", 2126, findIngredients, buyOnlyThis, buyMode);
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
        case "Suki\u0027s Prestige":
          Core.Logger(`Farming ${req.Name} (${currentQuant}/${quant})`);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Darkon.SukisPrestiege(quant);
          }
          break;
        case "Prince Drago\u0027s Attire":
        case "Prince Drago\u0027s Hair":
        case "Prince Drago\u0027s Dark Attire":
          Core.HuntMonster("astraviapast", "Forsaken Husk", req.Name, false);
          break;
        case "Suki\u0027s Casual Armor":
        case "Suki\u0027s Ponytail":
          Core.HuntMonster("astraviapast", "Aurola", req.Name, false);
          break;
        case "Regulus\u0027 Hair":
          Core.HuntMonster("astraviapast", "Regulus", req.Name, false);
          break;
        case "Titania\u0027s Hair":
          Core.HuntMonster("astraviapast", "Titania", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AstraviaPastMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
