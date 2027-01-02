// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BocklinGroveMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");

var BocklinGroveMerge = globalThis.BocklinGroveMerge = class BocklinGroveMerge {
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
  get Lyn() { return __singleton("CoreLynaria"); }
  set Lyn(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Enthralling Gem Shard", "Victorious\u0027 Golden Scale", "Vaughn Crest", "Golden Anjou Helm", "Vaughn\u0027s Crimson Sash", "Sheathed Aquitaine"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Lyn.BocklinGrove();
    this.Adv.StartBuyAllMerge("bocklingrove", 2576, findIngredients, buyOnlyThis, buyMode);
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
        case "Enthralling Gem Shard":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept((Core.IsMember ? 10242 : 10240));
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bocklingrove", "Undead Garde", "Undead\u0027s Flag", 9);
            Core.HuntMonster("bocklingrove", "Garde Wraith", "Wraith\u0027s Scream", 6);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bocklingrove", "Elder Necromancer", "Necromancer\u0027s Coin", 1);
            Core.EnsureComplete((Core.IsMember ? 10242 : 10240));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Victorious\u0027 Golden Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("darkplane", "Victorious", req.Name, quant, req.Temp, false);
          break;
        case "Vaughn Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("bocklingrove", "Garde Wraith", req.Name, quant, req.Temp, false);
          break;
        case "Golden Anjou Helm":
        case "Vaughn\u0027s Crimson Sash":
        case "Sheathed Aquitaine":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("bocklingrove", "Elder Necromancer", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinGroveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
