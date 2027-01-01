// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DeepForestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");

var DeepForestMerge = globalThis.DeepForestMerge = class DeepForestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Deep Forest Sap", "Fallen MonsterHunter", "Fallen MonsterHunter Cape", "Fallen MonsterHunter Helm", "The Supreme Arcane Staff", "Dragon Sword of Chaos", "Necrotic Blade of Chaos", "Chaotic Hanzamune", "Fallen MonsterHunter Sword"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.QOM.TheBook();
    this.Adv.StartBuyAllMerge("deepforest", 1999, findIngredients, buyOnlyThis, buyMode);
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
        case "Necrotic Blade of Chaos":
        case "Dragon Sword of Chaos":
          __self.Adv.BuyItem("castleundead", 45, req.Name);
          break;
        case "Chaotic Hanzamune":
          Core.KillKitsune(req.Name, req.Quantity, req.Temp);
          break;
        case "Deep Forest Sap":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(8081);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("deepforest", "r2", "Left", "Deep Truffle");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fallen MonsterHunter":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeepForest", "Aberrant Horror", req.Name, false);
          break;
        case "Fallen MonsterHunter Cape":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeepForest", "Aberrant Horror", req.Name, false);
          break;
        case "Fallen MonsterHunter Helm":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeepForest", "Aberrant Horror", req.Name, false);
          break;
        case "The Supreme Arcane Staff":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ledgermayne", "Ledgermayne", "The Supreme Arcane Staff", 1, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Fallen MonsterHunter Sword":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeepForest", "Aberrant Horror", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeepForestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
