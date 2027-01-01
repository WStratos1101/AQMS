// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/VictorsRewardMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VictorsRewardMerge = globalThis.VictorsRewardMerge = class VictorsRewardMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Silver Victory Laurel", "Gold Victory Laurel", "Platinum Victory Laurel"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("coliseum", 2594, findIngredients, buyOnlyThis, buyMode);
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
        case "Silver Victory Laurel":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          let svlQuests = [];
          if ((Core.IsMember && Bot.Quests.IsAvailable(10304))) {
            (svlQuests.push(10304));
          } else {
            if (Bot.Quests.IsAvailable(10303)) {
              (svlQuests.push(10303));
            }
          }
          if ((svlQuests.length > 0)) {
            Core.RegisterQuests(Array.from(svlQuests || []));
            for (let i = 0; (i < svlQuests.length); i++) {
              Core.HuntMonster("coliseum", "Devoted Cultist", "Level 25 Boss Defeated", false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          }
          Core.HuntMonster("coliseum", "Devoted Cultist", req.Name, quant, false, false);
          break;
        case "Gold Victory Laurel":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          let gvlQuests = [];
          if ((Core.IsMember && Bot.Quests.IsAvailable(10306))) {
            (gvlQuests.push(10306));
          } else {
            if (Bot.Quests.IsAvailable(10305)) {
              (gvlQuests.push(10305));
            }
          }
          if ((gvlQuests.length > 0)) {
            Core.RegisterQuests(Array.from(gvlQuests || []));
            for (let i = 0; (i < gvlQuests.length); i++) {
              Core.HuntMonster("coliseum", "Incubus", "Level 50 Boss Defeated", false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          }
          Core.HuntMonster("coliseum", "Incubus", req.Name, quant, false, false);
          break;
        case "Platinum Victory Laurel":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          let pvlQuests = [];
          if ((Core.IsMember && Bot.Quests.IsAvailable(10308))) {
            (pvlQuests.push(10308));
          } else {
            if (Bot.Quests.IsAvailable(10307)) {
              (pvlQuests.push(10307));
            }
          }
          if ((pvlQuests.length > 0)) {
            Core.RegisterQuests(Array.from(pvlQuests || []));
            Core.EquipClass(ClassType.Solo);
            for (let i = 0; (i < pvlQuests.length); i++) {
              Core.HuntMonster("coliseum", "The HeartBreaker", "Level 75 Boss Defeated", false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          }
          Core.HuntMonster("coliseum", "The HeartBreaker", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VictorsRewardMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
