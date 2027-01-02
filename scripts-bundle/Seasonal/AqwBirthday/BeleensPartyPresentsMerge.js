// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/BeleensPartyPresentsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BeleensPartyPresentsMerge = globalThis.BeleensPartyPresentsMerge = class BeleensPartyPresentsMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Starry Bow", "DOOM Gift", "Scarbucks Gift Card "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("yulgar20")) {
      return;
    }
    this.Adv.StartBuyAllMerge("yulgar20", 2177, findIngredients, buyOnlyThis, buyMode);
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
        case "Starry Bow":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("spacepwny", "r3", "Right", "*", req.Name, quant, false);
          break;
        case "DOOM Gift":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("spacepwny", "Mr DED", req.Name, quant, false);
          break;
        case "Scarbucks Gift Card":
          Core.EquipClass(ClassType.Solo);
          Bot.Quests.UpdateQuest(8892);
          Core.KillMonster("mermaidsushi", "r7a", "Left", "*", req.Name, quant, false);
          break;
        case "Golden Anniversary Gift":
        case "Platinum Leaf":
        case "Ultimate Dragonlord Cape":
        case "Ultimate Dragonlord Wings":
          Core.EquipClass(ClassType.Solo);
          if ((req.Name === "Platinum Leaf")) {
            Core.RegisterQuests(8925);
          }
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("yulgarparty", "Treasure Pile", "Twilly\u0027s Treasure Defeated");
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeleensPartyPresentsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
