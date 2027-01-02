// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CyseroMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/MergeShops/YulgarsBurgers.js");

var CyseroMergeShop = globalThis.CyseroMergeShop = class CyseroMergeShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Burgers() { return __singleton("YulgarsBurgers"); }
  set Burgers(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Barrel", "Basic Wooden Stake", "Black Knight\u0027s Nail", "Borgar", "Glass Bottle", "Glowing Sock", "New Home Weapon Display", "Real Rubber Ducky", "Staked Steak"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("battleontown", 668, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Black Knight\u0027s Nail":
          Core.HuntMonster("greenguardwest", "Black Knight", req.Name, req.Quantity, req.Temp);
          break;
        case "Borgar":
          __self.Burgers.BuyAllMerge(req.Name);
          break;
        case "Barrel":
          __self.Adv.BuyItem("artixpointe", 999, req.Name, req.Quantity);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Glass Bottle":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} Requires membership`);
            return;
          }
          __self.Adv.BuyItem("buyhouse", 1366, req.Name, req.Quantity);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "New Home Weapon Display":
          Core.KillMonster("cyserowed", "r1", "Down", "*", req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Staked Steak":
        case "Basic Wooden Stake":
          __self.Adv.BuyItem("darkoviaforest", 138, req.Name, req.Quantity);
          break;
        case "Real Rubber Ducky":
          if (!Core.IsMember) {
            Core.Logger(`${req.Name} Requires membership`);
            return;
          }
          Core.AddDrop(req.ID);
          Core.EnsureAccept(2776);
          Core.HuntMonster("river", "River Fishman", "Yellow Rubber Duck", 3);
          Core.HuntMonster("marsh", "Dark Witch", "Red Rubber Duck", 3);
          Core.HuntMonster("shallow", "Water Elemental", "Blue Rubber Duck", 3);
          Core.EnsureComplete(2776);
          Bot.Wait.ForPickup(req.ID);
          break;
        case "Glowing Sock":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(2777);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("greenguardwest", "Slime", "Slimy Lost Sock", 5, true, false);
            Core.HuntMonster("greenguardeast", "Wolf", "Furry Lost Sock", 2, true, false);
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
  const __inst = new CyseroMergeShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
