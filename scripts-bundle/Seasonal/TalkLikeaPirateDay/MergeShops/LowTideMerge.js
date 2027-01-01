// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/LowTideMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/LowTideStory.js");

var LowTideMerge = globalThis.LowTideMerge = class LowTideMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get LT() { return __singleton("LowTideStory"); }
  set LT(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Evidence Tag", "Dark Sea Corsair", "Dark Sea Corsair\u0027s Mask", "Dark Sea Corsair\u0027s Mask \u002B Locks", "Dark Sea Corsair\u0027s Hat", "Dark Sea Corsair\u0027s Hat \u002B Locks", "Dark Sea Corsair\u0027s Battle Mask", "Dark Sea Corsair\u0027s Battle Mask \u002B Locks", "Enchanted Corsair\u0027s Rapier", "Enchanted Corsair\u0027s Pistol "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.LT.Storyline();
    this.Adv.StartBuyAllMerge("lowtide", 2166, findIngredients, buyOnlyThis, buyMode);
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
        case "Evidence Tag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(8846);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("lowtide", "Exiled General Miel", "Gem Encrusted Medal", 3);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("lowtide", "Spectral Jellyfish", "Spindley Tentacles", 30);
            Core.HuntMonster("lowtide", "Ghostly Eel", "Eel Fangs", 30);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dark Sea Corsair":
        case "Dark Sea Corsair\u0027s Mask":
        case "Dark Sea Corsair\u0027s Mask \u002B Locks":
        case "Dark Sea Corsair\u0027s Hat":
        case "Dark Sea Corsair\u0027s Hat \u002B Locks":
        case "Dark Sea Corsair\u0027s Battle Mask":
        case "Dark Sea Corsair\u0027s Battle Mask \u002B Locks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("lowtide", "Exiled General Miel", req.Name, 1, false);
          break;
        case "Enchanted Corsair\u0027s Rapier":
        case "Enchanted Corsair\u0027s Pistol":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("lowtide", "Spectral Jellyfish", req.Name, 1, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowTideMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
