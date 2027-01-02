// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/HarvestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var HarvestMerge = globalThis.HarvestMerge = class HarvestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Goredon\u0027s Zard Sauce", "Harvest Golem Parfait", "Ultra Turdrakogiblet", "Wretched Rider Meat", "Overgourd Seed", "Autumnal Civilian", "Maple Leaf", "Burnt Feather", "Autumnal Civilian Hair", "Autumnal Locks", "Scarbucks Pumpkin Spice Latte", "Scarbucks Pumpkin Pie", "Iron Ore", "TurKing Claw", "Guncraft Shadowslayer Big Iron", "Guncraft Shadowslayer Big Irons "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("feast", 2181, findIngredients, buyOnlyThis, buyMode);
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
        case "Goredon\u0027s Zard Sauce":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("feastboss", "Goredon Rampage", req.Name, quant, false);
          break;
        case "Harvest Golem Parfait":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("feastwarevil", "Harvest Golem", req.Name, quant, false);
          break;
        case "Ultra Turdrakogiblet":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("killerkitchen", "Ultra Turdrakolich", req.Name, quant, false);
          break;
        case "Wretched Rider Meat":
          __self.HarvestDay.FoulFarm();
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dullahan", "Wretched Rider", req.Name, quant, false);
          break;
        case "Overgourd Seed":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("fearfeast", "OverGourd", req.Name, quant, false);
          break;
        case "Autumnal Civilian Hair":
        case "Autumnal Locks":
        case "Scarbucks Pumpkin Spice Latte":
        case "Maple Leaf":
        case "Burnt Feather":
        case "Scarbucks Pumpkin Pie":
        case "Autumnal Civilian":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("birdswithharms", "Rawrgobble", req.Name, quant, false, false);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Iron Ore":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("birdswithharms", "TurKing", false);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "TurKing Claw":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("birdswithharms", "r10", "Left", "TurKing", false);
          }
          Bot.Wait.ForPickup(req.ID);
          break;
        case "Guncraft Shadowslayer Big Irons":
        case "Guncraft Shadowslayer Big Iron":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ebilmech", "Ebil Mech Dragon", req.Name, false, false);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarvestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
