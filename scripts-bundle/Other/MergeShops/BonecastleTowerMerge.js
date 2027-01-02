// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BonecastleTowerMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var BonecastleTowerMerge = globalThis.BonecastleTowerMerge = class BonecastleTowerMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["DeathKnight Lord Gauntlets", "DeathKnight Lord Greaves", "DeathKnight Lord Chest Plate", "DeathKnight Lord Hauberk", "DeathKnight Lord Boots", "Bonecastle Amulet", "Silver DeathKnight Lord Gauntlets", "Silver DeathKnight Lord Greaves", "Silver DeathKnight Lord Chest Plate", "Silver DeathKnight Lord Hauberk", "Silver DeathKnight Lord Boots", "SilverSkull Amulet", "Golden DeathKnight Lord Gauntlets", "Golden DeathKnight Lord Greaves", "Golden DeathKnight Lord Chest Plate", "Golden DeathKnight Lord Hauberk", "Golden DeathKnight Lord Boots", "GoldSkull Amulet", "Shadow Skull"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.TOD.BoneTowerAll();
    this.Adv.StartBuyAllMerge("towersilver", 1243, findIngredients, buyOnlyThis, buyMode);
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
        case "Bonecastle Amulet":
        case "Shadow Skull":
          Core.FarmingLogger(req.Name, quant);
          if (!Core.CheckInventory("Silver DeathKnight Lord")) {
            __self.BuyAllMerge("Silver DeathKnight Lord");
          }
          if (!Core.CheckInventory("Golden DeathKnight Lord")) {
            __self.BuyAllMerge("Golden DeathKnight Lord");
          }
          Core.RegisterQuests(4993);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bonecastle", "Green Rat", "Gamey Rat Meat", 3);
            Core.HuntMonster("bonecastle", "Undead Waiter", "Waiter\u0027s Notepad");
            Core.HuntMonster("bonecastle", "Turtle", "Turtle\u0027s Eggs", 6);
            Core.HuntMonster("bonecastle", "Ghoul", "Ghoul \u0022Vinegar\u0022", 6);
            Core.HuntMonster("bonecastle", "Grateful Undead", "Spices", 2);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bonecastle", "The Butcher", "Bag of Bone Flour");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "GoldSkull Amulet":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5023);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("towergold", "Book Maggot", "Book Pages", 10);
            Core.HuntMonster("towergold", "Vampire Bat", "Batwing Leather");
            Core.HuntMonster("towergold", "Skullspider", "Skullspider Silk", 3);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "SilverSkull Amulet":
          Core.RegisterQuests(5010);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("towersilver", "Bloody Scary", req.Name, req.Quantity, req.Temp);
          break;
        case "DeathKnight Lord Gauntlets":
        case "DeathKnight Lord Greaves":
        case "DeathKnight Lord Chest Plate":
        case "DeathKnight Lord Hauberk":
        case "DeathKnight Lord Boots":
          Core.AddDrop("DeathKnight Lord Gauntlets", "DeathKnight Lord Greaves", "DeathKnight Lord Chest Plate", "DeathKnight Lord Hauberk", "DeathKnight Lord Boots");
          Core.HuntMonster("bonecastle", "Vaden", req.Name, false);
          break;
        case "Silver DeathKnight Lord Gauntlets":
        case "Silver DeathKnight Lord Greaves":
        case "Silver DeathKnight Lord Chest Plate":
        case "Silver DeathKnight Lord Hauberk":
        case "Silver DeathKnight Lord Boots":
          Core.AddDrop("Silver DeathKnight Lord Gauntlets", "Silver DeathKnight Lord Greaves", "Silver DeathKnight Lord Chest Plate", "Silver DeathKnight Lord Hauberk", "Silver DeathKnight Lord Boots", "SilverSkull Amulet");
          Core.HuntMonster("towersilver", "Flester the Silver", req.Name, false);
          break;
        case "Golden DeathKnight Lord Gauntlets":
        case "Golden DeathKnight Lord Greaves":
        case "Golden DeathKnight Lord Chest Plate":
        case "Golden DeathKnight Lord Hauberk":
        case "Golden DeathKnight Lord Boots":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.AddDrop("Golden DeathKnight Lord Gauntlets", "Golden DeathKnight Lord Greaves", "Golden DeathKnight Lord Chest Plate", "Golden DeathKnight Lord Hauberk", "Golden DeathKnight Lord Boots");
          Core.HuntMonster("towergold", "Yurrod the Gold", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BonecastleTowerMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
