// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/NovaGenesisHangarMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var NovaGenesisHangarMerge = globalThis.NovaGenesisHangarMerge = class NovaGenesisHangarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get COasis() { return __singleton("CoreOasis"); }
  set COasis(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["EP Cell", "Runehawk Nova Genesis Visor", "Wolfblade Nova Genesis Helm", "Mystraven Nova Genesis Visor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.COasis.CarcossaCabins();
    this.Adv.StartBuyAllMerge("carcossacabins", 2732, findIngredients, buyOnlyThis, buyMode);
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
        case "EP Cell":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop("Wolfblade Nova Genesis Helm", "Mystraven Nova Genesis Visor", "Runehawk Nova Genesis Visor");
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10761 : 10760));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("carcossacabins", "Clementine", "Clementine\u0027s Blood Sample");
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("carcossacabins", "Evolved Lifeform", "Lifeform\u0027s Fingers", 9);
            Core.HuntMonster("carcossacabins", "Doom Leech", "Leech\u0027s Ganglion", 9);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Wolfblade Nova Genesis Helm":
        case "Mystraven Nova Genesis Visor":
        case "Runehawk Nova Genesis Visor":
        case "Mystraven Nova Genesis Hood":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Wolfblade Nova Genesis Helm", "Mystraven Nova Genesis Visor", "Runehawk Nova Genesis Visor");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("carcossacabins", "Clementine", req.Name, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NovaGenesisHangarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
