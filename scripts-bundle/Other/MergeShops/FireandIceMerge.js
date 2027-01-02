// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FireandIceMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");

var FireandIceMerge = globalThis.FireandIceMerge = class FireandIceMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get DFO() { return __singleton("DragonFableOrigins"); }
  set DFO(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DFO.DragonFableOriginsAll();
    this.Adv.StartBuyAllMerge("drakonnan", 1596, findIngredients, buyOnlyThis, buyMode);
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
        case "Fire and Ice Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(6326);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("drakonnan", "Fire Dragon", "Dragon Scale");
            Core.HuntMonster("drakonnan", "Living Fire", "Ember of a Living Flame");
            Core.HuntMonster("drakonnan", "Fire Elemental", "Fire Elemental\u0027s Gauntlet");
            Core.HuntMonster("drakonnan", "Living Lava", "Lava Rock");
          }
          Core.CancelRegisteredQuests();
          break;
        case "Ice Katana":
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(6319);
          Core.HuntMonster("drakonnan", "Living Fire", "Inferno Heart");
          Core.EnsureComplete(6319);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FireandIceMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
