// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/NinthQueensTreasureMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var NinthQueensTreasureMerge = globalThis.NinthQueensTreasureMerge = class NinthQueensTreasureMerge {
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
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Meresankh\u0027s Forbidden Gem", "Scorpion Pontiff Headdress", "Scorpion Pontiff Hair", "Scorpion Priestess Veil", "Scorpion Priestess Locks", "Eye of Serket", "Saccara Lapis Sabres", "Saccara Lapis Sabre"] || [])));
    Core.AddDrop(["Meresankh\u0027s Forbidden Gem", "Scorpion Pontiff Headdress", "Scorpion Pontiff Hair", "Scorpion Priestess Veil", "Scorpion Priestess Locks", "Eye of Serket", "Saccara Lapis Sabres", "Saccara Lapis Sabre"]);
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("meresankhchambers", 2666, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Gold Voucher 100k":
          __self.Farm.Voucher(req.Name, quant);
          break;
        case "Scorpion Pontiff Headdress":
        case "Scorpion Pontiff Hair":
        case "Scorpion Priestess Veil":
        case "Scorpion Priestess Locks":
        case "Eye of Serket":
        case "Saccara Lapis Sabres":
        case "Saccara Lapis Sabre":
        case "Meresankh\u0027s Forbidden Gem":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          let questID = (Core.IsMember ? 10545 : 10544);
          Core.RegisterQuests(questID);
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("meresankhchambers", "Queen Meresankh", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NinthQueensTreasureMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
