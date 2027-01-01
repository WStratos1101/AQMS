// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CarcossanArmory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");
if (typeof Include === "function") Include("Story/SunSetSaga/CoreSunSet.js");

var CarcossanArmory = globalThis.CarcossanArmory = class CarcossanArmory {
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
  get CSS() { return __singleton("CoreSunSet"); }
  set CSS(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Aegis of Order", "Aegis of Order Veil", "Culla\u0027s Joyful Touch", "Culled Elation", "Doomed Victory", "Lilies of Destiny Rapier", "Seized Destiny", "Sentinel of Order\u0027s Dream", "Sentinel of Order\u0027s Phantasm"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CSS.TempleofDoom();
    this.Adv.StartBuyAllMerge("templeofdoom", 2760, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Aegis of Order":
        case "Aegis of Order Veil":
        case "Seized Destiny":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("templeofdoom", "Aegis of Order", req.Name, quant, req.Temp);
          break;
        case "Culla\u0027s Joyful Touch":
        case "Culled Elation":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("templeofdoom", "Doom Leech", req.Name, quant, req.Temp);
          break;
        case "Doomed Victory":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10847 : 10846));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("templeofdoom", "Sentinel of Order", "Sentinel Shard", 1);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("templeofdoom", "Aegis of Order", "Aegis Shard", 6);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Lilies of Destiny Rapier":
        case "Sentinel of Order\u0027s Dream":
        case "Sentinel of Order\u0027s Phantasm":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("templeofdoom", "Sentinel of Order", req.Name, quant, req.Temp);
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
  const __inst = new CarcossanArmory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
