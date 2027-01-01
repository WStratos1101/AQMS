// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/AshfallCampMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AshfallCampMerge = globalThis.AshfallCampMerge = class AshfallCampMerge {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Iron Ore", "Iron Ingot", "Bile Stone", "Molten Lava", "Fabric", "Blue Dye", "Red Dye", "Dragon Scale", "Defender Badge", "Flame Claws", "Flame Heart", "Sulphur Ore", "Venom Sac", "Venom Fangs", "Crystal Eye", "Glass Horns", "Storm Heart", "Melted Glass", "Copper Wire"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("ashfallcamp", 1422, findIngredients, buyOnlyThis, buyMode);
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
        case "Fabric":
        case "Blue Dye":
        case "Red Dye":
        case "Green Dye":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5898);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ashfallcamp", "Lava Dragoblin", "Supply Chest", 8, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dragon Scales":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(5893);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(40375, quant))) {
            Core.HuntMonster("ashfallcamp", "Blackrawk", "Blackrawk Defeated", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Defender Badge":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ashfallcamp", "Blackrawk", req.Name, quant, false);
          break;
        case "Flame Claws":
        case "Flame Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ashfallcamp", "Smoldur", req.Name, quant, false);
          break;
        case "Sulphur Ore":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5899);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ashfallcamp", "Sulphur Dracolich", "Sulphur Crystal", 10, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Iron Ore":
        case "Bile Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          let i = 1;
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(5900);
            Core.HuntMonster("ashfallcamp", "Draconian Guard", "Iron Lump", 5, false);
            Core.HuntMonster("ashfallcamp", "Draconian Guard", "Bile Drops", 3, false);
            Core.EnsureComplete(5900, req.ID);
            Core.Logger(`Quest completed x${i++} times: [5900] "Ingots and Outguts"`);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Molten Lava":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5897);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(40352, quant))) {
            Core.HuntMonster("ashfallcamp", "Lava Rock", "Lava Glob", 5, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Venom Sac":
        case "Venom Fangs":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ashfallcamp", "Infernus", req.Name, quant, false);
          break;
        case "Crystal Eye":
        case "Glass Horns":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ashfallcamp", "Blackrawk", req.Name, quant, false);
          break;
        case "Storm Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("pride", "Valsarian", req.Name, quant, false);
          break;
        case "Melted Glass":
        case "Copper Wire":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("pride", "Cellar Guard", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AshfallCampMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
