// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FortLumaForgeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/CarcossaCanteenMerge.js");

var FortLumaForgeMerge = globalThis.FortLumaForgeMerge = class FortLumaForgeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get CCM() { return __singleton("CarcossaCanteenMerge"); }
  set CCM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Yew Ember", "Yellow Flame of Citrinitas", "Luma Torch of Clarity", "Silver Celeritas Statue", "Geopetal Repair Glue"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.FortLuma();
    this.Adv.StartBuyAllMerge("fortluma", 2684, findIngredients, buyOnlyThis, buyMode);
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
        case "Silver Celeritas Statue":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonsterMapID("fortluma", 6, req.Name, req.Quantity, req.Temp);
          Core.CancelRegisteredQuests();
          break;
        case "Luma Torch of Clarity":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonsterMapID("fortluma", 5, req.Name, req.Quantity, req.Temp);
          break;
        case "Yellow Flame of Citrinitas":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10620 : 10619));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fortluma", "Flame of Citrinitas", "Citrinitas Flicker");
            Core.HuntMonster("fortluma", "Luma Dragon Twins", "Draconic Contrasoul");
            Core.HuntMonsterMapID("fortluma", 10, "King\u0027s Yellow");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Geopetal Repair Glue":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("fortluma", "Luma Lifeform", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Yew Ember":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("warwickforest", "Rubedo Elemental", req.Name, quant, false);
          break;
        case "Blade of Albedo":
          __self.CCM.BuyAllMerge(req.Name);
          break;
        case "Aiwass Diamond":
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests((Core.IsMember ? 10387 : 10385));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Sal Alembroth");
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Milk of Sulfur");
            Core.HuntMonster("sanctuaryaiwass", "Anima Animus Aiwass", "Aeon Dream");
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FortLumaForgeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
