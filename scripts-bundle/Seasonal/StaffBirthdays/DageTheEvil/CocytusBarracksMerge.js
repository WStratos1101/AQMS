// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/CocytusBarracksMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var CocytusBarracksMerge = globalThis.CocytusBarracksMerge = class CocytusBarracksMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CDB() { return __singleton("CoreDageBirthday"); }
  set CDB(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Coin For the Dead", "Legion Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CDB.CocytusBarracks();
    this.Adv.StartBuyAllMerge("cocytusbarracks", 2421, findIngredients, buyOnlyThis, buyMode);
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
        case "Coin For the Dead":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9633);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("cocytusbarracks", "Maleagant", "Aestiua Shard", false);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("cocytusbarracks", "Cerberus Pup", "Phlegethon Tag", 8, false);
            Core.HuntMonster("cocytusbarracks", "Mourner", "Lethe Wreath", 8, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CocytusBarracksMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
