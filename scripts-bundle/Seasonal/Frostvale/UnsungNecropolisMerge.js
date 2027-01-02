// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/UnsungNecropolisMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var UnsungNecropolisMerge = globalThis.UnsungNecropolisMerge = class UnsungNecropolisMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Tattered Page", "Unsung Warden Hair", "Unsung Angel Locks", "Non-Melt Ice", "Azurefall Dragonblood", "Azurefall Helm", "Azurefall Crest", "Ice Gale Cape", "Ice Gale Cloak", "Glacial Vestige Tail", "Glacial Vestige Wings", "Glacial Vestige Wings and Tail", "Azureblood Blade", "Azureblood Battleaxe", "Azureblood Battleaxes", "Azureblood Great Axe", "Azureblood Great Axes", "Whistler Bullion", "Uncut Ruby", "Gleaming Ore"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Frost.UnsungNecropolis();
    this.Adv.StartBuyAllMerge("unsungnecropolis", 2652, findIngredients, buyOnlyThis, buyMode);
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
        case "Tattered Page":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("unsungnecropolis", "Unsung Knight", req.Name, quant, req.Temp, false);
          break;
        case "Unsung Warden Hair":
        case "Unsung Angel Locks":
        case "Azurefall Dragonblood":
        case "Azurefall Helm":
        case "Azurefall Crest":
        case "Ice Gale Cape":
        case "Ice Gale Cloak":
        case "Glacial Vestige Tail":
        case "Glacial Vestige Wings":
        case "Glacial Vestige Wings and Tail":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("unsungnecropolis", "The Unsung", req.Name, quant, req.Temp, false);
          break;
        case "Non-Melt Ice":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            if (Core.CheckInventory(57565)) {
              Core.HuntMonsterQuestChoose(10539, null, ["unsungnecropolis", "The Unsung", ClassType.Solo], ["unsungnecropolis", "Unsung Warrior", ClassType.Farm], ["unsungnecropolis", "Bone Dragonling", ClassType.Farm]);
            } else {
              Core.HuntMonsterQuest((Core.IsMember ? 10538 : 10537), ["unsungnecropolis", "The Unsung", ClassType.Solo], ["unsungnecropolis", "Unsung Warrior", ClassType.Farm], ["unsungnecropolis", "Bone Dragonling", ClassType.Farm]);
            }
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Azureblood Blade":
        case "Azureblood Great Axe":
        case "Azureblood Great Axes":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("unsungnecropolis", "Dracolich Sole", req.Name, quant, req.Temp, false);
          break;
        case "Azureblood Battleaxe":
        case "Azureblood Battleaxes":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("unsungnecropolis", "Dracolich Blain", req.Name, quant, req.Temp, false);
          break;
        case "Whistler Bullion":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest((Core.IsMember ? 10525 : 10524), ["frostvalgala", "Unsung Queen", ClassType.Solo], ["frostvalgala", "Unsung Knight", ClassType.Farm], ["frostvalgala", "Unsung Beast", ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Uncut Ruby":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (Core.isSeasonalMapActive("wentira")) {
            Core.HuntMonster("wentira", "Pesugihan Boar", req.Name, quant, false, false);
          } else {
            Core.HuntMonster("frostvalgala", "Vaughn Knight", req.Name, quant, false, false);
          }
          break;
        case "Gleaming Ore":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("castleparty", "Treasure Chest", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnsungNecropolisMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
