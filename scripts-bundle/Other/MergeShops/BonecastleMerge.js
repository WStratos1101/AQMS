// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BonecastleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BonecastleMerge = globalThis.BonecastleMerge = class BonecastleMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Bonecastle Token", "Vaden Helm Token", "Shadow Skull", "DeathKnight Lord Armor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("bonecastle", 1242, findIngredients, buyOnlyThis, buyMode);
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
        case "Bonecastle Token":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("bonecastlec", "Undead Golden Knight", req.Name, quant, false);
          break;
        case "Vaden Helm Token":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("bonecastlec", "Vaden", req.Name, quant, false);
          break;
        case "Shadow Skull":
          if (!Core.CheckInventory("Silver DeathKnight Lord")) {
            __self.BuyAllMerge("Silver DeathKnight Lord");
          }
          if (!Core.CheckInventory("Golden DeathKnight Lord")) {
            __self.BuyAllMerge("Golden DeathKnight Lord");
          }
          Core.RegisterQuests(4993);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bonecastle", "Green Rat", "Gamey Rat Meat", 3);
            Core.HuntMonster("bonecastle", "Undead Waiter", "Waiter\u0027s Notepad", 1);
            Core.HuntMonster("bonecastle", "Turtle", "Turtle\u0027s Eggs", 6);
            Core.HuntMonster("bonecastle", "Ghoul", "Ghoul \u0022Vinegar\u0022", 6);
            Core.HuntMonster("bonecastle", "Grateful Undead", "Spices", 2);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bonecastle", "The Butcher", "Bag of Bone Flour", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "DeathKnight Lord Armor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          let RequiredItems = ["DeathKnight Lord Gauntlets", "DeathKnight Lord Greaves", "DeathKnight Lord Chest Plate", "DeathKnight Lord Hauberk", "DeathKnight Lord Boots"];
          for (const item of __iter(RequiredItems)) {
            Core.HuntMonster("bonecastle", "Vaden", item, false);
          }
          if (!Core.CheckInventory("Silver DeathKnight Lord")) {
            Core.BuyItem("towersilver", 1243, "Silver DeathKnight Lord");
          }
          if (!Core.CheckInventory("Golden DeathKnight Lord")) {
            Core.BuyItem("towergold", 1243, "Golden DeathKnight Lord");
          }
          Core.RegisterQuests(4993);
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Bonecastle Amulet", 30))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bonecastle", "Green Rat", "Gamey Rat Meat", 3);
            Core.HuntMonster("bonecastle", "Undead Waiter", "Waiter\u0027s Notepad", 1);
            Core.HuntMonster("bonecastle", "Turtle", "Turtle\u0027s Eggs", 6);
            Core.HuntMonster("bonecastle", "Ghoul", "Ghoul \u0022Vinegar\u0022", 6);
            Core.HuntMonster("bonecastle", "Grateful Undead", "Spices", 2);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bonecastle", "The Butcher", "Bag of Bone Flour", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          if (((RequiredItems || []).every((x => Core.CheckInventory(x))) && Core.CheckInventory("Bonecastle Amulet", 30))) {
            Core.BuyItem("bonecastle", 1242, req.Name);
          }
          Bot.Wait.ForItemBuy(req.ID);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BonecastleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
