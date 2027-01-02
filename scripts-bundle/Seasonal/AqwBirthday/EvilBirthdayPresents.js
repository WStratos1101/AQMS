// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/EvilBirthdayPresents.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/AqwBirthday/Fortressparty.js");

var EvilBirthdayPresents = globalThis.EvilBirthdayPresents = class EvilBirthdayPresents {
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
  get FortressParty() { return __singleton("Fortressparty"); }
  set FortressParty(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Costume Supplies", "Doomed Memory", "Heraldic Deathknight Helm", "Shadow Celebrant Hair", "Shadow Celebrant Hair \u002B Mask", "Shadow Celebrant Locks"] || [])));
    Core.SetOptions();
    this.FortressParty.Storyline();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("fortressparty", 2779, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Costume Supplies":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("fortressparty", "Athon Cosplayer", req.Name, quant, req.Temp);
          break;
        case "Doomed Memory":
        case "Shadow Celebrant Hair":
        case "Shadow Celebrant Hair \u002B Mask":
        case "Shadow Celebrant Locks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("fortressparty", "Hopeful Shadow", req.Name, quant, req.Temp);
          break;
        case "Heraldic Deathknight Helm":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("fortressparty", "Photoghoulpher", req.Name, quant, req.Temp);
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
  const __inst = new EvilBirthdayPresents();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
