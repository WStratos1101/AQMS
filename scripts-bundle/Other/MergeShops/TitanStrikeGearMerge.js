// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TitanStrikeGearMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/TitanAttack.js");
if (typeof Include === "function") Include("CoreStory.js");

var TitanStrikeGearMerge = globalThis.TitanStrikeGearMerge = class TitanStrikeGearMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get TAS() { return __singleton("TitanAttackStory"); }
  set TAS(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Destroyer Essence", "Titanic Destroyer Blade", "Titanic Destroyer Morph", "Titanic Tincture", "Heroic Titan\u0027s Greatsword", "Titan Paladin", "Vindicator Titan XL", "Vindicator Titan\u0027s Axes", "Titan Paladin\u0027s Blades", "Titan Drakath\u0027s Blade", "Titan Paladin\u0027s Helm", "Vindicator Titan\u0027s Helm", "Titan Drakath\u0027s Morph", "Titan Paladin\u0027s Cloak", "Vindicator Titan\u0027s Cloak", "Chaorrupted AntiTitan Corps", "Titan Hunter"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.TAS.DoAll();
    this.Adv.StartBuyAllMerge("titanstrike", 2154, findIngredients, buyOnlyThis, buyMode);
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
        case "Destroyer Essence":
        case "Titanic Destroyer Blade":
        case "Titanic Destroyer Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanstrike", "Titanic Destroyer", req.Name, quant, false);
          break;
        case "Titanic Tincture":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titandrakath", "Titan Drakath", req.Name, quant, false);
          break;
        case "Heroic Titan\u0027s Greatsword":
          if (Core.isCompletedBefore(8776)) {
            Core.Logger(`${req.Name} is obtained from a One-Time only quest that you have already completed. Please check your BuyBack`, true, true);
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.EnsureAccept(8776);
          Core.HuntMonster("titanstrike", "Titanic Paladin", "Paladin Punished");
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanstrike", "Titanic Doomknight", "Doomknight Decimated");
          Core.HuntMonster("titanstrike", "Titanic Destroyer", "Destroyer Destroyed");
          Core.EnsureComplete(8776);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Titan Paladin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 100, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 40, false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Vindicator Titan XL":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 100, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 40, false);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Vindicator Titan", false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Vindicator Titan\u0027s Axes":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 50, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 20, false);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Vindicator Titan\u0027s Axe", false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Titan Paladin\u0027s Blades":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 50, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 20, false);
          Core.HuntMonster("titanattack", "Titanic Paladin", "Titan Paladin\u0027s Blade", false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Titan Drakath\u0027s Blade":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titandrakath", "Titan Drakath", req.Name, quant, false);
          break;
        case "Titan Paladin\u0027s Helm":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 25, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 10, false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Vindicator Titan\u0027s Helm":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 25, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 10, false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Titan Drakath\u0027s Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titandrakath", "Titan Drakath", req.Name, false);
          break;
        case "Titan Paladin\u0027s Cloak":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 25, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 10, false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Vindicator Titan\u0027s Cloak":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "Chaorrupted Bandit", "AntiTitan Supplies", 25, false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("titanattack", "Titanic Vindicator", "Titanic Fluid", 10, false);
          __self.Adv.BuyItem("titanattack", 2149, req.Name);
          break;
        case "Chaorrupted AntiTitan Corps":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("titanattack", "AntiTitan Corps", req.Name, quant, false);
          break;
        case "Titan Hunter":
          __self.Adv.BuyItem("artistalley", 729, req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TitanStrikeGearMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
