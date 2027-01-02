// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/PovoHeroicoMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var PovoHeroico = globalThis.PovoHeroico = class PovoHeroico {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Cabelo do Meio-Dia", "Corrente da Liberdade", "Corrente do Sol", "Correntes da Liberdade", "Correntes do Sol", "Corte do Meio-Dia", "Face do Meio-Dia", "Maxado de Ass\u00EDs", "Moeda Real do Sol", "Nascer do Sol", "Olhar do Meio-Dia", "Raios de Sol", "Raios F\u00FAlgidos", "Runa do Sol da Liberdade", "S\u00EDmbolo do Sol da Liberdade", "Sol da Liberdade"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("povoheroico", 2620, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Cabelo do Meio-Dia":
        case "Corrente da Liberdade":
        case "Corrente do Sol":
        case "Correntes da Liberdade":
        case "Correntes do Sol":
        case "Corte do Meio-Dia":
        case "Face do Meio-Dia":
        case "Maxado de Ass\u00EDs":
        case "Moeda Real do Sol":
        case "Nascer do Sol":
        case "Olhar do Meio-Dia":
        case "Raios de Sol":
        case "Raios F\u00FAlgidos":
        case "Runa do Sol da Liberdade":
        case "S\u00EDmbolo do Sol da Liberdade":
        case "Sol da Liberdade":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("povoheroico", "Sol Da Liberdade", req.Name, quant, req.Temp);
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
  const __inst = new PovoHeroico();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
