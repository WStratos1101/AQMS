// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/HakuVillageMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var HakuVillageMerge = globalThis.HakuVillageMerge = class HakuVillageMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Tengu Feather", "Mikoto\u0027s Puppet String", "Yokai Realm Moss"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DOY.HakuVillage();
    this.Adv.StartBuyAllMerge("hakuvillage", 2414, findIngredients, buyOnlyThis, buyMode);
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
        case "Tengu Feather":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9600);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("hakuvillage", "r3", "Left", "*", "Enchanted Chime", 8, false);
            Core.KillMonster("hakuvillage", "r4", "Left", "*", "Pale Scale", 8, false);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("hakuvillage", "r5", "Left", "*", "Wind Blade", false);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Mikoto\u0027s Puppet String":
          __self.DOY.YokaiRealm();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9690);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("yokairealm", "Mikoto Kukol\u0027nyy", "Mikoto\u0027s Red String", 3, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Yokai Realm Moss":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("yokairealm", "Snake Shikigami", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HakuVillageMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
