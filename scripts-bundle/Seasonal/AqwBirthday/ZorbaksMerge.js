// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/ZorbaksMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ZorbaksMerge = globalThis.ZorbaksMerge = class ZorbaksMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Copper Scale", "Gold Scale", "Platinum Scale", "Onyx Scale", "Hero Plushie", "Chaorrupted Button", "Cursed Pinata Candy", "Tinfoil Wrapper", "Knight Armor", "Knight Armet", "Knight Sallet", "Knight Great Helm", "Knight Cloak", "Knight Mace", "Knight Spear", "Knight Zweihander"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("birthday")) {
      return;
    }
    this.Adv.StartBuyAllMerge("battleon", 1640, findIngredients, buyOnlyThis, buyMode);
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
        case "Copper Scale":
        case "Gold Scale":
        case "Platinum Scale":
        case "Onyx Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(6554);
            Core.HuntMonster("birthday", "Birthday Cake", "Top Cherry");
            Core.HuntMonster("birthday", "Birthday Cake", "Copper Knife");
            Core.HuntMonster("birthday", "Birthday Cake", "Platinum Fork");
            Core.HuntMonster("birthday", "Birthday Cake", "Gold Spoon");
            Core.EnsureComplete(6554, req.ID);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Hero Plushie":
        case "Chaorrupted Button":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("birthday", "Birthday Cake", req.Name, quant, false);
          break;
        case "Cursed Pinata Candy":
        case "Tinfoil Wrapper":
        case "Knight Armet":
        case "Knight Armor":
        case "Knight Sallet":
        case "Knight Cloak":
        case "Knight Mace":
        case "Knight Spear":
        case "Knight Zweihander":
        case "Knight Great Helm":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("birthday", "Twilly Pinata", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ZorbaksMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
