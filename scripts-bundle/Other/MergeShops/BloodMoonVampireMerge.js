// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BloodMoonVampireMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/BloodMoon.js");

var BloodMoonVampireMergeTemp = globalThis.BloodMoonVampireMergeTemp = class BloodMoonVampireMergeTemp {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get BloodMoonQuests() { return __singleton("BloodMoon"); }
  set BloodMoonQuests(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.BloodMoonQuests.BloodMoonSaga();
    this.Adv.StartBuyAllMerge("bloodwarvamp", 1489, findIngredients, buyOnlyThis, buyMode);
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
        case "Sapphires":
          Core.RegisterQuests(6070, 6071, 6073);
          Core.Logger(`Farming ${req.Name} (${currentQuant}/${quant})`);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("bloodwarlycan", "Blood Guardian", "Vampire Medal", 5);
            Core.HuntMonster("bloodwarlycan", "Blood Guardian", "Mega Vampire Medal", 3);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Rubies":
          Core.RegisterQuests(6068, 6069, 6072);
          Core.Logger(`Farming ${req.Name} (${currentQuant}/${quant})`);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("bloodwarvamp", "Lunar Blazebinder", "Lycan Medal", 5);
            Core.HuntMonster("bloodwarvamp", "Lunar Blazebinder", "Mega Lycan Medal", 3);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodMoonVampireMergeTemp();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
