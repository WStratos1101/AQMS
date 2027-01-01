// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/17thBirthdayCastlePartyMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/AqwBirthday/CastleParty.js");

var CastlePartyGifts = globalThis.CastlePartyGifts = class CastlePartyGifts {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CaPa() { return __singleton("CastleParty"); }
  set CaPa(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Castle Courtyard Pool", "Dark Descent Rune", "Dark Descent Sigil", "Darkness Rune", "Dominating Shadowbinder", "Flux Sigil", "Giftbox Ribbon", "Gilded Gem", "Gleaming Ore", "Golden Castle Pool", "Golden Euphoria Blade", "Iota of Eternity", "Mana Creation Orb", "Mana Orb", "Noble Ether Staff", "Royal Fortune Sword", "Royal Fortune Swords", "Shadowbound Magus Cloak", "Undying Essence"] || [])));
    Core.SetOptions();
    this.CaPa.Storyline();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("castleparty", 2627, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Castle Courtyard Pool":
        case "Gleaming Ore":
        case "Golden Castle Pool":
        case "Noble Ether Staff":
        case "Royal Fortune Sword":
        case "Royal Fortune Swords":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castleparty", "Treasure Chest", req.Name, quant, req.Temp);
          break;
        case "Dark Descent Rune":
        case "Dark Descent Sigil":
        case "Darkness Rune":
        case "Dominating Shadowbinder":
        case "Shadowbound Magus Cloak":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castleparty", "Nulgath\u0027s Gift", req.Name, quant, req.Temp);
          break;
        case "Flux Sigil":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castleparty", "Drakath\u0027s Gift", req.Name, quant, req.Temp);
          break;
        case "Giftbox Ribbon":
        case "Golden Euphoria Blade":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castleparty", "Lost Giftbox", req.Name, quant, req.Temp);
          break;
        case "Gilded Gem":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castleparty", "Noxus\u0027 Gift", req.Name, quant, req.Temp);
          break;
        case "Iota of Eternity":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castleparty", "Kathool\u0027s Gift", req.Name, quant, req.Temp);
          break;
        case "Mana Creation Orb":
        case "Mana Orb":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castleparty", "Legion Partycrasher", req.Name, quant, req.Temp);
          break;
        case "Undying Essence":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("castleparty", "Sally\u0027s Gift", req.Name, quant, req.Temp);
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
  const __inst = new CastlePartyGifts();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
