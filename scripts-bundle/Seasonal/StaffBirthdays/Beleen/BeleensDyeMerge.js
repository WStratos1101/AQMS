// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Beleen/BeleensDyeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HerosHeartDay/SwaggysChateau.js");
if (typeof Include === "function") Include("Other/MergeShops/CyseroMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ArtixWeddingMerge.js");

var BeleensDyeMerge = globalThis.BeleensDyeMerge = class BeleensDyeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CyseroMerge() { return __singleton("CyseroMergeShop"); }
  set CyseroMerge(_v) {}
  get ArtixWeddingMerge() { return __singleton("ArtixWeddingMerge"); }
  set ArtixWeddingMerge(_v) {}
  get SwaggysChateau() { return __singleton("SwaggysChateau"); }
  set SwaggysChateau(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Astral Entity", "Pink Potion", "Mr. Cuddles Pet", "Mr. Cuddles on your Head", "Fists of Fire", "Like a Battlemoglin", "Green Sockatana", "Chainsaw Katana", "Unarmed", "Kitty SkyFighter", "BaconCat Force Face", "Ebil Ninja", "Ebil Ninja Hood"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SwaggysChateau.CompleteStory();
    this.Adv.StartBuyAllMerge("chateau", 1550, findIngredients, buyOnlyThis, buyMode);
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
        case "Astral Entity":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("Ledgermayne", "Ledgermayne", req.Name, false);
          break;
        case "Pink Potion":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("chateau", "Pinky", req.Name, quant, false);
          break;
        case "Mr. Cuddles Pet":
        case "Mr. Cuddles on your Head":
          Core.HuntMonster("lovelockdown", "Ultra Cuddles", req.Name, false);
          break;
        case "Fists of Fire":
          Core.HuntMonster("xancave", "Shurpu Ring Guardian", req.Name, false);
          break;
        case "Like a Battlemoglin":
          __self.Adv.BuyItem("ariapet", 12, req.Name);
          break;
        case "Green Sockatana":
          __self.CyseroMerge.BuyAllMerge(req.Name);
          break;
        case "Chainsaw Katana":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("darkoviahorde", "Zombie Dragon", req.Name, quant, false);
          break;
        case "Unarmed":
          __self.Adv.BuyItem(Bot.Map.Name(), 1536, req.Name);
          break;
        case "BaconCat Force Face":
        case "Kitty SkyFighter":
          __self.Adv.BuyItem("baconcatlair", 1260, req.Name);
          break;
        case "Ebil Ninja":
        case "Ebil Ninja Hood":
          __self.ArtixWeddingMerge.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeleensDyeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
