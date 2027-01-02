// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/LegionTournamentRewardsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LegionTournamentRewardsMerge = globalThis.LegionTournamentRewardsMerge = class LegionTournamentRewardsMerge {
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
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Dage() { return __singleton("CoreDageBirthday"); }
  set Dage(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["WarForge Coal", "Dark Ostrakon", "Legion Token", "Proioxis Pursuit Cloak"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Dage.LegionTournament();
    this.Adv.StartBuyAllMerge("legiontournament", 2685, findIngredients, buyOnlyThis, buyMode);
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
        case "Dark Ostrakon":
        case "Proioxis Pursuit Cloak":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("legiontournament", "Dark Ostrakon", req.Name, quant, req.Temp, false);
          break;
        case "WarForge Coal":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest((Core.IsMember ? 10636 : 10635), ["legiontournament", "Legion Ritualist", ClassType.Solo], ["legiontournament", "The WarForge", ClassType.Solo], ["legiontournament", "Deathwing", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionTournamentRewardsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
