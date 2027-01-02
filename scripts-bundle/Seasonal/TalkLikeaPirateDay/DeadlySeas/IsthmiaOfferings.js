// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DeadlySeas/IsthmiaOfferings.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DeadlySeas/Isthmiacastle.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DeadlySeas/RedBettysBudget.js");

var IsthmiaOfferings = globalThis.IsthmiaOfferings = class IsthmiaOfferings {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get IsthmiaCastle() { return __singleton("Isthmiacastle"); }
  set IsthmiaCastle(_v) {}
  get RBB() { return __singleton("RedBettysBudget"); }
  set RBB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Imperial Isthmian Wand", "Imperial Isthmian Gauntlet", "Imperial Isthmian Gauntlets", "BeastBane Cutlass", "BeastBane Cutlasses", "BeastBane Seahook", "BeastBane Seahooks", "Isthmian Conch", "Pearlescent Cyprinus", "Royal Isthmian Axe", "Royal Isthmian Gauntlet", "Royal Isthmian Gauntlets", "Royal Isthmian Mace", "Royal Isthmian Wand"] || [])));
    Core.SetOptions();
    this.IsthmiaCastle.Storyline();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("isthmiacastle", 2773, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Imperial Isthmian Gauntlet":
        case "Imperial Isthmian Gauntlets":
        case "BeastBane Cutlass":
        case "BeastBane Cutlasses":
        case "BeastBane Seahook":
        case "BeastBane Seahooks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("isthmiacastle", "Reaper of the Sea", req.Name, quant, req.Temp);
          break;
        case "Isthmian Conch":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10880 : 10879));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("isthmiacastle", "Mersoul", "Mersoul Reaped", 6);
            Core.HuntMonster("isthmiacastle", "Reaper of the Sea", "Reaper\u0027s Toy Model", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Pearlescent Cyprinus":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("isthmiacastle", "Mersoul", req.Name, quant, req.Temp);
          break;
        case "Royal Isthmian Axe":
        case "Royal Isthmian Mace":
          __self.RBB.BuyAllMerge(req.Name);
          break;
        case "Royal Isthmian Gauntlet":
        case "Royal Isthmian Gauntlets":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deadlyseas", "Isthmian Leviathan", req.Name, quant, req.Temp);
          break;
        case "Royal Isthmian Wand":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("deadlyseas", "Isthmian Guard", req.Name, quant, req.Temp);
          break;
        case "Imperial Isthmian Wand":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("isthmiacastle", "Isthmian Guard", req.Name, quant, req.Temp);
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
  const __inst = new IsthmiaOfferings();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
