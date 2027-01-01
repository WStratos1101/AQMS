// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/BloodIslesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/BloodIslesStory.js");

var BloodIslesMerge = globalThis.BloodIslesMerge = class BloodIslesMerge {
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
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BI() { return __singleton("BloodIsles"); }
  set BI(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Blood Isle Booty", "Amira 2.0 Gear", "Fancy Golden Scissors", "Dual Fancy Golden Scissors"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.BI.DoStory();
    Core.EquipClass(ClassType.Solo);
    this.Adv.StartBuyAllMerge("bloodisles", 2484, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let UseableMonsters = ["Blood Moon Pirate", "Drowned Werewolf", "Vampiric Lamprey", "Drowned Vampire", "Blood Veil Pirate", "Drowned Horde", "Bloodthirsty Bonnie", "Sea King Kurok", "Merpyre", "Feral Flintfang"];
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
        case "Blood Isle Booty":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9886);
            Core.HuntMonster("bloodisles", UseableMonsters[6], "Blood Captain Cap");
            Core.HuntMonster("bloodisles", UseableMonsters[7], "Kurok\u0027s Moon Ring");
            Core.HuntMonster("bloodisles", UseableMonsters[8], "Merpyre Scale");
            Core.EnsureComplete(9886);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Amira 2.0 Gear":
          if (!Core.IsMember) {
            Core.Logger("Members only map");
            return;
          }
          Core.HuntMonster("amira", "Amira 2.0", req.Name, quant, req.Temp);
          break;
        case "Fancy Golden Scissors":
          Core.HuntMonster("bloodisles", UseableMonsters[8], req.Name, quant, req.Temp);
          break;
        case "Dual Fancy Golden Scissors":
          Core.HuntMonster("bloodisles", UseableMonsters[8], req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodIslesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
