// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/GemsofLoveMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var GemsofLoveMerge = globalThis.GemsofLoveMerge = class GemsofLoveMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["White Oval", "White Box", "Oval Setting", "Sparkles", "Blush Brilliant", "Blush Box", "Brilliant Setting", "Pink Pear", "Pink Box", "Pear Setting", "Half Rose", "Rose Box", "Half Rose Setting", "Cerise Trillian", "Cerise Box", "Trillian Setting", "Ruby Heart", "Ruby Box", "Heart Setting"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("love", 1835, findIngredients, buyOnlyThis, buyMode);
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
        case "White Oval":
        case "Blush Brilliant":
        case "Pink Pear":
        case "Half Rose":
        case "Cerise Trillian":
        case "Ruby Heart":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7375);
            Core.HuntMonster("greed", "Goregold", "Stolen Gem Found", false);
            Core.EnsureComplete(7375, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "White Box":
        case "Oval Setting":
        case "Sparkles":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7369);
            Core.HuntMonster("pastelia", "Cutie Makai", "White Box Found", false);
            Core.EnsureComplete(7369, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Blush Box":
        case "Brilliant Setting":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7370);
            Core.HuntMonster("dwarfhold", "Gemrald", "Blush Box Found", false);
            Core.EnsureComplete(7370, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Pink Box":
        case "Pear Setting":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7371);
            Core.HuntMonster("earthstorm", "Amethite", "Pink Box Found", false);
            Core.EnsureComplete(7371, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Rose Box":
        case "Half Rose Setting":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7372);
            Core.HuntMonster("stalagbite", "Stalagbite", "Rose Box Found", false);
            Core.EnsureComplete(7372, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Cerise Box":
        case "Trillian Setting":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7373);
            Core.HuntMonster("castleofglass", "Chihuly", "Cerise Box Found", false);
            Core.EnsureComplete(7373, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Ruby Box":
        case "Heart Setting":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7374);
            Core.HuntMonster("beleensdream", "Heart Elemental", "Ruby Box Found", false);
            Core.EnsureComplete(7374, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GemsofLoveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
