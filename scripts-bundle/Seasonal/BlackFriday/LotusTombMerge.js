// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/LotusTombMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");

var LotusTombMerge = globalThis.LotusTombMerge = class LotusTombMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get SoD() { return __singleton("CoreShadowofDoom"); }
  set SoD(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Corrupted Hieroglyph"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SoD.LotusTomb();
    this.Adv.StartBuyAllMerge("lotustomb", 2492, findIngredients, buyOnlyThis, buyMode);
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
        case "Corrupted Hieroglyph":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(9921, ["lotustomb", __self.SoD.UMLotusTomb[4], ClassType.Solo], ["lotustomb", __self.SoD.UMLotusTomb[2], ClassType.Farm], ["lotustomb", __self.SoD.UMLotusTomb[3], ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LotusTombMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
