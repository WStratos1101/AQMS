// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/CapellasWardrobeShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var CapellasWardrobeShop = globalThis.CapellasWardrobeShop = class CapellasWardrobeShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Amalthea Moonstone", "Hyonix\u0027s Azure Wave", "Hyonix\u0027s Horns", "Hyonix\u0027s Lacia Sacra", "Hyonix\u0027s Veil", "Stille Weiss Axe", "Stille Weiss Blade", "Stille Weiss Rapier"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("capellapeak")) {
      Core.Logger("Map is not in season", true);
      return;
    }
    this.Frost.CapellaPeak();
    this.Adv.StartBuyAllMerge("capellapeak", 2825, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Amalthea Moonstone":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10997 : 10996));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("capellapeak", "r10", "Bottom", "*", "Black Ice Spine", 5);
            Core.KillMonster("capellapeak", "r10", "Bottom", "*", "Auriga\u0027s Lance", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Hyonix\u0027s Azure Wave":
        case "Hyonix\u0027s Horns":
        case "Hyonix\u0027s Lacia Sacra":
        case "Hyonix\u0027s Veil":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("capellapeak", "r10", "Bottom", "*", req.Name, quant, req.Temp);
          break;
        case "Stille Weiss Axe":
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && Core.CheckInventory(req.ID))) {
            Core.KillMonster("capellapeak", "r9", "Bottom", "*", false);
          }
          break;
        case "Stille Weiss Blade":
        case "Stille Weiss Rapier":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("capellapeak", "Dragonlord", req.Name, quant, req.Temp);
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
  const __inst = new CapellasWardrobeShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
