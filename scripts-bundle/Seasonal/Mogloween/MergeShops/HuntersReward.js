// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/HuntersReward.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var HuntersReward = globalThis.HuntersReward = class HuntersReward {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Darkovian Nobility Hair", "Darkovian Nobility Locks", "Darkovian Pup Hair", "Darkovian Pup Locks", "Silver Stake"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreMogloween.BirgittaMogloween();
    this.CoreMogloween.ShadowSlayerWar();
    this.Adv.StartBuyAllMerge("shadowslayerwar", 2781, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Darkovian Nobility Hair":
        case "Darkovian Nobility Locks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("shadowslayerwar", "Enthralled Hunter", req.Name, quant, req.Temp);
          break;
        case "Darkovian Pup Hair":
        case "Darkovian Pup Locks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("shadowslayerwar", "Darkovia Hunter", req.Name, quant, req.Temp);
          break;
        case "Silver Stake":
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(10908, 10909);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("shadowslayerwar", "r11", "Left", "*");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HuntersReward();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
