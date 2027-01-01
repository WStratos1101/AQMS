// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/3LittleWolvesHousesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ThreeLittleWolvesHousesMerge = globalThis.ThreeLittleWolvesHousesMerge = class ThreeLittleWolvesHousesMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Building Material", "Foundation Material", "Decor Material", "Dragonrune Blueprint", "Mana Golem\u0027s Core", "Arcangrove Blueprint", "Falcontower Blueprint", "Citadel Caverns Blueprint", "Citadel Blueprint", "Seraphic Blueprint", "Hachiko Blueprint", "Clubhouse Blueprint "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("buyhouse", 1729, findIngredients, buyOnlyThis, buyMode);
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
        case "Building Material":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(6915);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("farm", "Treeant", "Wooden Planks", 5);
            Core.HuntMonster("bloodtusk", "Rhison", "Glue");
            Core.HuntMonster("crashsite", "ProtoSartorium", "Nails", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Foundation Material":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(6916);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("river", "Zardman Fisher", "River Stones", 5);
            Core.HuntMonster("dwarfprison", "Balboa", "Boulder", 3);
            Core.HuntMonster("dragonplane", "Earth Elemental", "Marble");
            Core.HuntMonster("gilead", "Fire Elemental", "Flames", 3);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Decor Material":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(6917);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("farm", "Scarecrow", "Fabric", 5);
            Core.HuntMonster("undergroundlabb", "Window", "Glass", 5);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("goose", "Can of Paint", "Paint", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dragonrune Blueprint":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.ElementalMasterREP();
          Core.BuyItem("dragonrune", 690, 48758);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Mana Golem\u0027s Core":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("elemental", "Mana Golem", "Mana Golem\u0027s Core", false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Arcangrove Blueprint":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.ArcangroveREP();
          Core.BuyItem("arcangrove", 214, 48759);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Falcontower Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("falconreach", "Dragon Drakath", "Falcontower Blueprint", false, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Citadel Caverns Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("citadel", "Belrot the Fiend", "Citadel Caverns Blueprint", false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Citadel Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.BuyItem("citadel", 44, 48761, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Seraphic Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.BuyItem("seraph", 1133, 48762, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hachiko Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.BuyItem("dragonkoiz", 95, 48763, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Clubhouse Blueprint":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("clubhouse", "Riddlelord\u0027s Golem", "Clubhouse Blueprint", false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThreeLittleWolvesHousesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
