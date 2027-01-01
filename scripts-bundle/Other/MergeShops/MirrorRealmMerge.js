// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/MirrorRealmMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var MirrorRealmMerge = globalThis.MirrorRealmMerge = class MirrorRealmMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get LoC() { return __singleton("Core13LoC"); }
  set LoC(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Mirror Realm Token", "Undead Paladin Token", "Chaos Shifter", "Purification Orb"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("mirrorportal", 618, findIngredients, buyOnlyThis, buyMode);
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
        case "Mirror Realm Token":
          __self.LoC.Xiang();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("mirrorportal", 1, req.Name, quant, false);
          Core.CancelRegisteredQuests();
          break;
        case "Undead Paladin Token":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("OverWorld", "Undead Artix", req.Name, quant, false);
          break;
        case "Chaos Shifter":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("mountdoomskull", 776, req.Name);
          break;
        case "Purification Orb":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("Doomwood", "Undead Paladin", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MirrorRealmMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
