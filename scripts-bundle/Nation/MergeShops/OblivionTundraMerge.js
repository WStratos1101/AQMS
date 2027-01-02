// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/OblivionTundraMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/MergeShops/FiendishLoreMasterMerge.js");
if (typeof Include === "function") Include("Story/Nation/OblivionTundra.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/Nation/Tercessuinotlim.js");

var OblivionTundraMergeShop = globalThis.OblivionTundraMergeShop = class OblivionTundraMergeShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get FLM() { return __singleton("FiendishLoreMasterMerge"); }
  set FLM(_v) {}
  get OT() { return __singleton("OblivionTundra"); }
  set OT(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Unidentified 13", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Null Contract", "Withered Archfiend\u0027s Essence", "ArchFiend Healer Staff", "ArchFiend Healer Hood", "ArchFiend Healer", "ArchFiend Rogue Knives", "ArchFiend Rogue Knife", "ArchFiend Rogue Backwards Knives", "ArchFiend Rogue Backwards Knife", "ArchFiend Rogue", "ArchFiend Mage Book \u002B Wand", "ArchFiend Mage\u0027s Tome", "ArchFiend Mage\u0027s Wand", "ArchFiend Mage Hood", "ArchFiend Mage Hat", "ArchFiend Mage", "Dual ArchFiend Warrior Champion Swords", "ArchFiend Warrior Champion Sword", "Dual ArchFiend Warrior Swords", "ArchFiend Warrior Sword", "ArchFiend Warrior", "ArchFiend Warrior Helm", "ArchFiend Warrior Armet"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.OT.Storyline();
    this.Adv.StartBuyAllMerge("obliviontundra", 2477, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let UseableMonsters = ["Empty Creature", "Hushed", "Withered Archfiend", "Oblivion Magus ", "Ettin Fiend", "Archfiend Oblivion", "Infinity Pool"];
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        case "ArchFiend Healer":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Healer Hood":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Healer Staff":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Mage":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Mage Book \u002B Wand":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Mage Hat":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Mage Hood":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Rogue":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Rogue Backwards Knife":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Rogue Backwards Knives":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Rogue Knife":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Rogue Knives":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Warrior":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Warrior Armet":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Warrior Champion Sword":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Warrior Helm":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "Dual ArchFiend Warrior Champion Swords":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "Dual ArchFiend Warrior Swords":
        case "ArchFiend Warrior Sword":
          __self.FLM.BuyAllMerge(req.Name);
          break;
        case "ArchFiend Mage\u0027s Tome":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("enemyforest", "Evil Elemental", req.Name, quant, req.Temp, false);
          break;
        case "ArchFiend Mage\u0027s Wand":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("enemyforest", "Evil Elemental", req.Name, quant, req.Temp, false);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Null Contract":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10046);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("obliviontundra", UseableMonsters[1], "Fiend Shard Dust", 6, false);
            Core.HuntMonster("obliviontundra", UseableMonsters[4], "Rotten Branch", 6, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("obliviontundra", UseableMonsters[5], "Oblivion Ring", 1, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Withered Archfiend\u0027s Essence":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("obliviontundra", UseableMonsters[2], req.Name, quant, req.Temp, false);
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
  const __inst = new OblivionTundraMergeShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
