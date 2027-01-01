// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/NovaOmiyageMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var NovaOmiyageMerge = globalThis.NovaOmiyageMerge = class NovaOmiyageMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get COA() { return __singleton("CoreOasis"); }
  set COA(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Suzaku\u0027s Stardust"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    let bossClass = null;
    this.COA.VermillionCliffs();
    this.Adv.StartBuyAllMerge("vermillioncliffs", 2735, findIngredients, buyOnlyThis, buyMode);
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
        case "Suzaku\u0027s Stardust":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(((!(!(Core.BossClass) || String(Core.BossClass).trim().length === 0) && System.Enum.TryParse(Core.BossClass, true, null)) ? bossClass : ClassType.Solo));
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10775 : 10773));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("vermillioncliffs", "Vermillion Phoenix", "Phoenix Drumstick", 18);
            Core.HuntMonster("vermillioncliffs", "Suzaku", "Suzaku\u0027s Beak");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NovaOmiyageMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
