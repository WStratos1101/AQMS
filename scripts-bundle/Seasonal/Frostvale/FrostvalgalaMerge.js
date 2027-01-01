// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/FrostvalgalaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var FrostvalgalaMerge = globalThis.FrostvalgalaMerge = class FrostvalgalaMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Whistler Bullion", "Granville Knight", "Granville Helm", "Noble Blue Sash", "Silver Carteret Spear", "Silver Carteret Spear and Shield"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Frost.FrostvalGala();
    this.Adv.StartBuyAllMerge("frostvalgala", 2645, findIngredients, buyOnlyThis, buyMode);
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
        case "Whistler Bullion":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest((Core.IsMember ? 10525 : 10524), ["frostvalgala", "Unsung Queen", ClassType.Solo], ["frostvalgala", "Unsung Knight", ClassType.Farm], ["frostvalgala", "Unsung Beast", ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Granville Knight":
        case "Granville Helm":
        case "Noble Blue Sash":
        case "Silver Carteret Spear":
        case "Silver Carteret Spear and Shield":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("frostvalgala", "Unsung Queen", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrostvalgalaMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
